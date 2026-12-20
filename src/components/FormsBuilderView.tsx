import { useMemo, useState } from 'react';
import { Check, Code2, Copy, ExternalLink, FileText, Plus, Shuffle } from 'lucide-react';
import {
  CLASS_LEVELS,
  getScienceCertPapers,
  getSubjectsForClass,
} from '../data/nebCurriculum';
import { buildAppsScriptTemplate } from '../lib/appsScriptTemplate';
import { ClassLevel, GeneratedFormRecord, SubjectDefinition } from '../types';

interface FormsBuilderViewProps {
  generatedForms: GeneratedFormRecord[];
  onCreateGoogleForm: (options: {
    classLabel: string;
    classLevel: ClassLevel;
    subject: SubjectDefinition;
    questionCount: number;
    title: string;
  }) => Promise<void>;
  spreadsheetReady: boolean;
  spreadsheetId?: string;
}

export function FormsBuilderView({
  generatedForms,
  onCreateGoogleForm,
  spreadsheetReady,
  spreadsheetId = '',
}: FormsBuilderViewProps) {
  const [sourceMode, setSourceMode] = useState<'class' | 'science'>('class');
  const [classLevel, setClassLevel] = useState<ClassLevel>(8);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [copiedScript, setCopiedScript] = useState(false);

  const scriptCode = useMemo(() => buildAppsScriptTemplate(spreadsheetId), [spreadsheetId]);

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(scriptCode);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2500);
    } catch {
      setCopiedScript(false);
    }
  };

  const availableSubjects = useMemo(() => {
    if (sourceMode === 'science') {
      return getScienceCertPapers('math').map((p) => p.subject).concat([
        getScienceCertPapers('biology')[2].subject,
      ]);
    }
    return getSubjectsForClass(classLevel);
  }, [sourceMode, classLevel]);

  const activeSubject =
    availableSubjects.find((s) => s.id === selectedSubjectId) ?? availableSubjects[0];

  const handleGenerate = async () => {
    if (!activeSubject) return;
    const classLabel =
      sourceMode === 'science' ? 'Science Stream 700' : `Class ${classLevel}`;
    const title = `K12 Nepal · ${classLabel} · ${activeSubject.name} (${activeSubject.fullMarks} Marks)`;
    await onCreateGoogleForm({
      classLabel,
      classLevel: sourceMode === 'science' ? 12 : classLevel,
      subject: activeSubject,
      questionCount: activeSubject.fullMarks === 50 && questionCount > 25 ? 25 : questionCount,
      title,
    });
  };

  return (
    <div className="space-y-8">
      <section className="border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold tracking-wider text-[#1e3a8a]">
          Google Forms Quiz Generator
        </p>
        <h2
          className="mt-1.5 text-2xl font-bold text-slate-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Export Live Google Form Quizzes
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-slate-600">
          Generate a real, self-grading Google Form quiz from any NEB class subject or Science Stream paper. Student name, email, and school fields are added automatically, and every generated Form URL is logged to your Google Sheet.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Builder Form */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-5">
          <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 w-fit">
            <button
              type="button"
              onClick={() => {
                setSourceMode('class');
                setSelectedSubjectId('');
              }}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                sourceMode === 'class'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Class 1–12 Subject
            </button>
            <button
              type="button"
              onClick={() => {
                setSourceMode('science');
                setSelectedSubjectId('');
              }}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                sourceMode === 'science'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Science Cert Paper
            </button>
          </div>

          {sourceMode === 'class' && (
            <div className="space-y-1.5">
              <label htmlFor="form-class" className="block text-xs font-medium text-slate-700">
                Class Level
              </label>
              <select
                id="form-class"
                value={classLevel}
                onChange={(e) => {
                  setClassLevel(Number(e.target.value) as ClassLevel);
                  setSelectedSubjectId('');
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {CLASS_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Class {lvl}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="form-subject" className="block text-xs font-medium text-slate-700">
              NEB Subject
            </label>
            <select
              id="form-subject"
              value={activeSubject?.id ?? ''}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              {availableSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.fullMarks} Marks · {s.type === 'major' ? 'Major' : 'Minor'})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="form-qcount" className="block text-xs font-medium text-slate-700">
              Randomized Questions Count
            </label>
            <select
              id="form-qcount"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums"
            >
              <option value={10}>10 MCQs (fast classroom quiz)</option>
              <option value={20}>20 MCQs (standard structured set)</option>
              <option value={25}>25 MCQs (extended paper)</option>
              <option value={50}>50 MCQs (full 100-mark paper)</option>
            </select>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 space-y-1">
            <p className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <Shuffle className="h-3.5 w-3.5" />
              Freshly jumbled blueprint on creation
            </p>
            <p>
              25% Recall · 30% Comprehension · 30% Application · 15% Analysis with randomized A/B/C/D options and automatic quiz grading keys.
            </p>
          </div>

          <button
            type="button"
            disabled={!spreadsheetReady || !activeSubject}
            onClick={handleGenerate}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#b91c1c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            <Plus className="h-4 w-4" />
            Create Live Google Form Quiz
          </button>
        </div>

        {/* Registry Table */}
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden lg:col-span-7">
          <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Generated Forms Registry
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {generatedForms.length} forms
            </span>
          </div>

          {generatedForms.length === 0 ? (
            <div className="p-10 text-center">
              <FileText className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-3 text-sm font-medium text-slate-900">
                No Google Forms generated yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Pick a class and subject on the left to publish a live Google Form quiz to your Drive.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs font-medium text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2.5 text-left">Form Title</th>
                    <th className="px-4 py-2.5 text-left">Level</th>
                    <th className="px-4 py-2.5 text-right">Marks</th>
                    <th className="px-4 py-2.5 text-right">Links</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {generatedForms.map((f) => (
                    <tr key={f.formId} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{f.title}</p>
                        <p className="font-mono text-[11px] text-slate-500">{f.createdAt.slice(0, 10)}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{f.classLabel}</td>
                      <td className="px-4 py-3 text-right font-mono text-xs">{f.totalMarks}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3 text-xs font-medium">
                          <a
                            href={f.formUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-900"
                          >
                            Edit
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={f.responderUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#1e3a8a] hover:underline"
                          >
                            Share
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Google Sheets Apps Script Auto-Email & Certificate Trigger */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div className="flex items-start gap-3">
            <Code2 className="mt-0.5 h-5 w-5 text-[#1e3a8a] shrink-0" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Google Sheets Apps Script (Auto-Email &amp; Certificate Trigger)
              </h3>
              <p className="text-xs text-slate-600">
                Paste into Extensions → Apps Script in your connected sheet and add an <span className="font-mono">onFormSubmit</span> trigger so Google Sheets emails reports automatically even when students use standalone Forms.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyScript}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            {copiedScript ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#047857]" />
                Copied Script
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Apps Script
              </>
            )}
          </button>
        </div>
        <pre className="max-h-72 overflow-auto bg-[#0f172a] p-5 font-mono text-xs leading-relaxed text-slate-100">
          {scriptCode}
        </pre>
      </section>
    </div>
  );
}
