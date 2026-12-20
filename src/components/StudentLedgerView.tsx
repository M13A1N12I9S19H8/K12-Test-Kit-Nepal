import { useMemo, useState } from 'react';
import {
  Download,
  ExternalLink,
  Mail,
  Search,
  UserPlus,
  Users,
  FileSpreadsheet,
  Unlock,
} from 'lucide-react';
import { CLASS_LEVELS } from '../data/nebCurriculum';
import { exportRowsToCsv } from '../lib/appsScriptTemplate';
import {
  ClassLevel,
  ExamResultRecord,
  ScienceCertRecord,
  StudentRecord,
} from '../types';
import { StudentReportModal } from './StudentReportModal';

interface StudentLedgerViewProps {
  students: StudentRecord[];
  results: ExamResultRecord[];
  certifications: ScienceCertRecord[];
  spreadsheetUrl?: string;
  spreadsheetTitle?: string;
  onOpenRegisterStudent: () => void;
  onSendResultEmail: (result: ExamResultRecord) => Promise<void>;
  onSendCertEmail: (cert: ScienceCertRecord) => Promise<void>;
  onUnlockClassForStudent: (student: StudentRecord, newUnlockedClass: ClassLevel) => Promise<void>;
}

export function StudentLedgerView({
  students,
  results,
  certifications,
  spreadsheetUrl,
  spreadsheetTitle,
  onOpenRegisterStudent,
  onSendResultEmail,
  onSendCertEmail,
  onUnlockClassForStudent,
}: StudentLedgerViewProps) {
  const [subTab, setSubTab] = useState<'students' | 'results' | 'certs'>('students');
  const [query, setQuery] = useState('');
  const [reportStudent, setReportStudent] = useState<StudentRecord | null>(null);

  const handleExportCsv = () => {
    if (subTab === 'students') {
      exportRowsToCsv(
        'k12-nepal-students.csv',
        ['Student_ID', 'Full_Name', 'Email', 'Phone', 'School', 'Province', 'District', 'Current_Class', 'Unlocked_Up_To', 'Stream', 'Registered_At'],
        filteredStudents.map((s) => [s.studentId, s.fullName, s.email, s.phone, s.school, s.province, s.district, s.currentClass, s.unlockedUpTo, s.stream, s.registeredAt])
      );
    } else if (subTab === 'results') {
      exportRowsToCsv(
        'k12-nepal-exam-results.csv',
        ['Attempt_ID', 'Timestamp', 'Student_ID', 'Student_Name', 'Email', 'Class', 'Subject', 'Type', 'Total_Marks', 'Marks_Obtained', 'Percentage', 'Grade', 'GPA', 'Status', 'Seed', 'Email_Sent'],
        filteredResults.map((r) => [r.attemptId, r.timestamp, r.studentId, r.studentName, r.email, r.classLevel, r.subjectName, r.subjectType, r.totalMarks, r.marksObtained, r.percentage, r.grade, r.gpa, r.status, r.questionSetSeed, r.emailSent])
      );
    } else {
      exportRowsToCsv(
        'k12-nepal-science-certs-700.csv',
        ['Certificate_ID', 'Issued_At', 'Student_ID', 'Student_Name', 'Email', 'Track', 'Physics', 'Chemistry', 'Math_Bio', 'Computer', 'English', 'Nepali', 'GK_Nepal', 'Total_700', 'Percentage', 'GPA', 'Grade', 'Status', 'Email_Sent'],
        filteredCerts.map((c) => [c.certificateId, c.issuedAt, c.studentId, c.studentName, c.email, c.trackChoice, c.physics, c.chemistry, c.mathOrBiology, c.computer, c.english, c.nepali, c.gkNepal, c.totalMarks, c.percentage, c.gpa, c.grade, c.status, c.emailSent])
      );
    }
  };

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.district.toLowerCase().includes(q) ||
        s.school.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q)
    );
  }, [students, query]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return results;
    return results.filter(
      (r) =>
        r.studentName.toLowerCase().includes(q) ||
        r.subjectName.toLowerCase().includes(q) ||
        r.attemptId.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q)
    );
  }, [results, query]);

  const filteredCerts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return certifications;
    return certifications.filter(
      (c) =>
        c.studentName.toLowerCase().includes(q) ||
        c.certificateId.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [certifications, query]);

  const passRate = useMemo(() => {
    if (results.length === 0) return 0;
    return Math.round(
      (results.filter((r) => r.status === 'PASSED').length / results.length) * 100
    );
  }, [results]);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#047857]">
            Live Google Sheets Database
          </p>
          <h2
            className="mt-1.5 text-2xl font-bold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Student Ledger &amp; Reports
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {spreadsheetTitle
              ? `Synced with “${spreadsheetTitle}”. All records persist directly inside your Google Sheet.`
              : 'Connect or initialize a Google Sheet to view live student records.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          {spreadsheetUrl && (
            <a
              href={spreadsheetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#047857]" />
              Open Sheet
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <button
            type="button"
            onClick={onOpenRegisterStudent}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1e293b]"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Add Student
          </button>
        </div>
      </section>

      {/* Summary metrics bar */}
      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Registered Students</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {students.length}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Recorded Exams</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {results.length}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Pass Rate</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {results.length > 0 ? `${passRate}%` : '—'}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Science Certificates</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {certifications.length}
          </p>
        </div>
      </section>

      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 w-fit">
          {(
            [
              { id: 'students', label: `Students (${students.length})` },
              { id: 'results', label: `Exam Results (${results.length})` },
              { id: 'certs', label: `Science Certs (${certifications.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                subTab === t.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, ID, district, email…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/15"
          />
        </div>
      </div>

      {/* Tables */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {subTab === 'students' && (
          filteredStudents.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-3 text-sm font-medium text-slate-900">
                No students in Google Sheets yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Register your first student to start tracking NEB exam scores and class unlocks.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3 text-left">Student</th>
                    <th className="px-4 py-3 text-left">School &amp; Location</th>
                    <th className="px-4 py-3 text-left">Stream</th>
                    <th className="px-4 py-3 text-right">Current</th>
                    <th className="px-4 py-3 text-right">Unlocked Up To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {filteredStudents.map((s) => (
                    <tr key={s.studentId} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setReportStudent(s)}
                          className="text-left font-semibold text-slate-900 hover:text-[#1e3a8a] hover:underline"
                        >
                          {s.fullName}
                        </button>
                        <p className="text-xs text-slate-500">
                          <span className="font-mono">{s.studentId}</span> · {s.email}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        <p className="text-slate-900">{s.school || '—'}</p>
                        <p>{s.district}, {s.province}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">{s.stream}</td>
                      <td className="px-4 py-3 text-right font-mono text-xs">
                        Class {s.currentClass}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Unlock className="h-3.5 w-3.5 text-[#047857]" />
                          <select
                            aria-label={`Unlocked class for ${s.fullName}`}
                            value={s.unlockedUpTo}
                            onChange={(e) =>
                              onUnlockClassForStudent(s, Number(e.target.value) as ClassLevel)
                            }
                            className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-mono text-slate-900"
                          >
                            {CLASS_LEVELS.map((lvl) => (
                              <option key={lvl} value={lvl}>
                                Class {lvl}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}

        {subTab === 'results' && (
          filteredResults.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-sm font-medium text-slate-900">
                No exam results recorded yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Complete an exam in the Exam Portal and save it to Google Sheets.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3 text-left">Candidate</th>
                    <th className="px-4 py-3 text-left">Class &amp; Subject</th>
                    <th className="px-4 py-3 text-right">Score</th>
                    <th className="px-4 py-3 text-right">Grade / GPA</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-right">Report</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {filteredResults.map((r) => (
                    <tr key={r.attemptId} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{r.studentName}</p>
                        <p className="font-mono text-[11px] text-slate-500">{r.attemptId}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        Class {r.classLevel} · {r.subjectName}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs font-semibold">
                        {r.marksObtained}/{r.totalMarks} ({r.percentage.toFixed(1)}%)
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs">
                        {r.grade} ({r.gpa.toFixed(1)})
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        <span className={r.status === 'PASSED' ? 'text-[#047857]' : 'text-[#b91c1c]'}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onSendResultEmail(r)}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          <Mail className="h-3 w-3" />
                          {r.emailSent === 'YES' ? 'Resend' : 'Email'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}

        {subTab === 'certs' && (
          filteredCerts.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-sm font-medium text-slate-900">
                No Science Stream certificates issued yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Complete the 7-paper 700-mark exam in the Science 700 module.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3 text-left">Certificate ID</th>
                    <th className="px-4 py-3 text-left">Candidate</th>
                    <th className="px-4 py-3 text-left">Track</th>
                    <th className="px-4 py-3 text-right">Aggregate</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-right">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {filteredCerts.map((c) => (
                    <tr key={c.certificateId} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                        {c.certificateId}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{c.studentName}</p>
                        <p className="text-xs text-slate-500">{c.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {c.trackChoice === 'math' ? 'Math' : 'Biology'}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs font-semibold">
                        {c.totalMarks}/700 ({c.grade})
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        <span className={c.status === 'CERTIFIED' ? 'text-[#047857]' : 'text-[#b91c1c]'}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onSendCertEmail(c)}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          <Mail className="h-3 w-3" />
                          {c.emailSent === 'YES' ? 'Resend' : 'Email'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </section>

      <StudentReportModal
        student={reportStudent}
        results={results}
        certifications={certifications}
        onClose={() => setReportStudent(null)}
      />
    </div>
  );
}
