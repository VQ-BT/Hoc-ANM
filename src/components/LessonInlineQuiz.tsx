import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LessonQuizItem } from '../types/curriculum';

interface LessonInlineQuizProps {
  lessonId: string;
  questions: LessonQuizItem[];
}

export function LessonInlineQuiz({ lessonId, questions }: LessonInlineQuizProps) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelected({});
    setSubmitted(false);
  }, [lessonId]);

  const answeredCount = Object.keys(selected).length;
  const correctCount = questions.reduce(
    (acc, q) => acc + (selected[q.id] === q.correctIndex ? 1 : 0),
    0,
  );
  const allAnswered = answeredCount === questions.length;

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <section
      aria-label="Bài tập tự kiểm tra trắc nghiệm cuối bài"
      className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-900 dark:text-indigo-300">
            Tự kiểm tra nhanh ({questions.length} câu trắc nghiệm)
          </p>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
            Chọn đáp án cho từng câu rồi bấm chấm điểm để xem giải thích chi tiết.
          </p>
        </div>
        {submitted && (
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-sm font-bold tabular-nums text-indigo-900 dark:text-indigo-200">
              {correctCount}/{questions.length} đúng
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 text-xs font-medium text-indigo-800 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Làm lại</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-5">
        {questions.map((q, qIdx) => {
          const picked = selected[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                <span className="mr-1.5 font-mono text-indigo-700 dark:text-indigo-400">
                  Câu {qIdx + 1}:
                </span>
                {q.question}
              </p>

              <div className="mt-3 grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRightOption = optIdx === q.correctIndex;
                  let btnClasses =
                    'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200';
                  if (submitted) {
                    if (isRightOption) {
                      btnClasses =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200';
                    } else if (isPicked && !isRightOption) {
                      btnClasses =
                        'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                    } else {
                      btnClasses =
                        'border-slate-200 bg-white text-slate-500 opacity-75 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400';
                    }
                  } else if (isPicked) {
                    btnClasses =
                      'border-indigo-600 bg-indigo-50 text-indigo-950 font-medium dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200';
                  }

                  const letter = String.fromCharCode(65 + optIdx);
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setSelected((prev) => ({
                          ...prev,
                          [q.id]: optIdx,
                        }))
                      }
                      className={`flex min-h-[42px] w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs sm:text-sm leading-relaxed transition-colors ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${btnClasses}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold shrink-0">
                        {letter}.
                      </span>
                      <span className="flex-1">{opt}</span>
                      {submitted && isRightOption && (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                      {submitted && isPicked && !isRightOption && (
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-3 rounded-lg px-3 py-2 text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  <span className="font-semibold">
                    {isCorrect
                      ? 'Chính xác! '
                      : `Đáp án đúng: ${String.fromCharCode(65 + q.correctIndex)}. `}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            Đã chọn {answeredCount}/{questions.length} câu
          </p>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={() => setSubmitted(true)}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#1D4ED8] px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Kiểm tra đáp án
          </button>
        </div>
      )}
    </section>
  );
}
