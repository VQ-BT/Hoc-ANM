import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Lightbulb,
  ListChecks,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_MODULES, LAB_DEFINITIONS } from '../data/curriculum';
import {
  LabId,
  LessonItem,
  ModuleItem,
  ResearchMessage,
  UserProgressState,
} from '../types/curriculum';
import { computeModuleCompletion } from '../utils/progressLogic';
import { LessonInlineQuiz } from './LessonInlineQuiz';
import { ResearchDrawer } from './ResearchDrawer';
import { SelectionAskBar } from './SelectionAskBar';

interface CurriculumViewProps {
  selectedModuleId: string;
  selectedLessonId: string;
  onSelectLesson: (moduleId: string, lessonId: string) => void;
  onOpenLab: (labId: LabId) => void;
  progress: UserProgressState;
  onToggleLessonComplete: (lessonId: string) => void;
  onToggleExerciseComplete: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onSaveNote: (lessonId: string, content: string) => void;
  onSaveAiChat: (lessonId: string, messages: ResearchMessage[]) => void;
  onClearAiChat: (lessonId: string) => void;
  onSaveNotebookLmUrl: (url: string) => boolean;
}

export function CurriculumView({
  selectedModuleId,
  selectedLessonId,
  onSelectLesson,
  onOpenLab,
  progress,
  onToggleLessonComplete,
  onToggleExerciseComplete,
  onToggleBookmark,
  onSaveNote,
  onSaveAiChat,
  onClearAiChat,
  onSaveNotebookLmUrl,
}: CurriculumViewProps) {
  const [partFilter, setPartFilter] = useState<'all' | 1 | 2>('all');
  const [showSolution, setShowSolution] = useState(false);
  const [copiedCodeKey, setCopiedCodeKey] = useState<string | null>(null);
  const [mobileShowReader, setMobileShowReader] = useState(true);
  const [researchOpen, setResearchOpen] = useState(false);
  const [pendingQuote, setPendingQuote] = useState<string | null>(null);
  const [notebookHighlightIntent, setNotebookHighlightIntent] = useState(false);
  const readerContentRef = useRef<HTMLDivElement | null>(null);

  const activeModule: ModuleItem =
    ALL_MODULES.find((m) => m.id === selectedModuleId) || ALL_MODULES[0];
  const activeLesson: LessonItem =
    activeModule.lessons.find((l) => l.id === selectedLessonId) || activeModule.lessons[0];

  const [noteDraft, setNoteDraft] = useState(progress.lessonNotes[activeLesson.id] || '');
  const activeAiMessages = progress.aiResearchChats?.[activeLesson.id] || [];

  const handleClearInitialQuote = useCallback(() => setPendingQuote(null), []);
  const handleConsumeNotebookIntent = useCallback(() => setNotebookHighlightIntent(false), []);

  useEffect(() => {
    setShowSolution(false);
    setCopiedCodeKey(null);
    setNoteDraft(progress.lessonNotes[activeLesson.id] || '');
  }, [activeLesson.id]);

  // Flat list of all lessons for Prev/Next navigation
  const allLessonsFlat = ALL_MODULES.flatMap((m) =>
    m.lessons.map((l) => ({ moduleId: m.id, lesson: l })),
  );
  const flatIndex = allLessonsFlat.findIndex((item) => item.lesson.id === activeLesson.id);
  const prevEntry = flatIndex > 0 ? allLessonsFlat[flatIndex - 1] : null;
  const nextEntry = flatIndex < allLessonsFlat.length - 1 ? allLessonsFlat[flatIndex + 1] : null;

  const isLessonDone = progress.completedLessons.includes(activeLesson.id);
  const isExerciseDone = progress.completedExercises.includes(activeLesson.id);
  const isBookmarked = progress.bookmarkedLessons.includes(activeLesson.id);
  const recommendedLab = activeLesson.recommendedLabId
    ? LAB_DEFINITIONS.find((lab) => lab.id === activeLesson.recommendedLabId)
    : undefined;

  const filteredModules = ALL_MODULES.filter((m) =>
    partFilter === 'all' ? true : m.part === partFilter,
  );

  const handleCopyCode = async (code: string, key: string) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.top = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedCodeKey(key);
      window.setTimeout(() => {
        setCopiedCodeKey((prev) => (prev === key ? null : prev));
      }, 1800);
    }
  };

  return (
    <div className="space-y-4">
      {/* Mobile switcher between curriculum list and lesson reader */}
      <div className="flex gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileShowReader(false)}
          className={`min-h-[44px] flex-1 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
            !mobileShowReader
              ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          Danh sách bài học
        </button>
        <button
          type="button"
          onClick={() => setMobileShowReader(true)}
          className={`min-h-[44px] flex-1 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
            mobileShowReader
              ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          Nội dung bài
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)] items-start">
        {/* Module & Lesson Sidebar List */}
        <aside
          className={`${
            mobileShowReader ? 'hidden lg:block' : 'block'
          } min-w-0 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto`}
        >
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                { value: 'all', label: 'Tất cả' },
                { value: 1, label: 'Phần 1' },
                { value: 2, label: 'Phần 2' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setPartFilter(opt.value)}
                className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  partFilter === opt.value
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-4">
            {filteredModules.map((mod) => {
              const modStat = computeModuleCompletion(mod, progress.completedLessons);
              return (
                <div key={mod.id} className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Môn {mod.number}: {mod.shortTitle}
                    </p>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                      {modStat.completed}/{modStat.total}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {mod.lessons.map((lesson) => {
                      const active = lesson.id === activeLesson.id;
                      const done = progress.completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => {
                            onSelectLesson(mod.id, lesson.id);
                            setMobileShowReader(true);
                          }}
                          className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold dark:bg-blue-950/60 dark:text-blue-300'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              done
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : active
                                  ? 'text-[#1D4ED8] dark:text-blue-400 opacity-50'
                                  : 'text-slate-300 dark:text-slate-600'
                            }`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="leading-snug">{lesson.lessonCode}: {lesson.title}</p>
                            <p className="mt-0.5 text-[11px] font-normal text-slate-500 dark:text-slate-400 tabular-nums">
                              {lesson.periods} tiết · {lesson.pdfPages}
                              {lesson.inlineQuiz && lesson.inlineQuiz.length > 0
                                ? ` · ${lesson.inlineQuiz.length} câu`
                                : ''}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Lesson Content Reader */}
        <article
          className={`${
            mobileShowReader ? 'block' : 'hidden lg:block'
          } min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900`}
        >
          {/* Header & Actions */}
          <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                Chương {activeModule.number} · {activeLesson.lessonCode} · {activeLesson.periods}{' '}
                tiết · {activeLesson.schedule} · {activeLesson.pdfPages}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setNotebookHighlightIntent(false);
                    setResearchOpen(true);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-sky-300" aria-hidden="true" />
                  <span>Nghiên cứu sâu (AI)</span>
                  {activeAiMessages.length > 0 && (
                    <span className="font-mono text-[10.5px] text-[#1D4ED8] tabular-nums dark:text-sky-300">
                      ({Math.ceil(activeAiMessages.length / 2)})
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeLesson.id)}
                  aria-label={isBookmarked ? 'Bỏ lưu bài học' : 'Lưu bài học'}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isBookmarked
                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleLessonComplete(activeLesson.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isLessonDone
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isLessonDone ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}</span>
                </button>
              </div>
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white">
              {activeLesson.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeLesson.summary}
            </p>
            {activeLesson.sources && (
              <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-600 dark:text-slate-300">
                    Tài liệu tham khảo:
                  </strong>{' '}
                  {activeLesson.sources}
                </span>
              </p>
            )}

            {/* Objectives */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                Mục tiêu bài học
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {activeLesson.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-blue-400" />
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Theory Sections (selectable for quick AI / NotebookLM questions) */}
          <div ref={readerContentRef} className="mt-6 space-y-8">
            {/* Everyday Analogies (from enriched .md lessons) */}
            {activeLesson.analogies && activeLesson.analogies.length > 0 && (
              <section className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5 dark:border-sky-900/60 dark:bg-sky-950/30">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-900 dark:text-sky-300">
                  <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Giải thích đời thường (Dễ hiểu cho người mới)</span>
                </div>
                <div className="mt-3 space-y-3">
                  {activeLesson.analogies.map((item, aIdx) => (
                    <div key={aIdx} className="space-y-1">
                      <p className="text-sm font-bold text-sky-950 dark:text-sky-200">
                        {item.title}
                      </p>
                      <p className="text-sm leading-relaxed text-sky-950/90 dark:text-sky-100/90">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeLesson.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {section.heading}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {section.body}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-1.5 pl-1 text-sm text-slate-700 dark:text-slate-300">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[#0F2942] text-white">
                        <tr>
                          {section.table.headers.map((header, hIdx) => (
                            <th key={hIdx} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-4 py-2.5 text-slate-700 dark:text-slate-300 leading-relaxed first:min-w-[130px] sm:first:min-w-[160px]"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.code && (
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-2">
                      <span className="text-xs font-medium text-slate-300 truncate">
                        {section.code.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyCode(section.code!.code, `sec-${idx}`)}
                        className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-slate-700 px-2.5 text-[11px] font-medium text-slate-200 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedCodeKey === `sec-${idx}` ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                      <code>{section.code.code}</code>
                    </pre>
                  </div>
                )}

                {section.diagram && (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-700">
                    <pre className="overflow-x-auto p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-sky-100 whitespace-pre">
                      {section.diagram}
                    </pre>
                  </div>
                )}
              </section>
            ))}

            {/* IT Analogy */}
            {activeLesson.itAnalogy && (
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-900 dark:text-sky-300">
                  <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Góc nhìn dân IT (Ví dụ đời thường)</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-sky-950 dark:text-sky-100/90">
                  {activeLesson.itAnalogy}
                </p>
              </div>
            )}

            {/* Red vs Blue */}
            {activeLesson.redVsBlue && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Thực chiến Tấn công & Phòng thủ (Red vs Blue)</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-amber-950 dark:text-amber-100/90">
                  {activeLesson.redVsBlue}
                </p>
              </div>
            )}

            {/* Expert Practical Insights */}
            {activeLesson.expertInsights && activeLesson.expertInsights.length > 0 && (
              <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 dark:border-amber-900/60 dark:bg-amber-950/25">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-900 dark:text-amber-300">
                  <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kinh nghiệm Thực tiễn của Chuyên gia</span>
                </div>
                <div className="mt-3 space-y-3">
                  {activeLesson.expertInsights.map((insight, iIdx) => (
                    <div
                      key={iIdx}
                      className="rounded-lg border border-amber-200/80 bg-white/80 p-3.5 dark:border-amber-900/40 dark:bg-slate-900/70"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-amber-100">
                        {iIdx + 1}. {insight.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {insight.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Core Knowledge Summary Table & ASCII Diagram */}
            {(activeLesson.summaryTable || activeLesson.summaryDiagram) && (
              <section className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-800 dark:text-slate-200">
                  <ListChecks className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
                  <span>Tóm tắt Kiến thức Cốt lõi</span>
                </div>

                {activeLesson.summaryTable && (
                  <div className="space-y-2">
                    {activeLesson.summaryTableTitle && (
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {activeLesson.summaryTableTitle}
                      </p>
                    )}
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#0F2942] text-white">
                          <tr>
                            {activeLesson.summaryTable.headers.map((header, hIdx) => (
                              <th key={hIdx} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {activeLesson.summaryTable.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/40"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="px-4 py-2.5 text-slate-700 dark:text-slate-300 leading-relaxed first:min-w-[130px] sm:first:min-w-[160px]"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeLesson.summaryDiagram && (
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeLesson.summaryDiagram.title}
                    </p>
                    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                      <pre className="overflow-x-auto p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-sky-100 whitespace-pre">
                        {activeLesson.summaryDiagram.content}
                      </pre>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Recommended Interactive Lab */}
            {recommendedLab && (
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/40">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                    Bài Lab thực hành tương ứng
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                    {recommendedLab.shortTitle} · {recommendedLab.durationMinutes} phút
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {recommendedLab.objective}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLab(recommendedLab.id)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173A5B] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>Mở phòng Lab</span>
                </button>
              </div>
            )}

            {/* Inline 5-Question MCQ Quiz */}
            {activeLesson.inlineQuiz && activeLesson.inlineQuiz.length > 0 && (
              <LessonInlineQuiz
                lessonId={activeLesson.id}
                questions={activeLesson.inlineQuiz}
              />
            )}

            {/* Step-by-step Hands-On Lab Guide */}
            {activeLesson.labGuide && (
              <section className="space-y-4 rounded-xl border border-teal-200 bg-teal-50/50 p-4 sm:p-5 dark:border-teal-900/60 dark:bg-teal-950/20">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-900 dark:text-teal-300">
                  <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Hướng dẫn Thực hành / Lab: {activeLesson.labGuide.title}</span>
                </div>

                <div className="space-y-4">
                  {activeLesson.labGuide.steps.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-xl border border-teal-200/80 bg-white p-4 dark:border-teal-900/50 dark:bg-slate-900"
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {step.description}
                      </p>
                      {step.code && (
                        <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                          <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-2">
                            <span className="text-xs font-medium text-slate-300 truncate">
                              {step.code.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleCopyCode(step.code!.code, `lab-${sIdx}`)}
                              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-slate-700 px-2.5 text-[11px] font-medium text-slate-200 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {copiedCodeKey === `lab-${sIdx}` ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                                  <span>Đã chép</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Sao chép</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                            <code>{step.code.code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {activeLesson.labGuide.expectedOutput.length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-900 dark:text-emerald-300">
                      Kết quả mong đợi
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-emerald-950 dark:text-emerald-100/90">
                      {activeLesson.labGuide.expectedOutput.map((out, oIdx) => (
                        <li key={oIdx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                          <span className="leading-relaxed">{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeLesson.labGuide.commonMistakes.length > 0 && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/25">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-rose-900 dark:text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Lỗi người mới hay gặp & Cách xử lý</span>
                    </div>
                    <div className="mt-2 space-y-2 text-sm">
                      {activeLesson.labGuide.commonMistakes.map((cm, cIdx) => (
                        <div key={cIdx} className="leading-relaxed text-slate-800 dark:text-slate-200">
                          <p>
                            <strong className="text-rose-900 dark:text-rose-300">Lỗi:</strong>{' '}
                            {cm.mistake}
                          </p>
                          <p className="mt-0.5">
                            <strong className="text-emerald-800 dark:text-emerald-300">
                              Cách khắc phục:
                            </strong>{' '}
                            {cm.fix}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* End-of-lesson Exercise & Appendix A Suggested Solution */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/25">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-900 dark:text-emerald-300">
                  Bài tập tự kiểm tra cuối tiết
                </p>
                <button
                  type="button"
                  onClick={() => onToggleExerciseComplete(activeLesson.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isExerciseDone
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isExerciseDone ? 'Đã làm bài tập (+25 XP)' : 'Đánh dấu đã làm'}</span>
                </button>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">
                {activeLesson.exercise}
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setShowSolution((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100/70 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300 cursor-pointer"
                >
                  {showSolution ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{showSolution ? 'Ẩn đáp án gợi ý (Phụ lục A)' : 'Xem đáp án gợi ý (Phụ lục A)'}</span>
                </button>

                {showSolution && (
                  <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3.5 text-sm leading-relaxed text-slate-800 dark:border-emerald-800/80 dark:bg-slate-900 dark:text-slate-200">
                    {activeLesson.solution}
                  </div>
                )}
              </div>
            </div>

            {/* Personal Markdown Note */}
            <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Ghi chú cá nhân (tự động lưu & đồng bộ)</span>
              </div>
              <textarea
                value={noteDraft}
                onChange={(e) => {
                  const val = e.target.value;
                  setNoteDraft(val);
                  onSaveNote(activeLesson.id, val);
                }}
                rows={4}
                placeholder="Tự tóm tắt 3 ý chính của bài học, câu lệnh cần nhớ hoặc câu hỏi muốn tra cứu thêm..."
                className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              />
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {noteDraft.length}/5000 ký tự
              </p>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
            {prevEntry ? (
              <button
                type="button"
                onClick={() => onSelectLesson(prevEntry.moduleId, prevEntry.lesson.id)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{prevEntry.lesson.lessonCode}</span>
              </button>
            ) : (
              <span />
            )}

            {nextEntry && (
              <button
                type="button"
                onClick={() => onSelectLesson(nextEntry.moduleId, nextEntry.lesson.id)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
              >
                <span>Tiếp theo: {nextEntry.lesson.lessonCode}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </article>
      </div>

      {/* Floating text selection toolbar for quick AI & NotebookLM lookup */}
      <SelectionAskBar
        containerRef={readerContentRef}
        disabled={researchOpen}
        onAskAi={(quote) => {
          setPendingQuote(quote);
          setNotebookHighlightIntent(false);
          setResearchOpen(true);
        }}
        onAskNotebookLm={(quote) => {
          setPendingQuote(quote);
          setNotebookHighlightIntent(true);
          setResearchOpen(true);
        }}
      />

      {/* Deep Research Slide-over Drawer */}
      <ResearchDrawer
        isOpen={researchOpen}
        onClose={() => setResearchOpen(false)}
        moduleItem={activeModule}
        lesson={activeLesson}
        initialQuote={pendingQuote}
        onClearInitialQuote={handleClearInitialQuote}
        notebookHighlightIntent={notebookHighlightIntent}
        onConsumeNotebookIntent={handleConsumeNotebookIntent}
        messages={activeAiMessages}
        onSaveMessages={onSaveAiChat}
        onClearMessages={onClearAiChat}
        notebookLmUrl={progress.notebookLmUrl || ''}
        onSaveNotebookLmUrl={onSaveNotebookLmUrl}
        existingNote={noteDraft}
        onPinToNote={(lessonId, nextNote) => {
          if (lessonId === activeLesson.id) {
            setNoteDraft(nextNote);
          }
          onSaveNote(lessonId, nextNote);
        }}
      />
    </div>
  );
}
