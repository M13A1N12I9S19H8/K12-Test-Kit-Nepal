import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  Shuffle,
  Clock,
  Play,
  Unlock,
  UserPlus,
  BookOpen,
} from 'lucide-react';
import {
  CLASS_LEVELS,
  getClassBandLabel,
  getSubjectsForClass,
} from '../data/nebCurriculum';
import {
  ClassLevel,
  ExamResultRecord,
  QuestionHistoryEntry,
  StudentRecord,
  SubjectDefinition,
} from '../types';

interface ExamPortalViewProps {
  students: StudentRecord[];
  selectedStudent: StudentRecord | null;
  onSelectStudent: (student: StudentRecord) => void;
  results: ExamResultRecord[];
  questionHistory: QuestionHistoryEntry[];
  onStartExam: (subject: SubjectDefinition, classLevel: ClassLevel, questionCount: number) => void;
  onOpenRegisterStudent: () => void;
  spreadsheetReady: boolean;
}

export function ExamPortalView({
  students,
  selectedStudent,
  onSelectStudent,
  results,
  questionHistory,
  onStartExam,
  onOpenRegisterStudent,
  spreadsheetReady,
}: ExamPortalViewProps) {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(
    selectedStudent?.currentClass ?? 8
  );
  const [subjectFilter, setSubjectFilter] = useState<'all' | 'major' | 'minor'>('all');
  const [questionCountMode, setQuestionCountMode] = useState<number>(20);

  const unlockedUpTo: ClassLevel = selectedStudent?.unlockedUpTo ?? 8;

  const subjects = useMemo(() => {
    const list = getSubjectsForClass(selectedClass);
    if (subjectFilter === 'all') return list;
    return list.filter((s) => s.type === subjectFilter);
  }, [selectedClass, subjectFilter]);

  const studentResultsForClass = useMemo(() => {
    if (!selectedStudent) return [];
    return results.filter(
      (r) => r.studentId === selectedStudent.studentId && r.classLevel === selectedClass
    );
  }, [results, selectedStudent, selectedClass]);

  const getBestResultForSubject = (subjectName: string) => {
    const attempts = studentResultsForClass.filter((r) => r.subjectName === subjectName);
    if (attempts.length === 0) return null;
    return attempts.reduce((best, curr) =>
      curr.percentage > best.percentage ? curr : best
    );
  };

  const getSeenCount = (subject: SubjectDefinition) => {
    if (!selectedStudent) return 0;
    const key = `C${selectedClass}-${subject.id}`;
    return (
      questionHistory.find(
        (h) => h.studentId === selectedStudent.studentId && h.subjectKey === key
      )?.seenIds.length ?? 0
    );
  };

  const isClassPassed = (lvl: ClassLevel) => {
    if (!selectedStudent) return false;
    return lvl < selectedStudent.unlockedUpTo;
  };

  if (!spreadsheetReady) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
        <h2
          className="mt-4 text-xl font-semibold text-slate-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Initialize your Google Sheets database first
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Create or connect a spreadsheet in the top bar so student profiles, class unlocks, randomized question history, and exam marks save directly to Google Sheets.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Student Profile Selector Bar */}
      <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">Active candidate</p>
          {selectedStudent ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 className="text-lg font-semibold text-slate-900">
                {selectedStudent.fullName}
              </h2>
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {selectedStudent.studentId}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-xs text-slate-600">
                {selectedStudent.school || selectedStudent.district}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-xs font-medium text-[#047857]">
                Unlocked through Class {selectedStudent.unlockedUpTo}
              </span>
            </div>
          ) : (
            <p className="text-sm text-slate-600">
              No student registered yet. Add a student profile to track class unlocks and save scores to Google Sheets.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {students.length > 0 && (
            <select
              aria-label="Select active student"
              value={selectedStudent?.studentId ?? ''}
              onChange={(e) => {
                const found = students.find((s) => s.studentId === e.target.value);
                if (found) {
                  onSelectStudent(found);
                  setSelectedClass(found.currentClass);
                }
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
            >
              {students.map((s) => (
                <option key={s.studentId} value={s.studentId}>
                  {s.fullName} · Class {s.currentClass}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={onOpenRegisterStudent}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#0f172a] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1e293b]"
          >
            <UserPlus className="h-4 w-4" />
            Register Student
          </button>
        </div>
      </section>

      {/* Class 1–12 Progression Strip */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              className="text-xl font-semibold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Class Progression (1–12)
            </h2>
            <p className="text-sm text-slate-600">
              Passing any compulsory subject at ≥ 40% unlocks the next class level in Google Sheets.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Selected: Class {selectedClass} · {getClassBandLabel(selectedClass)}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {CLASS_LEVELS.map((lvl) => {
            const isUnlocked = selectedStudent ? lvl <= unlockedUpTo : lvl <= 8;
            const passed = isClassPassed(lvl);
            const active = selectedClass === lvl;

            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedClass(lvl)}
                className={`flex flex-col items-center justify-center rounded-lg border px-2 py-3 text-center transition-colors ${
                  active
                    ? 'border-[#b91c1c] bg-[#b91c1c] text-white'
                    : passed
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:border-emerald-300'
                    : isUnlocked
                    ? 'border-slate-200 bg-white text-slate-900 hover:border-slate-300'
                    : 'border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200/70'
                }`}
              >
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {lvl}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium">
                  {passed ? (
                    <>
                      <CheckCircle2 className="h-3 w-3" />
                      Done
                    </>
                  ) : isUnlocked ? (
                    <>
                      <Unlock className="h-3 w-3" />
                      Open
                    </>
                  ) : (
                    <>
                      <Lock className="h-3 w-3" />
                      Lock
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Toolbar for Subject Filter & Exam Length */}
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 w-fit">
          {(
            [
              { id: 'all', label: 'All Subjects' },
              { id: 'major', label: 'Major · 100 Marks' },
              { id: 'minor', label: 'Minor · 50 Marks' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubjectFilter(item.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                subjectFilter === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm">
          <label htmlFor="mcq-count-select" className="text-xs font-medium text-slate-600 whitespace-nowrap">
            Questions per sitting
          </label>
          <select
            id="mcq-count-select"
            value={questionCountMode}
            onChange={(e) => setQuestionCountMode(Number(e.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 tabular-nums focus:border-[#1e3a8a] focus:outline-none"
          >
            <option value={10}>10 MCQs (scaled to full marks)</option>
            <option value={20}>20 MCQs (scaled to full marks)</option>
            <option value={25}>25 MCQs (scaled to full marks)</option>
            <option value={50}>50 MCQs (2 mks major · 1 mk minor)</option>
            <option value={100}>100 MCQs (1 mk major · 50 minor)</option>
          </select>
        </div>
      </section>

      {/* Class Locked Notice */}
      {selectedStudent && selectedClass > unlockedUpTo && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          <span className="font-semibold">Locked level:</span> Class {selectedClass} unlocks automatically after {selectedStudent.fullName} passes Class {unlockedUpTo} with ≥ 40% marks. You can preview its subjects below.
        </div>
      )}

      {/* Subject Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => {
          const locked = selectedStudent ? selectedClass > unlockedUpTo : false;
          const best = getBestResultForSubject(subject.name);
          const seenCount = getSeenCount(subject);
          const qCount =
            subject.fullMarks === 50 && questionCountMode > 50
              ? 50
              : subject.fullMarks === 50 && questionCountMode === 50
              ? 25
              : questionCountMode;

          return (
            <article
              key={subject.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-medium">{subject.code}</span>
                  <span>
                    {subject.fullMarks} Marks · {subject.type === 'major' ? 'Major' : 'Minor'}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-semibold text-slate-900">
                  {subject.name}
                </h3>
                {subject.nepaliName && (
                  <p className="text-xs text-slate-500">{subject.nepaliName}</p>
                )}

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {subject.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {subject.durationMinutes} min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Shuffle className="h-3.5 w-3.5" />
                    Pass {subject.passMarks}/{subject.fullMarks}
                  </span>
                  {seenCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{seenCount} seen excluded</span>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="text-xs tabular-nums">
                  {best ? (
                    <span
                      className={`font-semibold ${
                        best.status === 'PASSED' ? 'text-[#047857]' : 'text-[#b91c1c]'
                      }`}
                    >
                      Best: {best.marksObtained}/{best.totalMarks} ({best.grade})
                    </span>
                  ) : (
                    <span className="text-slate-500">Not attempted</span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={locked || !selectedStudent}
                  onClick={() => onStartExam(subject, selectedClass, qCount)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#b91c1c] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                >
                  {locked ? (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      Locked
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      Sit Exam
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
