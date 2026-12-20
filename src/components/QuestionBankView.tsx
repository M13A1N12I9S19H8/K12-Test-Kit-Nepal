import React, { useMemo, useState } from 'react';
import { Database, Plus, Search, UploadCloud } from 'lucide-react';
import { CLASS_LEVELS } from '../data/nebCurriculum';
import { SECTION_TITLES, getAllBuiltInQuestions } from '../data/questionBank';
import {
  ClassLevel,
  MCQQuestion,
  QuestionSection,
  SubjectDefinition,
} from '../types';

const CATEGORIES: { value: SubjectDefinition['category']; label: string }[] = [
  { value: 'physics', label: 'Physics' },
  { value: 'chemistry', label: 'Chemistry' },
  { value: 'biology', label: 'Biology' },
  { value: 'math', label: 'Mathematics' },
  { value: 'computer', label: 'Computer Science' },
  { value: 'english', label: 'English' },
  { value: 'nepali', label: 'Nepali (नेपाली)' },
  { value: 'gk_nepal', label: 'GK & History of Nepal' },
  { value: 'science', label: 'General Science' },
  { value: 'social', label: 'Social Studies' },
  { value: 'health', label: 'Health & Physical Ed' },
  { value: 'economics', label: 'Economics' },
  { value: 'accountancy', label: 'Accountancy' },
];

interface QuestionBankViewProps {
  customQuestions: MCQQuestion[];
  spreadsheetReady: boolean;
  onAddCustomQuestion: (q: MCQQuestion) => Promise<void>;
  onSeedBuiltInToSheet: (missing: MCQQuestion[]) => Promise<void>;
}

export function QuestionBankView({
  customQuestions,
  spreadsheetReady,
  onAddCustomQuestion,
  onSeedBuiltInToSheet,
}: QuestionBankViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | SubjectDefinition['category']>('all');
  const [sectionFilter, setSectionFilter] = useState<'all' | QuestionSection>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'sheet' | 'builtin'>('all');
  const [query, setQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add form state
  const [newCategory, setNewCategory] = useState<SubjectDefinition['category']>('science');
  const [newSection, setNewSection] = useState<QuestionSection>('A');
  const [minClass, setMinClass] = useState<ClassLevel>(8);
  const [maxClass, setMaxClass] = useState<ClassLevel>(10);
  const [prompt, setPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState<number>(0);
  const [explanation, setExplanation] = useState('');

  const builtIn = useMemo(() => getAllBuiltInQuestions(), []);
  const customIds = useMemo(() => new Set(customQuestions.map((q) => q.id)), [customQuestions]);

  const missingFromSheet = useMemo(
    () => builtIn.filter((q) => !customIds.has(q.id)),
    [builtIn, customIds]
  );

  const combined = useMemo(() => {
    const taggedSheet = customQuestions.map((q) => ({ ...q, source: 'sheet' as const }));
    const taggedBuiltIn = builtIn
      .filter((q) => !customIds.has(q.id))
      .map((q) => ({ ...q, source: 'builtin' as const }));
    return [...taggedSheet, ...taggedBuiltIn];
  }, [customQuestions, builtIn, customIds]);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return combined.filter((q) => {
      if (categoryFilter !== 'all' && q.subjectCategory !== categoryFilter) return false;
      if (sectionFilter !== 'all' && q.section !== sectionFilter) return false;
      if (sourceFilter !== 'all' && q.source !== sourceFilter) return false;
      if (text) {
        return (
          q.prompt.toLowerCase().includes(text) ||
          q.id.toLowerCase().includes(text) ||
          q.options.some((o) => o.toLowerCase().includes(text))
        );
      }
      return true;
    });
  }, [combined, categoryFilter, sectionFilter, sourceFilter, query]);

  const handleSubmitNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !optA.trim() || !optB.trim() || !optC.trim() || !optD.trim()) return;
    const item: MCQQuestion = {
      id: `SH-${newCategory.toUpperCase().slice(0, 3)}-${Date.now().toString(36).toUpperCase()}`,
      subjectCategory: newCategory,
      section: newSection,
      sectionTitle: SECTION_TITLES[newSection],
      minClass,
      maxClass: maxClass < minClass ? minClass : maxClass,
      prompt: prompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex,
      explanation: explanation.trim() || 'Added directly via Question Bank Studio.',
      marks: 1,
    };
    await onAddCustomQuestion(item);
    setPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setExplanation('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#1e3a8a]">
            Curriculum Repository · Question_Bank Tab
          </p>
          <h2
            className="mt-1.5 text-2xl font-bold text-slate-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            NEB Question Bank Studio
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Browse curated NEB MCQs across all 13 subject areas, push the entire bank into your Google Sheet’s <span className="font-mono text-xs">Question_Bank</span> tab, or add school-specific questions that automatically enter randomized exams.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={!spreadsheetReady || missingFromSheet.length === 0}
            onClick={() => onSeedBuiltInToSheet(missingFromSheet)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <UploadCloud className="h-3.5 w-3.5 text-[#047857]" />
            Sync {missingFromSheet.length} to Sheet
          </button>
          <button
            type="button"
            disabled={!spreadsheetReady}
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1e293b] disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" />
            {showAddForm ? 'Hide Form' : 'Add Question'}
          </button>
        </div>
      </section>

      {/* Summary metrics */}
      <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
        <div className="bg-white p-4">
          <p className="text-xs text-slate-500">Total Active Pool</p>
          <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
            {combined.length}
          </p>
        </div>
        <div className="bg-white p-4">
          <p className="text-xs text-slate-500">Stored in Google Sheets</p>
          <p className="mt-1 font-mono text-xl font-semibold text-[#047857] tabular-nums">
            {customQuestions.length}
          </p>
        </div>
        <div className="bg-white p-4">
          <p className="text-xs text-slate-500">Built-In Unsynced</p>
          <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
            {missingFromSheet.length}
          </p>
        </div>
        <div className="bg-white p-4">
          <p className="text-xs text-slate-500">Matching Filter</p>
          <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
            {filtered.length}
          </p>
        </div>
      </section>

      {/* Add Custom Question Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmitNew}
          className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h3 className="text-base font-semibold text-slate-900">
            Add Custom NEB MCQ to Google Sheets
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">Subject Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as SubjectDefinition['category'])}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">Section</label>
              <select
                value={newSection}
                onChange={(e) => setNewSection(e.target.value as QuestionSection)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="A">Section A · Recall</option>
                <option value="B">Section B · Comprehension</option>
                <option value="C">Section C · Application</option>
                <option value="D">Section D · Analysis</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">Min Class</label>
              <select
                value={minClass}
                onChange={(e) => setMinClass(Number(e.target.value) as ClassLevel)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {CLASS_LEVELS.map((l) => (
                  <option key={l} value={l}>Class {l}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">Max Class</label>
              <select
                value={maxClass}
                onChange={(e) => setMaxClass(Number(e.target.value) as ClassLevel)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {CLASS_LEVELS.map((l) => (
                  <option key={l} value={l}>Class {l}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-slate-700">Question Prompt *</label>
            <textarea
              required
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Write the question in English or Devanagari Nepali..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input required placeholder="Option A *" value={optA} onChange={(e) => setOptA(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input required placeholder="Option B *" value={optB} onChange={(e) => setOptB(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input required placeholder="Option C *" value={optC} onChange={(e) => setOptC(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input required placeholder="Option D *" value={optD} onChange={(e) => setOptD(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700">Correct Answer</label>
              <select
                value={correctIndex}
                onChange={(e) => setCorrectIndex(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">Explanation</label>
              <input
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Brief rationale shown after exam submission"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#b91c1c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#991b1b]"
            >
              Save to Question_Bank Sheet
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by subject category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | SubjectDefinition['category'])}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
          >
            <option value="all">All Subjects</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>

          <select
            aria-label="Filter by section"
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value as 'all' | QuestionSection)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
          >
            <option value="all">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
            <option value="D">Section D</option>
          </select>

          <select
            aria-label="Filter by source"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as 'all' | 'sheet' | 'builtin')}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
          >
            <option value="all">All Sources</option>
            <option value="sheet">Google Sheet Only</option>
            <option value="builtin">Built-In Bank Only</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search question text or ID…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {/* List */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Database className="mx-auto h-7 w-7 text-slate-400" />
            <p className="mt-3 text-sm font-medium text-slate-900">No questions match your filters</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.slice(0, 80).map((q) => (
              <article key={q.id} className="px-5 py-4 hover:bg-slate-50/70">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-medium text-slate-700">{q.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="capitalize">{q.subjectCategory.replace('_', ' ')}</span>
                    <span aria-hidden="true">·</span>
                    <span>Section {q.section}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Class {q.minClass}–{q.maxClass}</span>
                  </div>
                  <span className={`font-medium ${q.source === 'sheet' ? 'text-[#047857]' : 'text-slate-500'}`}>
                    {q.source === 'sheet' ? 'Synced in Sheets' : 'Built-In'}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-900">{q.prompt}</p>
                <p className="mt-1 text-xs text-slate-600">
                  Answer: <strong className="text-slate-900">{q.options[q.correctIndex]}</strong>
                  {q.explanation ? ` — ${q.explanation}` : ''}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
