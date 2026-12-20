import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flag,
  Mail,
  Save,
  XCircle,
  Shuffle,
} from 'lucide-react';
import { calculateNebGrade } from '../data/nebCurriculum';
import { ActiveExamSession, ExamResultRecord } from '../types';

interface ExamRunnerProps {
  session: ActiveExamSession;
  onExit: () => void;
  onRecordResult: (
    result: ExamResultRecord,
    questionIds: string[],
    sendEmailImmediately: boolean
  ) => Promise<void>;
  onCompleteSciencePaper?: (payload: {
    marksObtained: number;
    percentage: number;
    grade: string;
    gpa: number;
    questionSetSeed: string;
    questionIds: string[];
  }) => void;
}

export function ExamRunner({
  session,
  onExit,
  onRecordResult,
  onCompleteSciencePaper,
}: ExamRunnerProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(
    session.durationMinutes * 60
  );
  const [submitted, setSubmitted] = useState(false);
  const [savedToSheet, setSavedToSheet] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [timeExpired, setTimeExpired] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setTimeExpired(true);
          setSubmitted(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  // Keyboard navigation shortcuts (A-D to pick option, Left/Right arrows)
  useEffect(() => {
    if (submitted) return;
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const currentQ = session.questions[activeIndex];
      if (!currentQ) return;
      const key = e.key.toLowerCase();
      if (['a', 'b', 'c', 'd'].includes(key)) {
        const idx = key.charCodeAt(0) - 97;
        setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
      } else if (key === 'arrowright' && activeIndex < session.questions.length - 1) {
        setActiveIndex((i) => i + 1);
      } else if (key === 'arrowleft' && activeIndex > 0) {
        setActiveIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [submitted, activeIndex, session.questions]);

  const answeredCount = Object.keys(answers).length;
  const formattedTime = useMemo(() => {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [remainingSeconds]);

  const grading = useMemo(() => {
    let correctCount = 0;
    let rawScore = 0;
    session.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
        rawScore += q.marks;
      }
    });
    const marksObtained = Math.min(
      session.totalMarks,
      Math.round(rawScore)
    );
    const percentage = Number(
      ((marksObtained / session.totalMarks) * 100).toFixed(1)
    );
    const neb = calculateNebGrade(percentage);
    return {
      correctCount,
      marksObtained,
      percentage,
      ...neb,
    };
  }, [answers, session.questions, session.totalMarks]);

  const buildResultRecord = (): ExamResultRecord => ({
    attemptId: `ATT-${Date.now().toString(36).toUpperCase()}`,
    timestamp: new Date().toISOString(),
    studentId: session.student.studentId,
    studentName: session.student.fullName,
    email: session.student.email,
    classLevel: session.classLevel,
    subjectName: session.subject.name,
    subjectType: session.subject.type,
    totalMarks: session.totalMarks,
    marksObtained: grading.marksObtained,
    percentage: grading.percentage,
    grade: grading.grade,
    gpa: grading.gpa,
    status: grading.status,
    questionSetSeed: session.questionSetSeed,
    emailSent: 'NO',
  });

  const handleSubmitExam = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = async (sendEmail: boolean) => {
    setIsSaving(true);
    try {
      const record = buildResultRecord();
      await onRecordResult(
        record,
        session.questions.map((q) => q.id),
        sendEmail
      );
      setSavedToSheet(true);
    } finally {
      setIsSaving(false);
    }
  };

  // Group questions by section to preserve NEB form structure
  const sections = useMemo(() => {
    const groups: { title: string; key: string; items: { q: (typeof session.questions)[number]; idx: number }[] }[] = [];
    session.questions.forEach((q, idx) => {
      let g = groups.find((x) => x.key === q.section);
      if (!g) {
        g = { key: q.section, title: q.sectionTitle, items: [] };
        groups.push(g);
      }
      g.items.push({ q, idx });
    });
    return groups;
  }, [session.questions]);

  return (
    <div className="space-y-6">
      {/* Top sticky compact exam header */}
      <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-slate-900">
              {session.mode === 'science_paper' ? 'Science Certification · ' : `Class ${session.classLevel} · `}
              {session.subject.name}
            </h2>
            <p className="truncate text-xs text-slate-500 font-mono tabular-nums">
              {session.questionSetSeed} · {session.totalMarks} marks
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium tabular-nums">
          <span className="text-slate-600">
            {answeredCount}/{session.questions.length} answered
          </span>
          <span
            className={`inline-flex items-center gap-1.5 font-mono font-semibold ${
              remainingSeconds < 300 ? 'text-[#b91c1c]' : 'text-slate-900'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {formattedTime}
          </span>
          {!submitted && (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="whitespace-nowrap shrink-0 rounded-lg bg-[#b91c1c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#991b1b]"
            >
              Submit Paper
            </button>
          )}
        </div>
      </div>

      {/* Graded Result Summary Banner */}
      {submitted && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {timeExpired ? 'Time expired — auto-submitted' : 'Examination complete'} · {session.student.fullName}
              </p>
              <h3
                className="mt-1 text-2xl font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {grading.status === 'PASSED'
                  ? `Passed with Grade ${grading.grade}`
                  : `Below pass threshold (${grading.grade})`}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {grading.correctCount} of {session.questions.length} answers correct · {grading.descriptor}
              </p>
            </div>
            <div className="text-right font-mono tabular-nums">
              <div className="text-3xl font-bold text-slate-900">
                {grading.marksObtained}
                <span className="text-base font-normal text-slate-500">
                  /{session.totalMarks}
                </span>
              </div>
              <div className="text-xs text-slate-600">
                {grading.percentage.toFixed(1)}% · GPA {grading.gpa.toFixed(1)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {session.mode === 'science_paper' && onCompleteSciencePaper ? (
              <button
                type="button"
                onClick={() =>
                  onCompleteSciencePaper({
                    marksObtained: grading.marksObtained,
                    percentage: grading.percentage,
                    grade: grading.grade,
                    gpa: grading.gpa,
                    questionSetSeed: session.questionSetSeed,
                    questionIds: session.questions.map((q) => q.id),
                  })
                }
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#047857] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <CheckCircle2 className="h-4 w-4" />
                Record Paper in Science 700 Sitting
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={isSaving || savedToSheet}
                  onClick={() => handleSave(false)}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e293b] disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  {savedToSheet ? 'Saved to Sheets' : 'Save to Google Sheets'}
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => handleSave(true)}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50"
                >
                  <Mail className="h-4 w-4" />
                  Save &amp; Send Gmail Report
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onExit}
              className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Return to Portal
            </button>
          </div>
        </section>
      )}

      {/* Main Split: Google-Form vertical paper + Right Navigator */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-9">
          {sections.map((section) => (
            <div key={section.key} className="space-y-4">
              <div className="border-b border-slate-300 pb-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {section.title}
                </h3>
              </div>

              {section.items.map(({ q, idx }) => {
                const chosen = answers[q.id];
                const isCorrect = submitted && chosen === q.correctIndex;
                const isWrong = submitted && chosen !== undefined && chosen !== q.correctIndex;
                const isFlagged = Boolean(flagged[q.id]);

                return (
                  <article
                    key={q.id}
                    id={`question-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-xl border bg-white p-5 transition-colors ${
                      submitted
                        ? isCorrect
                          ? 'border-emerald-300'
                          : isWrong
                          ? 'border-red-300'
                          : 'border-slate-200'
                        : activeIndex === idx
                        ? 'border-[#1e3a8a]'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-[15px] font-medium leading-relaxed text-slate-900">
                        <span className="mr-2 font-mono text-xs font-semibold text-slate-500 tabular-nums">
                          Q{idx + 1}.
                        </span>
                        {q.prompt}
                      </p>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {q.marks} {q.marks === 1 ? 'mk' : 'mks'}
                        </span>
                        {!submitted && (
                          <button
                            type="button"
                            aria-label="Flag question for review"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                            }}
                            className={`rounded p-1 transition-colors ${
                              isFlagged
                                ? 'bg-amber-100 text-amber-700'
                                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                            }`}
                          >
                            <Flag className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        const selected = chosen === optIdx;
                        const revealCorrect = submitted && optIdx === q.correctIndex;
                        const revealWrong = submitted && selected && optIdx !== q.correctIndex;

                        return (
                          <label
                            key={optIdx}
                            className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                              revealCorrect
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                                : revealWrong
                                ? 'border-red-400 bg-red-50 text-red-950'
                                : selected
                                ? 'border-[#1e3a8a] bg-blue-50/70 text-slate-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            } ${submitted ? 'cursor-default' : ''}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={selected}
                              disabled={submitted}
                              onChange={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className="sr-only"
                            />
                            <span
                              className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold ${
                                revealCorrect
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : revealWrong
                                  ? 'border-red-600 bg-red-600 text-white'
                                  : selected
                                  ? 'border-[#1e3a8a] bg-[#1e3a8a] text-white'
                                  : 'border-slate-300 text-slate-500'
                              }`}
                            >
                              {letter}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </label>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="mt-4 flex items-start gap-2 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857]" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b91c1c]" />
                        )}
                        <p>
                          <strong className="font-semibold">
                            {isCorrect ? 'Correct.' : 'Explanation:'}
                          </strong>{' '}
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sticky Navigator Panel */}
        <aside className="sticky top-36 rounded-xl border border-slate-200 bg-white p-4 lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900">Question Map</span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Shuffle className="h-3 w-3" />
              Shuffled
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {session.questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isFlag = Boolean(flagged[q.id]);
              const isRight = submitted && answers[q.id] === q.correctIndex;
              const isWrong = submitted && isAnswered && answers[q.id] !== q.correctIndex;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    document
                      .getElementById(`question-${idx}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`h-8 rounded font-mono text-xs font-medium tabular-nums transition-colors ${
                    submitted
                      ? isRight
                        ? 'bg-emerald-600 text-white'
                        : isWrong
                        ? 'bg-[#b91c1c] text-white'
                        : 'bg-slate-200 text-slate-700'
                      : isFlag
                      ? 'border border-amber-400 bg-amber-100 text-amber-900'
                      : isAnswered
                      ? 'bg-[#1e3a8a] text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="border-t border-slate-100 pt-3 text-xs text-slate-500 space-y-1">
            <p>Shortcuts: press A–D to answer, ← / → to move.</p>
            <p className="font-mono text-[11px] tabular-nums">
              {session.questions.filter((q) => q.isProcedural).length} fresh procedural items in set
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
