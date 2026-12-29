import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HelpCircle,
  History,
  Puzzle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { QUIZ_QUESTIONS, SECURITY_PUZZLES } from '../data/assessments';
import { ALL_MODULES } from '../data/curriculum';
import { QuizQuestion, UserProgressState } from '../types/curriculum';
import { evaluateQuizAttempt, getBestScoreByModule } from '../utils/progressLogic';
import { OfficialExamsSection } from './OfficialExamsSection';

interface QuizzesViewProps {
  initialTab: 'quiz' | 'exams' | 'puzzles' | 'history';
  progress: UserProgressState;
  onRecordQuizAttempt: (
    moduleId: string,
    quizTitle: string,
    score: number,
    total: number,
  ) => void;
  onRecordOfficialExam: (
    moduleId: string,
    quizTitle: string,
    totalPoints: number,
    maxPoints: number,
    passed: boolean,
  ) => void;
  onToggleExamRubricCheck: (itemId: string) => void;
  onMarkPuzzleSolved: (puzzleId: string, xpReward: number) => void;
}

export function QuizzesView({
  initialTab,
  progress,
  onRecordQuizAttempt,
  onRecordOfficialExam,
  onToggleExamRubricCheck,
  onMarkPuzzleSolved,
}: QuizzesViewProps) {
  const [subTab, setSubTab] = useState<'quiz' | 'exams' | 'puzzles' | 'history'>(initialTab);
  const [selectedModule, setSelectedModule] = useState<string>('m1');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'Cơ bản' | 'Thực chiến' | 'Nâng cao'>('all');
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // Puzzle state
  const [puzzleInputs, setPuzzleInputs] = useState<Record<string, string>>({});
  const [puzzleFeedback, setPuzzleFeedback] = useState<Record<string, { ok: boolean; text: string }>>({});
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});

  const activeQuestions: QuizQuestion[] = useMemo(() => {
    const base =
      selectedModule === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.moduleId === selectedModule);
    const filtered =
      difficultyFilter === 'all' ? base : base.filter((q) => q.difficulty === difficultyFilter);
    return selectedModule === 'all' ? filtered.slice(0, 16) : filtered;
  }, [selectedModule, difficultyFilter]);

  const quizTitle =
    selectedModule === 'all'
      ? 'Đề tổng hợp 8 môn'
      : `Kiểm tra Môn ${ALL_MODULES.find((m) => m.id === selectedModule)?.number || ''}: ${
          ALL_MODULES.find((m) => m.id === selectedModule)?.shortTitle || ''
        }`;

  const bestScores = useMemo(
    () => getBestScoreByModule(progress.quizAttempts),
    [progress.quizAttempts],
  );

  const handleStartQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setQuizStarted(true);
  };

  const handleSubmitQuiz = () => {
    const correctCount = activeQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0,
    );
    setSubmitted(true);
    onRecordQuizAttempt(selectedModule, quizTitle, correctCount, activeQuestions.length);
  };

  const gradedResult = useMemo(() => {
    const correct = activeQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0,
    );
    return evaluateQuizAttempt(correct, activeQuestions.length, 70);
  }, [activeQuestions, answers]);

  const handleCheckPuzzle = (puzzleId: string) => {
    const puzzle = SECURITY_PUZZLES.find((p) => p.id === puzzleId);
    if (!puzzle) return;
    const raw = (puzzleInputs[puzzleId] || '').trim().toLowerCase().replace(/\s+/g, ' ');
    const matched = puzzle.acceptedAnswers.some(
      (ans) => ans.trim().toLowerCase().replace(/\s+/g, ' ') === raw,
    );
    if (matched) {
      setPuzzleFeedback((prev) => ({
        ...prev,
        [puzzleId]: { ok: true, text: `Chính xác! ${puzzle.explanation}` },
      }));
      onMarkPuzzleSolved(puzzle.id, puzzle.xpReward);
    } else {
      setPuzzleFeedback((prev) => ({
        ...prev,
        [puzzleId]: {
          ok: false,
          text: 'Chưa chính xác. Hãy kiểm tra định dạng đáp án hoặc mở gợi ý.',
        },
      }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'quiz', label: 'Trắc nghiệm 8 môn', icon: Trophy },
            { id: 'exams', label: 'Đề thi 8 môn (10đ)', icon: ClipboardCheck },
            { id: 'puzzles', label: `Câu đố bảo mật (${progress.solvedPuzzles.length}/${SECURITY_PUZZLES.length})`, icon: Puzzle },
            { id: 'history', label: 'Lịch sử & Điểm yếu', icon: History },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 2: Official 10-point Exams */}
      {subTab === 'exams' && (
        <OfficialExamsSection
          progress={progress}
          onToggleRubricCheck={onToggleExamRubricCheck}
          onRecordOfficialExam={onRecordOfficialExam}
        />
      )}

      {/* Tab 1: Quiz Runner */}
      {subTab === 'quiz' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="grid flex-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quiz-module-select"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Chọn chủ đề kiểm tra
                  </label>
                  <select
                    id="quiz-module-select"
                    value={selectedModule}
                    onChange={(e) => {
                      setSelectedModule(e.target.value);
                      setQuizStarted(false);
                      setSubmitted(false);
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="all">Tổng hợp cả 8 môn (tối đa 16 câu)</option>
                    {ALL_MODULES.map((mod) => (
                      <option key={mod.id} value={mod.id}>
                        Môn {mod.number}: {mod.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quiz-diff-select"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Mức độ câu hỏi
                  </label>
                  <select
                    id="quiz-diff-select"
                    value={difficultyFilter}
                    onChange={(e) => {
                      setDifficultyFilter(e.target.value as typeof difficultyFilter);
                      setQuizStarted(false);
                      setSubmitted(false);
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="all">Tất cả mức độ</option>
                    <option value="Cơ bản">Cơ bản</option>
                    <option value="Thực chiến">Thực chiến</option>
                    <option value="Nâng cao">Nâng cao</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartQuiz}
                disabled={activeQuestions.length === 0}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {quizStarted ? (
                  <>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Làm lại đề</span>
                  </>
                ) : (
                  <span>Bắt đầu ({activeQuestions.length} câu)</span>
                )}
              </button>
            </div>

            {!quizStarted && (
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
                Ngưỡng đạt theo giáo trình: <strong>70%</strong>. Sau khi nộp bài, hệ thống tự động
                chấm điểm, hiển thị lời giải chi tiết từng câu và lưu lịch sử vào tiến trình cá nhân.
              </div>
            )}
          </div>

          {quizStarted && activeQuestions.length > 0 && (
            <div className="space-y-4">
              {submitted && (
                <div
                  role="status"
                  className={`rounded-2xl border p-5 ${
                    gradedResult.passed
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {gradedResult.passed ? (
                        <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                      )}
                      <div>
                        <p className="font-display text-lg font-bold tabular-nums">
                          Kết quả: {gradedResult.score}/{gradedResult.total} câu ({gradedResult.percentage}%)
                        </p>
                        <p className="text-xs opacity-90">
                          {gradedResult.passed
                            ? 'Đạt yêu cầu (>= 70%)! Đã cộng thưởng XP và lưu kết quả.'
                            : 'Chưa đạt ngưỡng 70%. Hãy đọc kỹ giải thích bên dưới và thử lại.'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartQuiz}
                      className="min-h-[40px] rounded-lg border border-current/25 bg-white/80 px-3.5 text-xs font-semibold hover:bg-white dark:bg-slate-900 cursor-pointer"
                    >
                      Làm lại
                    </button>
                  </div>
                </div>
              )}

              {activeQuestions.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isCorrect = submitted && chosen === q.correctIndex;
                const isWrong = submitted && chosen !== undefined && chosen !== q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Câu {qIdx + 1}/{activeQuestions.length} · {q.difficulty}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold leading-relaxed text-slate-900 dark:text-white">
                      {q.question}
                    </h3>

                    {q.codeSnippet && (
                      <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
                        <code>{q.codeSnippet}</code>
                      </pre>
                    )}

                    <div className="mt-4 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const revealCorrect = submitted && optIdx === q.correctIndex;
                        const revealWrong = submitted && selected && optIdx !== q.correctIndex;

                        let styleClass =
                          'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800';
                        if (revealCorrect) {
                          styleClass =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
                        } else if (revealWrong) {
                          styleClass =
                            'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
                        } else if (selected) {
                          styleClass =
                            'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-medium dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={submitted}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                          >
                            <span>
                              <strong className="mr-2 font-mono">
                                {String.fromCharCode(65 + optIdx)}.
                              </strong>
                              {opt}
                            </span>
                            {revealCorrect && (
                              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            )}
                            {revealWrong && (
                              <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-600 dark:text-rose-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div
                        className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : isWrong
                              ? 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300'
                        }`}
                      >
                        <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              {!submitted && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    Đã trả lời {Object.keys(answers).length}/{activeQuestions.length} câu
                  </p>
                  <button
                    type="button"
                    disabled={Object.keys(answers).length === 0}
                    onClick={handleSubmitQuiz}
                    className="min-h-[44px] rounded-xl bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                  >
                    Nộp bài & Chấm điểm
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Security Puzzles */}
      {subTab === 'puzzles' && (
        <div className="grid gap-4 md:grid-cols-2">
          {SECURITY_PUZZLES.map((puzzle) => {
            const solved = progress.solvedPuzzles.includes(puzzle.id);
            const fb = puzzleFeedback[puzzle.id];
            const showHint = shownHints[puzzle.id];

            return (
              <div
                key={puzzle.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Môn {puzzle.moduleId.replace('m', '')} · +{puzzle.xpReward} XP
                    </span>
                    {solved && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Đã giải
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {puzzle.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {puzzle.prompt}
                  </p>
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-900 break-all dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                    {puzzle.artifact}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={puzzleInputs[puzzle.id] ?? (solved ? puzzle.answer : '')}
                      onChange={(e) =>
                        setPuzzleInputs((prev) => ({ ...prev, [puzzle.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCheckPuzzle(puzzle.id);
                      }}
                      placeholder="Nhập đáp án..."
                      aria-label={`Đáp án cho ${puzzle.title}`}
                      className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => handleCheckPuzzle(puzzle.id)}
                      className="min-h-[44px] rounded-xl bg-[#0F2942] px-4 text-xs font-semibold text-white hover:bg-[#173A5B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Kiểm tra
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setShownHints((prev) => ({ ...prev, [puzzle.id]: !prev[puzzle.id] }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
                  </button>

                  {showHint && (
                    <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Gợi ý: {puzzle.hint}
                    </p>
                  )}

                  {fb && (
                    <p
                      className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                        fb.ok
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                      }`}
                    >
                      {fb.text}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: History & Weak Spots */}
      {subTab === 'history' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Điểm cao nhất theo từng môn
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ALL_MODULES.map((mod) => {
                const best = bestScores[mod.id];
                const passed = best !== undefined && best >= 70;
                return (
                  <div
                    key={mod.id}
                    className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Môn {mod.number} · {mod.shortTitle}
                    </p>
                    <p
                      className={`mt-1.5 font-mono text-xl font-bold tabular-nums ${
                        best === undefined
                          ? 'text-slate-400'
                          : passed
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {best !== undefined ? `${best}%` : '—'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Lịch sử làm bài gần đây
            </h3>
            {progress.quizAttempts.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Chưa có lượt làm bài nào. Hãy chọn một môn ở tab Trắc nghiệm 8 môn để bắt đầu.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Bài kiểm tra</th>
                      <th className="px-4 py-2.5 font-semibold">Điểm</th>
                      <th className="px-4 py-2.5 font-semibold">Kết quả</th>
                      <th className="px-4 py-2.5 font-semibold">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {progress.quizAttempts.map((att) => (
                      <tr key={att.id}>
                        <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                          {att.quizTitle}
                        </td>
                        <td className="px-4 py-2.5 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {att.score}/{att.total} ({att.percentage}%)
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`font-semibold ${
                              att.passed
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {att.passed ? 'Đạt' : 'Cần ôn lại'}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
                          {new Date(att.createdAtMs).toLocaleDateString('vi-VN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
