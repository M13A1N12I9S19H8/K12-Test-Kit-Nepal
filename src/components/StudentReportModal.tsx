import { Printer, X, CheckCircle2, Unlock, Lock } from 'lucide-react';
import { CLASS_LEVELS } from '../data/nebCurriculum';
import { ExamResultRecord, ScienceCertRecord, StudentRecord } from '../types';

interface StudentReportModalProps {
  student: StudentRecord | null;
  results: ExamResultRecord[];
  certifications: ScienceCertRecord[];
  onClose: () => void;
}

export function StudentReportModal({
  student,
  results,
  certifications,
  onClose,
}: StudentReportModalProps) {
  if (!student) return null;

  const studentResults = results.filter((r) => r.studentId === student.studentId);
  const studentCerts = certifications.filter((c) => c.studentId === student.studentId);
  const avgPct =
    studentResults.length > 0
      ? Number(
          (
            studentResults.reduce((acc, r) => acc + r.percentage, 0) /
            studentResults.length
          ).toFixed(1)
        )
      : 0;
  const avgGpa =
    studentResults.length > 0
      ? Number(
          (
            studentResults.reduce((acc, r) => acc + r.gpa, 0) /
            studentResults.length
          ).toFixed(2)
        )
      : 0;

  // Group best score per subject for clean SVG chart
  const subjectMap = new Map<string, number>();
  studentResults.forEach((r) => {
    const label = `C${r.classLevel} ${r.subjectName.replace('Compulsory ', '')}`;
    const prev = subjectMap.get(label) ?? 0;
    if (r.percentage > prev) subjectMap.set(label, r.percentage);
  });
  const chartEntries = Array.from(subjectMap.entries()).slice(0, 8);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="certificate-print-surface max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="no-print flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h3
            className="text-lg font-semibold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Student Progress Report Card
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f172a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1e293b]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Report
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report card"
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6">
          {/* Header identity */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#b91c1c]">
                K12 Test-Kit Nepal · Cumulative Academic Record
              </p>
              <h2
                className="mt-1 text-2xl font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {student.fullName}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                <span className="font-mono">{student.studentId}</span> · {student.email}
                {student.phone ? ` · ${student.phone}` : ''}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                {student.school || 'School not specified'} · {student.district}, {student.province}
              </p>
            </div>
            <div className="text-right font-mono tabular-nums space-y-1 text-xs">
              <p className="text-slate-500">Average Score</p>
              <p className="text-2xl font-bold text-slate-900">
                {studentResults.length > 0 ? `${avgPct}%` : '—'}
              </p>
              <p className="text-slate-600">
                GPA {studentResults.length > 0 ? avgGpa.toFixed(2) : '—'} · {student.stream}
              </p>
            </div>
          </div>

          {/* Class 1-12 Unlock Matrix */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">
              Class 1–12 Unlock Status
            </h4>
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
              {CLASS_LEVELS.map((lvl) => {
                const passed = lvl < student.unlockedUpTo;
                const open = lvl === student.unlockedUpTo;
                return (
                  <div
                    key={lvl}
                    className={`flex flex-col items-center rounded-md border py-2 text-[11px] font-mono tabular-nums ${
                      passed
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : open
                        ? 'border-[#1e3a8a] bg-blue-50 text-[#1e3a8a]'
                        : 'border-slate-200 bg-slate-50 text-slate-400'
                    }`}
                  >
                    <span className="font-semibold">{lvl}</span>
                    {passed ? (
                      <CheckCircle2 className="mt-0.5 h-3 w-3" />
                    ) : open ? (
                      <Unlock className="mt-0.5 h-3 w-3" />
                    ) : (
                      <Lock className="mt-0.5 h-3 w-3" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subject Performance Bar Chart (Inline SVG) */}
          {chartEntries.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-slate-700">
                Best Subject Scores (% of Full Marks)
              </h4>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                {chartEntries.map(([label, pct]) => (
                  <div key={label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="truncate font-medium text-slate-800">{label}</span>
                      <span className="font-mono font-semibold text-slate-900">{pct.toFixed(1)}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full transition-all ${
                          pct >= 70
                            ? 'bg-[#047857]'
                            : pct >= 40
                            ? 'bg-[#1e3a8a]'
                            : 'bg-[#b91c1c]'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(4, pct))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exam History Table */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">
              Recorded Attempts ({studentResults.length})
            </h4>
            {studentResults.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                No exam attempts recorded yet for {student.fullName}.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                    <tr>
                      <th className="px-3 py-2 text-left">Subject</th>
                      <th className="px-3 py-2 text-right">Score</th>
                      <th className="px-3 py-2 text-right">Grade</th>
                      <th className="px-3 py-2 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {studentResults.map((r) => (
                      <tr key={r.attemptId}>
                        <td className="px-3 py-2 font-medium text-slate-900">
                          Class {r.classLevel} · {r.subjectName}
                        </td>
                        <td className="px-3 py-2 text-right font-mono">
                          {r.marksObtained}/{r.totalMarks} ({r.percentage.toFixed(1)}%)
                        </td>
                        <td className="px-3 py-2 text-right font-mono">{r.grade}</td>
                        <td className="px-3 py-2 font-semibold">
                          <span className={r.status === 'PASSED' ? 'text-[#047857]' : 'text-[#b91c1c]'}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {studentCerts.length > 0 && (
            <div className="space-y-2 border-t border-slate-200 pt-4">
              <h4 className="text-xs font-semibold text-slate-700">
                Science Stream 700-Mark Certificates ({studentCerts.length})
              </h4>
              {studentCerts.map((c) => (
                <div
                  key={c.certificateId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-2.5 text-xs"
                >
                  <span className="font-mono font-semibold text-slate-900">
                    {c.certificateId} · {c.issuedAt}
                  </span>
                  <span className="font-mono font-semibold text-[#991b1b] tabular-nums">
                    {c.totalMarks}/700 ({c.percentage.toFixed(1)}% · {c.grade}) · {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
