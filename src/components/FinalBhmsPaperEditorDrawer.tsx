import React, { useState } from 'react';
import { Check, Copy, Plus, Trash2, X } from 'lucide-react';
import {
  FINAL_BHMS_SUBJECTS,
  FINAL_BHMS_UNIVERSITY,
  type FinalBhmsExamPaper,
  type FinalBhmsSubjectId,
  type PaperQuestionItem,
} from '../data/finalBhmsPyq';

interface DraftQuestion {
  id: string;
  numberLabel: string;
  marks: string;
  prompt: string;
  definition: string;
  bodyBullets: string;
  clinicalNote: string;
}

interface FinalBhmsPaperEditorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubjectId: FinalBhmsSubjectId;
  editingPaper?: FinalBhmsExamPaper | null;
  onSavePaper: (paper: FinalBhmsExamPaper) => void;
  onDeleteCustomPaper?: (paperId: string) => void;
  isCustomPaper?: boolean;
}

function paperToDraftQuestions(paper?: FinalBhmsExamPaper | null): DraftQuestion[] {
  if (!paper || paper.questions.length === 0) {
    return [
      {
        id: 'q1',
        numberLabel: 'Question 1.',
        marks: '20',
        prompt: '',
        definition: '',
        bodyBullets: '',
        clinicalNote: '',
      },
    ];
  }
  return paper.questions.map((q, idx) => {
    const inline = q.inlineAnswer;
    const bullets = inline
      ? inline.sections
          .flatMap((s) => [
            `## ${s.heading}`,
            ...(s.paragraphs ?? []),
            ...(s.bullets ?? []).map((b) => `- ${b}`),
          ])
          .join('\n')
      : '';
    return {
      id: q.id || `q${idx + 1}`,
      numberLabel: q.numberLabel || `Question ${idx + 1}.`,
      marks: q.marks || '20',
      prompt: q.prompt,
      definition: inline?.definition ?? '',
      bodyBullets: bullets,
      clinicalNote: inline?.clinicalNote ?? '',
    };
  });
}

function parseAnswerText(raw: string) {
  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const sections: Array<{ heading: string; bullets: string[]; paragraphs: string[] }> = [];
  let current = { heading: 'Detailed Explanation', bullets: [] as string[], paragraphs: [] as string[] };

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (current.bullets.length > 0 || current.paragraphs.length > 0) {
        sections.push(current);
      }
      current = { heading: line.slice(3).trim() || 'Key Points', bullets: [], paragraphs: [] };
    } else if (line.startsWith('- ') || line.startsWith('• ')) {
      current.bullets.push(line.slice(2).trim());
    } else {
      current.paragraphs.push(line);
    }
  }
  if (current.bullets.length > 0 || current.paragraphs.length > 0) {
    sections.push(current);
  }
  if (sections.length === 0) {
    sections.push({
      heading: 'Model Answer',
      bullets: ['Add structured points, classifications, investigations, and homoeopathic therapeutics here.'],
      paragraphs: [],
    });
  }
  return sections;
}

export function FinalBhmsPaperEditorDrawer({
  isOpen,
  onClose,
  initialSubjectId,
  editingPaper,
  onSavePaper,
  onDeleteCustomPaper,
  isCustomPaper,
}: FinalBhmsPaperEditorDrawerProps) {
  const [subjectId, setSubjectId] = useState<FinalBhmsSubjectId>(
    editingPaper?.subjectId ?? initialSubjectId
  );
  const [paperLabel, setPaperLabel] = useState(editingPaper?.paperLabel ?? 'Paper 1');
  const [year, setYear] = useState<number>(editingPaper?.year ?? 2024);
  const [setLabel, setSetLabel] = useState(editingPaper?.setLabel ?? '');
  const [university, setUniversity] = useState(editingPaper?.university ?? FINAL_BHMS_UNIVERSITY);
  const [maxMarks, setMaxMarks] = useState<number>(editingPaper?.maxMarks ?? 100);
  const [questions, setQuestions] = useState<DraftQuestion[]>(() =>
    paperToDraftQuestions(editingPaper)
  );
  const [copiedExport, setCopiedExport] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const subjectMeta = FINAL_BHMS_SUBJECTS.find((s) => s.id === subjectId) ?? FINAL_BHMS_SUBJECTS[0];

  const buildPaperObject = (): FinalBhmsExamPaper => {
    const cleanId =
      editingPaper?.id ??
      `custom_${subjectId}_${paperLabel.toLowerCase().replace(/\s+/g, '')}_${year}_${Date.now()}`;
    const mappedQuestions: PaperQuestionItem[] = questions.map((dq, idx) => ({
      id: dq.id || `q${idx + 1}`,
      numberLabel: dq.numberLabel.trim() || `Question ${idx + 1}.`,
      marks: dq.marks.trim() || '20',
      prompt: dq.prompt.trim(),
      inlineAnswer: {
        title: dq.prompt.trim().slice(0, 120) || `Model Answer — ${dq.numberLabel}`,
        definition: dq.definition.trim() || undefined,
        sections: parseAnswerText(dq.bodyBullets),
        clinicalNote: dq.clinicalNote.trim() || undefined,
      },
    }));

    return {
      id: cleanId,
      subjectId,
      subjectName: subjectMeta.shortName,
      paperLabel: paperLabel.trim() || 'Paper 1',
      year: Number(year) || new Date().getFullYear(),
      setLabel: setLabel.trim() || undefined,
      university: university.trim() || FINAL_BHMS_UNIVERSITY,
      maxMarks: Number(maxMarks) || 100,
      questions: mappedQuestions,
    };
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (questions.some((q) => !q.prompt.trim())) {
      setErrorMsg('Please enter the question text for every numbered question before saving.');
      return;
    }
    setErrorMsg(null);
    onSavePaper(buildPaperObject());
    onClose();
  };

  const handleCopyJson = async () => {
    try {
      const payload = JSON.stringify(buildPaperObject(), null, 2);
      await navigator.clipboard.writeText(payload);
      setCopiedExport(true);
      setTimeout(() => setCopiedExport(false), 2200);
    } catch {
      setErrorMsg('Clipboard access unavailable in this browser context.');
    }
  };

  const addQuestion = () => {
    const nextNum = questions.length + 1;
    setQuestions((prev) => [
      ...prev,
      {
        id: `q${nextNum}`,
        numberLabel: `Question ${nextNum}.`,
        marks: '20',
        prompt: '',
        definition: '',
        bodyBullets: '',
        clinicalNote: '',
      },
    ]);
  };

  const updateQuestion = (index: number, patch: Partial<DraftQuestion>) => {
    setQuestions((prev) => prev.map((q, i) => (i === index ? { ...q, ...patch } : q)));
  };

  const removeQuestion = (index: number) => {
    if (questions.length <= 1) return;
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1320]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Add or update Final BHMS PYQ Paper"
    >
      <div className="w-full max-w-2xl h-full bg-white dark:bg-[#0F1A2C] border-l border-[#E2E8F0] dark:border-[#243752] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#243752] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B88E3E]">
              Content Update Utility
            </p>
            <h2 className="text-lg font-bold text-[#0F2744] dark:text-[#F1F5FB] mt-0.5">
              {editingPaper ? 'Edit Question Paper & Model Answers' : 'Add New Final BHMS PYQ Paper'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#16253D] transition-colors cursor-pointer"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2]">Subject</span>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value as FinalBhmsSubjectId)}
                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0B1320] px-3 py-2 text-sm text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
              >
                {FINAL_BHMS_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2]">Paper Number</span>
              <input
                type="text"
                value={paperLabel}
                onChange={(e) => setPaperLabel(e.target.value)}
                placeholder="Paper 1"
                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0B1320] px-3 py-2 text-sm text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2]">Examination Year</span>
              <input
                type="number"
                min={2000}
                max={2035}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0B1320] px-3 py-2 text-sm text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2]">
                Set Label (Optional)
              </span>
              <input
                type="text"
                value={setLabel}
                onChange={(e) => setSetLabel(e.target.value)}
                placeholder="e.g., Main / Supplementary"
                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0B1320] px-3 py-2 text-sm text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2]">University</span>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0B1320] px-3 py-2 text-sm text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
              />
            </label>
          </div>

          <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#243752]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-[#0F2744] dark:text-[#F1F5FB]">
                  Numbered Questions & Model Answers ({questions.length})
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Use <code className="font-mono">## Heading</code> for answer subheadings and{' '}
                  <code className="font-mono">- Point</code> for bullets.
                </p>
              </div>
              <button
                type="button"
                onClick={addQuestion}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B88E3E] text-[#0F2744] dark:text-[#E7C983] text-xs font-semibold hover:bg-[#FAF6EC] dark:hover:bg-[#1B2A42] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Question
              </button>
            </div>

            <div className="space-y-4">
              {questions.map((dq, idx) => (
                <div
                  key={dq.id + idx}
                  className="p-4 rounded-xl border border-[#E2E8F0] dark:border-[#243752] bg-[#F8FAFC] dark:bg-[#0B1320] space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={dq.numberLabel}
                      onChange={(e) => updateQuestion(idx, { numberLabel: e.target.value })}
                      className="w-32 rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] px-2.5 py-1.5 text-xs font-bold text-[#0F2744] dark:text-[#F1F5FB]"
                      placeholder="Question 1."
                    />
                    <input
                      type="text"
                      value={dq.marks}
                      onChange={(e) => updateQuestion(idx, { marks: e.target.value })}
                      className="w-24 rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] px-2.5 py-1.5 text-xs font-mono text-[#0F2744] dark:text-[#F1F5FB]"
                      placeholder="20"
                    />
                    <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Marks</span>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(idx)}
                        className="ml-auto p-1.5 rounded-md text-[#94A3B8] hover:text-red-600 transition-colors cursor-pointer"
                        aria-label="Remove question"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    value={dq.prompt}
                    onChange={(e) => updateQuestion(idx, { prompt: e.target.value })}
                    placeholder="Enter the exact examination question..."
                    className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] px-3 py-2 text-sm text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
                  />

                  <input
                    type="text"
                    value={dq.definition}
                    onChange={(e) => updateQuestion(idx, { definition: e.target.value })}
                    placeholder="Definition / Core Introduction (optional)"
                    className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] px-3 py-2 text-xs text-[#0F2744] dark:text-[#F1F5FB]"
                  />

                  <textarea
                    rows={4}
                    value={dq.bodyBullets}
                    onChange={(e) => updateQuestion(idx, { bodyBullets: e.target.value })}
                    placeholder={'## Clinical Features\n- Key examination point 1\n- Key examination point 2\n## Homoeopathic Management\n- Remedy 1: Keynote indication'}
                    className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] px-3 py-2 text-xs font-mono text-[#0F2744] dark:text-[#F1F5FB] focus:outline-none focus:border-[#B88E3E]"
                  />

                  <input
                    type="text"
                    value={dq.clinicalNote}
                    onChange={(e) => updateQuestion(idx, { clinicalNote: e.target.value })}
                    placeholder="Exam Pearl / Clinical Note (optional)"
                    className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] px-3 py-2 text-xs text-[#0F2744] dark:text-[#F1F5FB]"
                  />
                </div>
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
          )}
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E2E8F0] dark:border-[#243752] flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC] dark:bg-[#0B1320]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2] hover:bg-white dark:hover:bg-[#16253D] transition-colors cursor-pointer"
            >
              {copiedExport ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedExport ? 'Copied JSON' : 'Copy JSON for Archive'}
            </button>

            {isCustomPaper && editingPaper && onDeleteCustomPaper && (
              <button
                type="button"
                onClick={() => {
                  onDeleteCustomPaper(editingPaper.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 dark:border-red-900/50 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Paper
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]/50 dark:hover:bg-[#16253D] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-[#0F2744] hover:bg-[#16365E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Save to Archive
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
