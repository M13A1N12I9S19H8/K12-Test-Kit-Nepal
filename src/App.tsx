import { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  FileSpreadsheet,
  Plus,
  RefreshCw,
  LogOut,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { ConfirmModal } from './components/ConfirmModal';
import { ExamPortalView } from './components/ExamPortalView';
import { ExamRunner } from './components/ExamRunner';
import { FormsBuilderView } from './components/FormsBuilderView';
import { QuestionBankView } from './components/QuestionBankView';
import { RegisterStudentModal } from './components/RegisterStudentModal';
import { ScienceCertView } from './components/ScienceCertView';
import { SignedOutLanding } from './components/SignedOutLanding';
import { StudentLedgerView } from './components/StudentLedgerView';
import { buildRandomizedExamSet } from './lib/examEngine';
import { createGoogleFormQuiz } from './lib/formsService';
import {
  sendExamScoreReportEmail,
  sendScienceCertificationEmail,
} from './lib/gmailService';
import {
  AuthExpiredError,
  clearCachedToken,
  googleSignIn,
  initAuth,
  logout,
} from './lib/googleAuth';
import {
  DATABASE_TITLE,
  DriveSpreadsheetFile,
  addStudentRow,
  appendCustomQuestionRow,
  appendExamResultRow,
  appendGeneratedFormRow,
  appendScienceCertRow,
  bulkAppendQuestionsToSheet,
  createDatabaseSpreadsheet,
  listAppSpreadsheets,
  loadDatabaseSnapshot,
  markCertEmailSent,
  markResultEmailSent,
  updateStudentUnlockedClass,
  upsertQuestionHistory,
} from './lib/sheetsService';
import {
  ActiveExamSession,
  AppTab,
  ClassLevel,
  ConfirmDialogState,
  ExamResultRecord,
  GeneratedFormRecord,
  MCQQuestion,
  QuestionHistoryEntry,
  ScienceCertRecord,
  SciencePaperKey,
  ScienceSittingPaperResult,
  ScienceTrackChoice,
  StudentRecord,
  SubjectDefinition,
} from './types';

interface ToastMessage {
  kind: 'success' | 'error';
  text: string;
}

export default function App() {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AppTab>('portal');
  const [spreadsheets, setSpreadsheets] = useState<DriveSpreadsheetFile[]>([]);
  const [spreadsheetId, setSpreadsheetId] = useState<string>('');
  const [spreadsheetTitle, setSpreadsheetTitle] = useState<string>('');
  const [spreadsheetUrl, setSpreadsheetUrl] = useState<string>('');
  const [isLoadingSheet, setIsLoadingSheet] = useState(false);

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [certifications, setCertifications] = useState<ScienceCertRecord[]>([]);
  const [questionHistory, setQuestionHistory] = useState<QuestionHistoryEntry[]>([]);
  const [generatedForms, setGeneratedForms] = useState<GeneratedFormRecord[]>([]);
  const [customQuestions, setCustomQuestions] = useState<MCQQuestion[]>([]);

  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [activeExam, setActiveExam] = useState<ActiveExamSession | null>(null);
  const [trackChoice, setTrackChoice] = useState<ScienceTrackChoice>('math');
  const [scienceSitting, setScienceSitting] = useState<
    Partial<Record<SciencePaperKey, ScienceSittingPaperResult>>
  >({});

  // Restore saved Science 700 sitting draft for active student (exam draft only, no auth tokens)
  useEffect(() => {
    if (!selectedStudentId) {
      setScienceSitting({});
      return;
    }
    try {
      const raw = localStorage.getItem(`k12_nepal_sci_draft_${selectedStudentId}`);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          trackChoice?: ScienceTrackChoice;
          sitting?: Partial<Record<SciencePaperKey, ScienceSittingPaperResult>>;
        };
        if (parsed.trackChoice) setTrackChoice(parsed.trackChoice);
        setScienceSitting(parsed.sitting ?? {});
      } else {
        setScienceSitting({});
      }
    } catch {
      setScienceSitting({});
    }
  }, [selectedStudentId]);

  useEffect(() => {
    if (!selectedStudentId) return;
    try {
      if (Object.keys(scienceSitting).length === 0) {
        localStorage.removeItem(`k12_nepal_sci_draft_${selectedStudentId}`);
      } else {
        localStorage.setItem(
          `k12_nepal_sci_draft_${selectedStudentId}`,
          JSON.stringify({ trackChoice, sitting: scienceSitting })
        );
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedStudentId, scienceSitting, trackChoice]);

  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);
  const [isConfirmBusy, setIsConfirmBusy] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((kind: 'success' | 'error', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 5000);
  }, []);

  const handleApiError = useCallback(
    (err: unknown, fallback = 'Operation failed.') => {
      if (err instanceof AuthExpiredError) {
        clearCachedToken();
        setToken(null);
        setNeedsAuth(true);
        setAuthNotice('Your Google session expired. Please sign in again to continue.');
        return;
      }
      const message = err instanceof Error ? err.message : fallback;
      showToast('error', message);
    },
    [showToast]
  );

  const loadSnapshot = useCallback(
    async (accessToken: string, targetId: string) => {
      setIsLoadingSheet(true);
      try {
        const snap = await loadDatabaseSnapshot(accessToken, targetId);
        setStudents(snap.students);
        setResults(snap.results);
        setCertifications(snap.certifications);
        setQuestionHistory(snap.questionHistory);
        setGeneratedForms(snap.generatedForms);
        setCustomQuestions(snap.customQuestions);
        setSpreadsheetTitle(snap.spreadsheetTitle);
        setSpreadsheetUrl(snap.spreadsheetUrl);
        setSelectedStudentId((curr) =>
          curr && snap.students.some((s) => s.studentId === curr)
            ? curr
            : snap.students[0]?.studentId ?? ''
        );
      } catch (err) {
        handleApiError(err, 'Failed to read Google Sheets database.');
      } finally {
        setIsLoadingSheet(false);
      }
    },
    [handleApiError]
  );

  const discoverSpreadsheets = useCallback(
    async (accessToken: string) => {
      setIsLoadingSheet(true);
      try {
        const files = await listAppSpreadsheets(accessToken);
        setSpreadsheets(files);
        const preferred =
          files.find((f) => f.name.includes('K12 Test-Kit Nepal')) ?? files[0];
        if (preferred) {
          setSpreadsheetId(preferred.id);
          await loadSnapshot(accessToken, preferred.id);
        }
      } catch (err) {
        handleApiError(err, 'Could not list spreadsheets from Google Drive.');
      } finally {
        setIsLoadingSheet(false);
      }
    },
    [handleApiError, loadSnapshot]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
      await discoverSpreadsheets(result.accessToken);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Sign-in was cancelled or blocked. Please allow pop-ups and try again.';
      setAuthNotice(message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setStudents([]);
    setResults([]);
    setCertifications([]);
    setQuestionHistory([]);
    setGeneratedForms([]);
    setCustomQuestions([]);
    setSpreadsheetId('');
    setSpreadsheetTitle('');
    setSpreadsheetUrl('');
    setSpreadsheets([]);
    setActiveExam(null);
  };

  const runConfirmed = (dialog: Omit<ConfirmDialogState, 'open'>) => {
    setConfirmDialog({
      ...dialog,
      open: true,
      onConfirm: async () => {
        setIsConfirmBusy(true);
        try {
          await dialog.onConfirm();
          setConfirmDialog(null);
        } catch (err) {
          handleApiError(err);
        } finally {
          setIsConfirmBusy(false);
        }
      },
    });
  };

  const selectedStudent =
    students.find((s) => s.studentId === selectedStudentId) ?? students[0] ?? null;

  const handleCreateDatabaseSheet = () => {
    if (!token) return;
    runConfirmed({
      title: 'Create Google Sheets Database?',
      description: `This will create a new Google Spreadsheet named “${DATABASE_TITLE}” in your Drive with 6 structured tabs.`,
      details: [
        'Students · Roster, school details, and unlocked class level',
        'Exam_Results · Score logs, GPA, grades, and question seeds',
        'Science_Cert_700 · 700-mark Science Stream certificate registry',
        'Question_History · Unseen question ID tracker per student',
        'Generated_Forms · Exported Google Forms links',
        'Question_Bank · Live editable NEB MCQ repository',
      ],
      confirmLabel: 'Create Database Sheet',
      onConfirm: async () => {
        const created = await createDatabaseSpreadsheet(token);
        setSpreadsheetId(created.spreadsheetId);
        setSpreadsheetTitle(created.title);
        setSpreadsheetUrl(created.spreadsheetUrl);
        const files = await listAppSpreadsheets(token);
        setSpreadsheets(files);
        await loadSnapshot(token, created.spreadsheetId);
        showToast('success', 'Created Google Sheets database with all 6 NEB tabs.');
      },
    });
  };

  const handleRegisterStudent = async (student: StudentRecord) => {
    if (!token || !spreadsheetId) {
      showToast('error', 'Create or connect a Google Sheet before adding students.');
      return;
    }
    runConfirmed({
      title: 'Save Student to Google Sheets?',
      description: `Append ${student.fullName} (${student.studentId}) to the Students tab in “${spreadsheetTitle}”.`,
      details: [
        `Email: ${student.email}`,
        `Location: ${student.district}, ${student.province}`,
        `Starting Class: Class ${student.currentClass} (${student.stream})`,
      ],
      confirmLabel: 'Save Student',
      onConfirm: async () => {
        await addStudentRow(token, spreadsheetId, student);
        await loadSnapshot(token, spreadsheetId);
        setSelectedStudentId(student.studentId);
        showToast('success', `${student.fullName} added to Google Sheets.`);
      },
    });
  };

  const handleStartStandardExam = (
    subject: SubjectDefinition,
    classLevel: ClassLevel,
    questionCount: number
  ) => {
    if (!selectedStudent) return;
    const key = `C${classLevel}-${subject.id}`;
    const seen =
      questionHistory.find(
        (h) => h.studentId === selectedStudent.studentId && h.subjectKey === key
      )?.seenIds ?? [];

    const built = buildRandomizedExamSet({
      subject,
      classLevel,
      questionCount,
      seenQuestionIds: seen,
      customQuestions,
    });

    setActiveExam({
      mode: 'standard',
      student: selectedStudent,
      classLevel,
      subject,
      questions: built.questions,
      questionSetSeed: built.seed,
      totalMarks: subject.fullMarks,
      durationMinutes: subject.durationMinutes,
      startedAt: new Date().toISOString(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSciencePaper = (
    paperKey: SciencePaperKey,
    subject: SubjectDefinition
  ) => {
    if (!selectedStudent) return;
    const key = `CERT-${subject.id}`;
    const seen =
      questionHistory.find(
        (h) => h.studentId === selectedStudent.studentId && h.subjectKey === key
      )?.seenIds ?? [];

    const built = buildRandomizedExamSet({
      subject,
      classLevel: 12,
      questionCount: 20,
      seenQuestionIds: seen,
      customQuestions,
    });

    setActiveExam({
      mode: 'science_paper',
      student: selectedStudent,
      classLevel: 12,
      subject,
      questions: built.questions,
      questionSetSeed: built.seed,
      totalMarks: 100,
      durationMinutes: subject.durationMinutes,
      startedAt: new Date().toISOString(),
      sciencePaperKey: paperKey,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordExamResult = async (
    result: ExamResultRecord,
    questionIds: string[],
    sendEmailImmediately: boolean
  ) => {
    if (!token || !spreadsheetId) return;
    const shouldUnlockNext =
      result.status === 'PASSED' &&
      selectedStudent &&
      result.classLevel === selectedStudent.unlockedUpTo &&
      result.classLevel < 12;

    const nextClass = shouldUnlockNext
      ? ((result.classLevel + 1) as ClassLevel)
      : null;

    runConfirmed({
      title: sendEmailImmediately
        ? 'Save Score & Send Gmail Report?'
        : 'Save Exam Result to Google Sheets?',
      description: `Record ${result.studentName}’s ${result.subjectName} score (${result.marksObtained}/${result.totalMarks}, Grade ${result.grade}) in Google Sheets${sendEmailImmediately ? ` and send an email report to ${result.email}` : ''}.`,
      details: [
        `Attempt ID: ${result.attemptId}`,
        `Question Set Seed: ${result.questionSetSeed}`,
        ...(nextClass
          ? [`Progression: Automatically unlocks Class ${nextClass}`]
          : []),
      ],
      confirmLabel: sendEmailImmediately ? 'Save & Send Email' : 'Save Result',
      onConfirm: async () => {
        const toSave: ExamResultRecord = { ...result, emailSent: sendEmailImmediately ? 'YES' : 'NO' };
        await appendExamResultRow(token, spreadsheetId, toSave);

        const subjectKey = `C${result.classLevel}-${activeExam?.subject.id ?? result.subjectName}`;
        const existingHist = questionHistory.find(
          (h) => h.studentId === result.studentId && h.subjectKey === subjectKey
        );
        await upsertQuestionHistory(
          token,
          spreadsheetId,
          existingHist,
          result.studentId,
          subjectKey,
          questionIds
        );

        if (nextClass && selectedStudent?.rowIndex) {
          await updateStudentUnlockedClass(
            token,
            spreadsheetId,
            selectedStudent.rowIndex,
            nextClass,
            nextClass
          );
        }

        if (sendEmailImmediately) {
          await sendExamScoreReportEmail(token, toSave, nextClass, spreadsheetUrl);
        }

        await loadSnapshot(token, spreadsheetId);
        showToast(
          'success',
          sendEmailImmediately
            ? 'Result saved to Google Sheets and email report sent via Gmail.'
            : nextClass
            ? `Result saved. Class ${nextClass} is now unlocked!`
            : 'Result saved to Google Sheets.'
        );
      },
    });
  };

  const handleIssueScienceCert = async (
    cert: ScienceCertRecord,
    allQuestionIds: string[],
    sendEmail: boolean
  ) => {
    if (!token || !spreadsheetId) return;
    runConfirmed({
      title: sendEmail
        ? 'Issue Certificate & Send Gmail Report?'
        : 'Issue Science Stream Certificate?',
      description: `Write official 700-mark certificate ${cert.certificateId} for ${cert.studentName} (${cert.totalMarks}/700, Grade ${cert.grade}) into Google Sheets${sendEmail ? ` and email ${cert.email}` : ''}.`,
      details: [
        `Physics ${cert.physics} · Chemistry ${cert.chemistry} · ${cert.trackChoice === 'math' ? 'Math' : 'Biology'} ${cert.mathOrBiology}`,
        `Computer ${cert.computer} · English ${cert.english} · Nepali ${cert.nepali} · GK Nepal ${cert.gkNepal}`,
        `Status: ${cert.status}`,
      ],
      confirmLabel: sendEmail ? 'Issue & Send Email' : 'Issue Certificate',
      onConfirm: async () => {
        const finalCert: ScienceCertRecord = { ...cert, emailSent: sendEmail ? 'YES' : 'NO' };
        await appendScienceCertRow(token, spreadsheetId, finalCert);

        const existingHist = questionHistory.find(
          (h) => h.studentId === cert.studentId && h.subjectKey === 'CERT-SCI700'
        );
        await upsertQuestionHistory(
          token,
          spreadsheetId,
          existingHist,
          cert.studentId,
          'CERT-SCI700',
          allQuestionIds
        );

        if (sendEmail) {
          await sendScienceCertificationEmail(token, finalCert, spreadsheetUrl);
        }

        await loadSnapshot(token, spreadsheetId);
        setScienceSitting({});
        showToast(
          'success',
          sendEmail
            ? `Certificate ${cert.certificateId} issued and emailed.`
            : `Certificate ${cert.certificateId} issued to Google Sheets.`
        );
      },
    });
  };

  const handleSendExistingResultEmail = async (result: ExamResultRecord) => {
    if (!token || !spreadsheetId) return;
    runConfirmed({
      title: 'Send Exam Report via Gmail?',
      description: `Send the official score slip for Class ${result.classLevel} ${result.subjectName} (${result.marksObtained}/${result.totalMarks}) to ${result.email}?`,
      confirmLabel: 'Send Gmail Report',
      onConfirm: async () => {
        await sendExamScoreReportEmail(token, result, null, spreadsheetUrl);
        if (result.rowIndex) {
          await markResultEmailSent(token, spreadsheetId, result.rowIndex);
        }
        await loadSnapshot(token, spreadsheetId);
        showToast('success', `Email report sent to ${result.email}.`);
      },
    });
  };

  const handleSendExistingCertEmail = async (cert: ScienceCertRecord) => {
    if (!token || !spreadsheetId) return;
    runConfirmed({
      title: 'Send Science Certification Email?',
      description: `Send certificate ${cert.certificateId} (${cert.totalMarks}/700, Grade ${cert.grade}) to ${cert.email} via Gmail?`,
      confirmLabel: 'Send Email',
      onConfirm: async () => {
        await sendScienceCertificationEmail(token, cert, spreadsheetUrl);
        if (cert.rowIndex) {
          await markCertEmailSent(token, spreadsheetId, cert.rowIndex);
        }
        await loadSnapshot(token, spreadsheetId);
        showToast('success', `Certificate email sent to ${cert.email}.`);
      },
    });
  };

  const handleUnlockClassManual = async (
    student: StudentRecord,
    newUnlockedClass: ClassLevel
  ) => {
    if (!token || !spreadsheetId || !student.rowIndex) return;
    runConfirmed({
      title: 'Update Unlocked Class Level?',
      description: `Change ${student.fullName}’s unlocked progression ceiling to Class ${newUnlockedClass} in Google Sheets?`,
      confirmLabel: 'Update Sheet',
      onConfirm: async () => {
        await updateStudentUnlockedClass(
          token,
          spreadsheetId,
          student.rowIndex!,
          newUnlockedClass,
          newUnlockedClass
        );
        await loadSnapshot(token, spreadsheetId);
        showToast('success', `${student.fullName} unlocked through Class ${newUnlockedClass}.`);
      },
    });
  };

  const handleCreateGoogleForm = async (options: {
    classLabel: string;
    classLevel: ClassLevel;
    subject: SubjectDefinition;
    questionCount: number;
    title: string;
  }) => {
    if (!token || !spreadsheetId) return;
    runConfirmed({
      title: 'Create Live Google Form Quiz?',
      description: `Publish a new graded Google Form in your Drive titled “${options.title}” with ${options.questionCount} randomized MCQs and log the URL in Google Sheets.`,
      details: [
        'Includes required student name, email, and school fields',
        'Uses freshly shuffled options and built-in quiz answer keys',
      ],
      confirmLabel: 'Create Google Form',
      onConfirm: async () => {
        const built = buildRandomizedExamSet({
          subject: options.subject,
          classLevel: options.classLevel,
          questionCount: options.questionCount,
          customQuestions,
        });

        const form = await createGoogleFormQuiz(token, {
          title: options.title,
          description: `NEB K12 Test-Kit Nepal · Randomized Blueprint Seed: ${built.seed} · Full Marks: ${options.subject.fullMarks}`,
          questions: built.questions,
          pointsPerQuestion: Math.max(1, Math.round(options.subject.fullMarks / options.questionCount)),
        });

        const row: GeneratedFormRecord = {
          formId: form.formId,
          title: form.title,
          classLabel: options.classLabel,
          subjectName: options.subject.name,
          totalMarks: options.subject.fullMarks,
          formUrl: form.editUrl,
          responderUrl: form.responderUrl,
          createdAt: new Date().toISOString(),
        };

        await appendGeneratedFormRow(token, spreadsheetId, row);
        await loadSnapshot(token, spreadsheetId);
        showToast('success', 'Live Google Form quiz created and saved to Sheets.');
      },
    });
  };

  const handleAddCustomQuestion = async (q: MCQQuestion) => {
    if (!token || !spreadsheetId) return;
    runConfirmed({
      title: 'Add Question to Google Sheets?',
      description: `Save custom ${q.subjectCategory} MCQ (${q.id}) into the Question_Bank tab so it is included in randomized exams.`,
      details: [
        `Classes ${q.minClass}–${q.maxClass} · Section ${q.section}`,
        `Prompt: ${q.prompt.slice(0, 120)}`,
      ],
      confirmLabel: 'Save Question',
      onConfirm: async () => {
        await appendCustomQuestionRow(token, spreadsheetId, q);
        await loadSnapshot(token, spreadsheetId);
        showToast('success', `Saved question ${q.id} to Question_Bank tab.`);
      },
    });
  };

  const handleSeedBuiltInToSheet = async (missing: MCQQuestion[]) => {
    if (!token || !spreadsheetId || missing.length === 0) return;
    runConfirmed({
      title: `Sync ${missing.length} Built-In Questions to Sheets?`,
      description: `Append ${missing.length} curated NEB MCQs into the Question_Bank tab of “${spreadsheetTitle}” so teachers can edit or expand them directly in Google Sheets.`,
      confirmLabel: `Sync ${missing.length} Questions`,
      onConfirm: async () => {
        await bulkAppendQuestionsToSheet(token, spreadsheetId, missing);
        await loadSnapshot(token, spreadsheetId);
        showToast('success', `Synced ${missing.length} NEB questions into Google Sheets.`);
      },
    });
  };

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
          <RefreshCw className="h-4 w-4 animate-spin text-[#b91c1c]" />
          Checking session…
        </div>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <SignedOutLanding
        onSignIn={handleLogin}
        isSigningIn={isLoggingIn}
        notice={authNotice}
      />
    );
  }

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'portal', label: 'Exam Portal' },
    { id: 'certification', label: 'Science 700' },
    { id: 'bank', label: 'Question Bank' },
    { id: 'forms', label: 'Google Forms' },
    { id: 'ledger', label: 'Student Ledger' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6">
          <button
            type="button"
            onClick={() => {
              setActiveExam(null);
              setActiveTab('portal');
            }}
            className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            K12 Test-Kit Nepal
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveExam(null);
                  setActiveTab(item.id);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  activeTab === item.id
                    ? 'border-[#b91c1c] text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>

        {/* Mobile navigation row */}
        <nav className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveExam(null);
                setActiveTab(item.id);
              }}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold ${
                activeTab === item.id
                  ? 'bg-[#b91c1c] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Google Sheets Database Bar */}
      <div className="no-print border-b border-slate-200 bg-slate-50/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 shrink-0">
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#047857]" />
              Database:
            </span>
            {spreadsheets.length > 0 ? (
              <select
                aria-label="Select Google Spreadsheet"
                value={spreadsheetId}
                onChange={(e) => {
                  const id = e.target.value;
                  setSpreadsheetId(id);
                  if (token && id) loadSnapshot(token, id);
                }}
                className="max-w-xs truncate rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900"
              >
                {spreadsheets.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-slate-500">No connected sheet found yet</span>
            )}
            {user?.email && (
              <span className="hidden sm:inline text-slate-500 truncate">
                · {user.email}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {spreadsheetId && (
              <button
                type="button"
                disabled={isLoadingSheet}
                onClick={() => token && loadSnapshot(token, spreadsheetId)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              >
                <RefreshCw className={`h-3 w-3 ${isLoadingSheet ? 'animate-spin' : ''}`} />
                Sync
              </button>
            )}
            <button
              type="button"
              onClick={handleCreateDatabaseSheet}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-[#047857] px-2.5 py-1 font-semibold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3 w-3" />
              New Database Sheet
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        {toast && (
          <div
            role="status"
            className={`no-print mb-6 flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium ${
              toast.kind === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {toast.kind === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {activeExam ? (
          <ExamRunner
            session={activeExam}
            onExit={() => setActiveExam(null)}
            onRecordResult={handleRecordExamResult}
            onCompleteSciencePaper={(payload) => {
              if (!activeExam.sciencePaperKey) return;
              setScienceSitting((prev) => ({
                ...prev,
                [activeExam.sciencePaperKey!]: {
                  paperKey: activeExam.sciencePaperKey!,
                  subjectName: activeExam.subject.name,
                  marksObtained: payload.marksObtained,
                  totalMarks: 100,
                  percentage: payload.percentage,
                  grade: payload.grade,
                  gpa: payload.gpa,
                  questionSetSeed: payload.questionSetSeed,
                  completedAt: new Date().toISOString(),
                  questionIds: payload.questionIds,
                },
              }));
              setActiveExam(null);
              setActiveTab('certification');
              showToast(
                'success',
                `Recorded ${activeExam.subject.name}: ${payload.marksObtained}/100 in Science 700 sitting.`
              );
            }}
          />
        ) : activeTab === 'portal' ? (
          <ExamPortalView
            students={students}
            selectedStudent={selectedStudent}
            onSelectStudent={(s) => setSelectedStudentId(s.studentId)}
            results={results}
            questionHistory={questionHistory}
            onStartExam={handleStartStandardExam}
            onOpenRegisterStudent={() => setShowRegisterModal(true)}
            spreadsheetReady={Boolean(spreadsheetId)}
          />
        ) : activeTab === 'certification' ? (
          <ScienceCertView
            selectedStudent={selectedStudent}
            certifications={certifications}
            trackChoice={trackChoice}
            onChangeTrack={setTrackChoice}
            sittingResults={scienceSitting}
            onStartPaper={handleStartSciencePaper}
            onResetSitting={() => setScienceSitting({})}
            onIssueCertificate={handleIssueScienceCert}
            onSendExistingCertEmail={handleSendExistingCertEmail}
            spreadsheetUrl={spreadsheetUrl}
          />
        ) : activeTab === 'bank' ? (
          <QuestionBankView
            customQuestions={customQuestions}
            spreadsheetReady={Boolean(spreadsheetId)}
            onAddCustomQuestion={handleAddCustomQuestion}
            onSeedBuiltInToSheet={handleSeedBuiltInToSheet}
          />
        ) : activeTab === 'forms' ? (
          <FormsBuilderView
            generatedForms={generatedForms}
            onCreateGoogleForm={handleCreateGoogleForm}
            spreadsheetReady={Boolean(spreadsheetId)}
            spreadsheetId={spreadsheetId}
          />
        ) : (
          <StudentLedgerView
            students={students}
            results={results}
            certifications={certifications}
            spreadsheetUrl={spreadsheetUrl}
            spreadsheetTitle={spreadsheetTitle}
            onOpenRegisterStudent={() => setShowRegisterModal(true)}
            onSendResultEmail={handleSendExistingResultEmail}
            onSendCertEmail={handleSendExistingCertEmail}
            onUnlockClassForStudent={handleUnlockClassManual}
          />
        )}
      </main>

      <RegisterStudentModal
        open={showRegisterModal}
        defaultEmail={user?.email ?? ''}
        onClose={() => setShowRegisterModal(false)}
        onSubmit={handleRegisterStudent}
      />

      <ConfirmModal
        dialog={confirmDialog}
        isBusy={isConfirmBusy}
        onClose={() => !isConfirmBusy && setConfirmDialog(null)}
      />
    </div>
  );
}
