import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Mail,
  Play,
  Printer,
  RotateCcw,
  Save,
} from 'lucide-react';
import { calculateNebGrade, getScienceCertPapers } from '../data/nebCurriculum';
import {
  ScienceCertRecord,
  SciencePaperKey,
  ScienceSittingPaperResult,
  ScienceTrackChoice,
  StudentRecord,
  SubjectDefinition,
} from '../types';

const CREST_IMG = '/src/assets/images/certificate_crest_nepal_1797734113932.jpg';

interface ScienceCertViewProps {
  selectedStudent: StudentRecord | null;
  certifications: ScienceCertRecord[];
  trackChoice: ScienceTrackChoice;
  onChangeTrack: (track: ScienceTrackChoice) => void;
  sittingResults: Partial<Record<SciencePaperKey, ScienceSittingPaperResult>>;
  onStartPaper: (paperKey: SciencePaperKey, subject: SubjectDefinition) => void;
  onResetSitting: () => void;
  onIssueCertificate: (record: ScienceCertRecord, allQuestionIds: string[], sendEmail: boolean) => Promise<void>;
  onSendExistingCertEmail: (cert: ScienceCertRecord) => Promise<void>;
  spreadsheetUrl?: string;
}

export function ScienceCertView({
  selectedStudent,
  certifications,
  trackChoice,
  onChangeTrack,
  sittingResults,
  onStartPaper,
  onResetSitting,
  onIssueCertificate,
  onSendExistingCertEmail,
  spreadsheetUrl,
}: ScienceCertViewProps) {
  const [activeCert, setActiveCert] = useState<ScienceCertRecord | null>(null);
  const [crestFailed, setCrestFailed] = useState(false);

  const papers = useMemo(() => getScienceCertPapers(trackChoice), [trackChoice]);

  const completedCount = papers.filter((p) => sittingResults[p.key]).length;
  const totalObtained = papers.reduce(
    (sum, p) => sum + (sittingResults[p.key]?.marksObtained ?? 0),
    0
  );
  const allCompleted = completedCount === 7;
  const overallPct = Number(((totalObtained / 700) * 100).toFixed(1));
  const overallGrade = calculateNebGrade(overallPct);
  const everyPaperPassed = papers.every(
    (p) => (sittingResults[p.key]?.marksObtained ?? 0) >= 40
  );

  const displayedCert = activeCert ?? certifications[0] ?? null;

  const handleIssue = async (sendEmail: boolean) => {
    if (!selectedStudent || !allCompleted) return;
    const certId = `SCI-NP-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const record: ScienceCertRecord = {
      certificateId: certId,
      issuedAt: new Date().toISOString().slice(0, 10),
      studentId: selectedStudent.studentId,
      studentName: selectedStudent.fullName,
      email: selectedStudent.email,
      trackChoice,
      physics: sittingResults.physics?.marksObtained ?? 0,
      chemistry: sittingResults.chemistry?.marksObtained ?? 0,
      mathOrBiology: sittingResults.mathOrBiology?.marksObtained ?? 0,
      computer: sittingResults.computer?.marksObtained ?? 0,
      english: sittingResults.english?.marksObtained ?? 0,
      nepali: sittingResults.nepali?.marksObtained ?? 0,
      gkNepal: sittingResults.gkNepal?.marksObtained ?? 0,
      totalMarks: totalObtained,
      percentage: overallPct,
      gpa: overallGrade.gpa,
      grade: overallGrade.grade,
      status: everyPaperPassed && overallPct >= 40 ? 'CERTIFIED' : 'NOT CERTIFIED',
      emailSent: 'NO',
    };
    const allIds = papers.flatMap((p) => sittingResults[p.key]?.questionIds ?? []);
    await onIssueCertificate(record, allIds, sendEmail);
    setActiveCert(record);
  };

  return (
    <div className="space-y-8">
      {/* Header & Track Selector */}
      <section className="no-print flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#1e3a8a]">
            Certification Exam Module · 700 Total Marks
          </p>
          <h2
            className="mt-1.5 text-2xl font-bold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Science Stream Certification
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Seven 100-mark MCQ examinations spanning Physics, Chemistry, Mathematics or Biology, Computer Science, English, Nepali, and GK &amp; History of Nepal. Issued certificates pull directly from the <span className="font-mono text-xs">Science_Cert_700</span> Google Sheets tab.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-slate-200/70 p-1 w-fit">
          <button
            type="button"
            onClick={() => onChangeTrack('math')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              trackChoice === 'math'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Physical Group (Math)
          </button>
          <button
            type="button"
            onClick={() => onChangeTrack('biology')}
            className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              trackChoice === 'biology'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bio Group (Biology)
          </button>
        </div>
      </section>

      {/* Progress & 7 Papers Grid */}
      <section className="no-print space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm tabular-nums">
            <div>
              <span className="text-xs text-slate-500">Candidate</span>
              <p className="font-semibold text-slate-900">
                {selectedStudent ? selectedStudent.fullName : 'Select or register student first'}
              </p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Papers Completed</span>
              <p className="font-mono font-semibold text-slate-900">{completedCount} / 7</p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Aggregate Marks</span>
              <p className="font-mono font-semibold text-slate-900">{totalObtained} / 700</p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Projected Grade</span>
              <p className="font-mono font-semibold text-slate-900">
                {overallPct.toFixed(1)}% ({overallGrade.grade})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetSitting}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Sitting
              </button>
            )}
            <button
              type="button"
              disabled={!allCompleted || !selectedStudent}
              onClick={() => handleIssue(false)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1e293b] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              <Save className="h-3.5 w-3.5" />
              Issue Certificate to Sheet
            </button>
            <button
              type="button"
              disabled={!allCompleted || !selectedStudent}
              onClick={() => handleIssue(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#b91c1c] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              <Mail className="h-3.5 w-3.5" />
              Issue &amp; Email Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {papers.map(({ key, paperNumber, subject }) => {
            const done = sittingResults[key];
            return (
              <article
                key={key}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 ${
                  done ? 'border-emerald-200' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{paperNumber}</span>
                    <span className="font-mono">100 marks</span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">
                    {subject.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  {done ? (
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#047857] tabular-nums">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {done.marksObtained}/100 ({done.grade})
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">Pending</span>
                  )}

                  <button
                    type="button"
                    disabled={!selectedStudent}
                    onClick={() => onStartPaper(key, subject)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <Play className="h-3 w-3" />
                    {done ? 'Retake' : 'Start'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Printable Official Certificate synced from Google Sheets */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3
              className="text-xl font-semibold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Certificate Preview (from Google Sheets)
            </h3>
            <p className="text-sm text-slate-600">
              Select any issued record from the certification registry to inspect or print as PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {certifications.length > 0 && (
              <select
                aria-label="Select issued certificate"
                value={displayedCert?.certificateId ?? ''}
                onChange={(e) => {
                  const found = certifications.find((c) => c.certificateId === e.target.value);
                  if (found) setActiveCert(found);
                }}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
              >
                {certifications.map((c) => (
                  <option key={c.certificateId} value={c.certificateId}>
                    {c.certificateId} · {c.studentName} ({c.totalMarks}/700)
                  </option>
                ))}
              </select>
            )}
            {displayedCert && (
              <>
                <button
                  type="button"
                  onClick={() => onSendExistingCertEmail(displayedCert)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Certificate
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1e293b]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
              </>
            )}
          </div>
        </div>

        {displayedCert ? (
          <div className="certificate-print-surface mx-auto max-w-4xl rounded-xl border-2 border-[#991b1b] bg-white p-8 shadow-sm sm:p-12">
            <div className="border border-amber-300/80 p-6 sm:p-10">
              <div className="flex flex-col items-center text-center">
                {!crestFailed ? (
                  <img
                    src={CREST_IMG}
                    alt="Official academic crest"
                    referrerPolicy="no-referrer"
                    onError={() => setCrestFailed(true)}
                    className="h-20 w-20 object-contain"
                  />
                ) : (
                  <Award className="h-14 w-14 text-[#991b1b]" />
                )}
                <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#991b1b]">
                  K12 TEST-KIT NEPAL · ACADEMIC CERTIFICATION BOARD
                </p>
                <h2
                  className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Science Stream Certificate
                </h2>
                <p className="mt-3 text-sm text-slate-600">
                  This certifies that
                </p>
                <p
                  className="mt-1 text-2xl font-semibold text-slate-900 underline decoration-amber-400 underline-offset-8 sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {displayedCert.studentName}
                </p>
                <p className="mt-4 max-w-xl text-sm text-slate-600">
                  has completed the 700-mark Science Stream Certification Examination ({displayedCert.trackChoice === 'math' ? 'Mathematics Track' : 'Biology Track'}) with an aggregate score of{' '}
                  <strong className="font-mono text-slate-900 tabular-nums">
                    {displayedCert.totalMarks} / 700 ({displayedCert.percentage.toFixed(1)}%)
                  </strong>
                  , earning Grade <strong className="text-slate-900">{displayedCert.grade}</strong> (GPA{' '}
                  <strong className="font-mono text-slate-900">{displayedCert.gpa.toFixed(1)}</strong>).
                </p>
              </div>

              <div className="mt-8 overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-y border-slate-300 bg-slate-50 text-xs font-semibold text-slate-700">
                      <th className="px-3 py-2 text-left">Paper</th>
                      <th className="px-3 py-2 text-right">Full Marks</th>
                      <th className="px-3 py-2 text-right">Marks Obtained</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 tabular-nums">
                    <tr>
                      <td className="px-3 py-2">Paper I · Physics</td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.physics}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Paper II · Chemistry</td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.chemistry}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">
                        Paper III · {displayedCert.trackChoice === 'math' ? 'Mathematics' : 'Biology'}
                      </td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.mathOrBiology}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Paper IV · Computer Science</td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.computer}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Paper V · English</td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.english}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Paper VI · Nepali</td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.nepali}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Paper VII · GK &amp; History of Nepal</td>
                      <td className="px-3 py-2 text-right font-mono">100</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold">{displayedCert.gkNepal}</td>
                    </tr>
                    <tr className="border-t-2 border-slate-400 bg-slate-50 font-semibold">
                      <td className="px-3 py-2.5">Aggregate Total</td>
                      <td className="px-3 py-2.5 text-right font-mono">700</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[#991b1b]">
                        {displayedCert.totalMarks}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-slate-200 pt-5 text-xs text-slate-600">
                <div className="space-y-1 font-mono tabular-nums">
                  <p>Certificate ID: {displayedCert.certificateId}</p>
                  <p>Student ID: {displayedCert.studentId}</p>
                  <p>Issued: {displayedCert.issuedAt}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="font-semibold text-slate-900">Status: {displayedCert.status}</p>
                  {spreadsheetUrl ? (
                    <a
                      href={spreadsheetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="no-print text-[#1e3a8a] hover:underline"
                    >
                      Verify row in Google Sheets
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Award className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-medium text-slate-900">
              No Science Stream certificates issued yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Complete all seven 100-mark papers above and click “Issue Certificate to Sheet” to generate a printable record from Google Sheets.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
