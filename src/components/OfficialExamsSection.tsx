import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MODULE_EXAMS, PDF_EXAM_BANK_URL } from '../data/moduleExams';
import { UserProgressState } from '../types/curriculum';
import { computeOfficialExamScore } from '../utils/progressLogic';

interface OfficialExamsSectionProps {
  progress: UserProgressState;
  onToggleRubricCheck: (itemId: string) => void;
  onRecordOfficialExam: (
    moduleId: string,
    quizTitle: string,
    totalPoints: number,
    maxPoints: number,
    passed: boolean,
  ) => void;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function OfficialExamsSection({
  progress,
  onToggleRubricCheck,
  onRecordOfficialExam,
}: OfficialExamsSectionProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>(MODULE_EXAMS[0].id);
  const [answersByExam, setAnswersByExam] = useState<Record<string, Record<string, number>>>({});
  const [submittedByExam, setSubmittedByExam] = useState<Record<string, boolean>>({});
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const activeExam = MODULE_EXAMS.find((e) => e.id === selectedExamId) || MODULE_EXAMS[0];
  const [secondsLeft, setSecondsLeft] = useState<number>(activeExam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    setSecondsLeft(activeExam.durationMinutes * 60);
    setTimerRunning(false);
    setSavedNotice(null);
  }, [activeExam.id, activeExam.durationMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const currentAnswers = answersByExam[activeExam.id] || {};
  const isSubmitted = Boolean(submittedByExam[activeExam.id]);

  const mcqCorrectCount = useMemo(
    () =>
      activeExam.questions.reduce(
        (sum, q) => sum + (currentAnswers[q.id] === q.correctIndex ? 1 : 0),
        0,
      ),
    [activeExam.questions, currentAnswers],
  );

  const liveScore = useMemo(
    () =>
      computeOfficialExamScore(
        mcqCorrectCount,
        activeExam.questions.length,
        activeExam.rubric,
        progress.examRubricChecks,
        activeExam.mcqMaxPoints,
        activeExam.practicalMaxPoints,
        activeExam.passThresholdPoints,
      ),
    [mcqCorrectCount, activeExam, progress.examRubricChecks],
  );

  const answeredCount = Object.keys(currentAnswers).length;
  const canSubmit = answeredCount > 0 || activeExam.rubric.some((r) => progress.examRubricChecks.includes(r.id));

  const bestExamScoreByModule = useMemo(() => {
    const map: Record<string, { score: number; passed: boolean }> = {};
    for (const att of progress.quizAttempts) {
      if (att.total === 10) {
        const existing = map[att.moduleId];
        if (!existing || att.score > existing.score) {
          map[att.moduleId] = { score: att.score, passed: att.passed };
        }
      }
    }
    return map;
  }, [progress.quizAttempts]);

  const handleSelectOption = (questionId: string, optIdx: number) => {
    if (isSubmitted) return;
    setAnswersByExam((prev) => ({
      ...prev,
      [activeExam.id]: {
        ...(prev[activeExam.id] || {}),
        [questionId]: optIdx,
      },
    }));
  };

  const handleSubmitExam = () => {
    setSubmittedByExam((prev) => ({ ...prev, [activeExam.id]: true }));
    setTimerRunning(false);
    onRecordOfficialExam(
      activeExam.moduleId,
      `${activeExam.title} (Thang 10đ)`,
      liveScore.totalPoints,
      activeExam.mcqMaxPoints + activeExam.practicalMaxPoints,
      liveScore.passed,
    );
    setSavedNotice(
      `Đã lưu kết quả ${liveScore.totalPoints.toFixed(1)}/10.0 điểm (${
        liveScore.passed ? 'Đạt yêu cầu' : 'Cần ôn lại'
      }) vào lịch sử học tập.`,
    );
  };

  const handleResetExam = () => {
    setAnswersByExam((prev) => ({ ...prev, [activeExam.id]: {} }));
    setSubmittedByExam((prev) => ({ ...prev, [activeExam.id]: false }));
    setSecondsLeft(activeExam.durationMinutes * 60);
    setTimerRunning(false);
    setSavedNotice(null);
  };

  return (
    <div className="space-y-6">
      {/* Intro & Exam Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Bộ đề Kiểm tra Chính thức 8 Môn & Cuối khóa (Thang 10 điểm)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Cấu trúc chuẩn: <strong>Trắc nghiệm lý thuyết (5.0 điểm)</strong> +{' '}
              <strong>Thực hành tình huống có thang chấm (5.0 điểm)</strong>. Ngưỡng đạt:{' '}
              <strong>≥ 7.0/10</strong>.
            </p>
          </div>
          <a
            href={PDF_EXAM_BANK_URL}
            download="Bo_De_Kiem_Tra_Va_Dap_An_8_Mon.pdf"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Tải Bộ đề PDF gốc</span>
          </a>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {MODULE_EXAMS.map((exam) => {
            const active = exam.id === activeExam.id;
            const best = bestExamScoreByModule[exam.moduleId];
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => setSelectedExamId(exam.id)}
                className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1D4ED8] bg-[#EFF6FF] dark:border-blue-500 dark:bg-blue-950/60'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold ${
                      active ? 'text-[#1D4ED8] dark:text-blue-300' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {exam.moduleId === 'm8' ? 'Môn 8 & Cuối khóa' : `Môn ${exam.moduleId.replace('m', '')}`}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                    {exam.durationMinutes}p
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-[11px] text-slate-600 dark:text-slate-400">
                  {exam.schedule}
                </p>
                <p
                  className={`mt-2 font-mono text-xs font-semibold tabular-nums ${
                    !best
                      ? 'text-slate-400'
                      : best.passed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {best ? `Cao nhất: ${best.score.toFixed(1)}/10` : 'Chưa nộp bài'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Exam Header + Timer */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
              Lịch thi dự kiến: {activeExam.schedule} · Thời lượng: {activeExam.durationMinutes} phút
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
              {activeExam.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 font-mono text-sm font-bold tabular-nums ${
                secondsLeft < 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
                  : 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
              }`}
              aria-label="Đồng hồ đếm ngược làm bài"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setTimerRunning((prev) => !prev)}
              disabled={secondsLeft === 0 || isSubmitted}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {timerRunning ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Bắt đầu giờ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(activeExam.durationMinutes * 60);
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              aria-label="Đặt lại đồng hồ"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Part A: Official MCQs (5.0 pts) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Phần A: Trắc nghiệm Lý thuyết ({activeExam.mcqMaxPoints}.0 điểm)
          </h4>
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
            {isSubmitted
              ? `Điểm: ${liveScore.mcqPoints.toFixed(1)}/${activeExam.mcqMaxPoints}.0đ`
              : `Đã chọn ${answeredCount}/${activeExam.questions.length} câu`}
          </span>
        </div>

        {activeExam.questions.map((q, qIdx) => {
          const chosen = currentAnswers[q.id];
          const isCorrect = isSubmitted && chosen === q.correctIndex;
          const isWrong = isSubmitted && chosen !== undefined && chosen !== q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Câu {qIdx + 1}/{activeExam.questions.length}
              </p>
              <h5 className="mt-1 text-base font-semibold leading-relaxed text-slate-900 dark:text-white">
                {q.question}
              </h5>

              <div className="mt-3.5 space-y-2">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  const revealCorrect = isSubmitted && optIdx === q.correctIndex;
                  const revealWrong = isSubmitted && selected && optIdx !== q.correctIndex;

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
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span>
                        <strong className="mr-2 font-mono">{String.fromCharCode(65 + optIdx)}.</strong>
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

              {isSubmitted && (
                <div
                  className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : isWrong
                        ? 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300'
                  }`}
                >
                  <strong>Giải thích chính thức:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Part B: Practical Scenario & Interactive Rubric (5.0 pts) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-[#0F766E] dark:text-teal-400" aria-hidden="true" />
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Phần B: Thực hành Tình huống & Tự chấm theo thang điểm ({activeExam.practicalMaxPoints}.0 điểm)
            </h4>
          </div>
          <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums dark:text-teal-300">
            Thực hành: {liveScore.practicalPoints.toFixed(1)}/{activeExam.practicalMaxPoints}.0đ
          </span>
        </div>

        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-sm leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
          <strong>Đề bài thực hành:</strong> {activeExam.practicalPrompt}
        </div>

        <p className="mt-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
          Đánh dấu các tiêu chí bạn đã hoàn thành đúng (tự động lưu tiến trình):
        </p>

        <div className="mt-2.5 space-y-2">
          {activeExam.rubric.map((item) => {
            const checked = progress.examRubricChecks.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                  checked
                    ? 'border-emerald-400 bg-emerald-50/70 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : 'border-slate-200 bg-slate-50/50 text-slate-800 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleRubricCheck(item.id)}
                    className="h-4.5 w-4.5 rounded border-slate-300 accent-emerald-600"
                  />
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-xs font-bold whitespace-nowrap tabular-nums text-emerald-700 dark:text-emerald-400">
                  +{item.points}đ
                </span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Score Summary & Submit */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-3 gap-4 sm:gap-8">
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Trắc nghiệm (5đ)
              </p>
              <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {isSubmitted ? `${liveScore.mcqPoints.toFixed(1)}đ` : '—'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Thực hành (5đ)
              </p>
              <p className="mt-0.5 font-mono text-xl font-bold text-[#0F766E] tabular-nums dark:text-teal-400">
                {liveScore.practicalPoints.toFixed(1)}đ
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Tổng điểm (10đ)
              </p>
              <p
                className={`mt-0.5 font-mono text-xl font-bold tabular-nums ${
                  !isSubmitted
                    ? 'text-slate-400'
                    : liveScore.passed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {isSubmitted ? `${liveScore.totalPoints.toFixed(1)}/10` : '—'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isSubmitted ? (
              <button
                type="button"
                onClick={handleResetExam}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Làm lại đề</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleSubmitExam}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                <span>Chấm điểm & Lưu kết quả</span>
              </button>
            )}
          </div>
        </div>

        {savedNotice && (
          <div
            role="status"
            className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
              liveScore.passed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
            }`}
          >
            {savedNotice}
          </div>
        )}
      </section>
    </div>
  );
}
