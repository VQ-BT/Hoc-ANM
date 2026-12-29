import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Flame,
  Puzzle,
  Terminal,
  Trophy,
} from 'lucide-react';
import { SECURITY_PUZZLES } from '../data/assessments';
import { ALL_MODULES, LAB_DEFINITIONS, TOTAL_LESSONS, TOTAL_PERIODS } from '../data/curriculum';
import { LabId, ModuleItem, UserProgressState } from '../types/curriculum';
import {
  computeModuleCompletion,
  computeOverallCompletion,
  getLevelInfo,
} from '../utils/progressLogic';

interface DashboardViewProps {
  progress: UserProgressState;
  onOpenLesson: (moduleId: string, lessonId: string) => void;
  onOpenLab: (labId: LabId) => void;
  onOpenQuizzes: (initialTab: 'quiz' | 'exams' | 'puzzles' | 'history') => void;
  onOpenProgress: (initialTab?: 'overview' | 'studyplan') => void;
}

export function DashboardView({
  progress,
  onOpenLesson,
  onOpenLab,
  onOpenQuizzes,
  onOpenProgress,
}: DashboardViewProps) {
  const overall = computeOverallCompletion(ALL_MODULES, progress.completedLessons);
  const levelInfo = getLevelInfo(progress.xp);

  // Find next incomplete lesson
  let nextModule: ModuleItem = ALL_MODULES[0];
  let nextLesson = ALL_MODULES[0].lessons[0];
  outer: for (const mod of ALL_MODULES) {
    for (const lesson of mod.lessons) {
      if (!progress.completedLessons.includes(lesson.id)) {
        nextModule = mod;
        nextLesson = lesson;
        break outer;
      }
    }
  }

  const dailyPuzzle =
    SECURITY_PUZZLES.find((p) => !progress.solvedPuzzles.includes(p.id)) || SECURITY_PUZZLES[0];

  const part1Modules = ALL_MODULES.filter((m) => m.part === 1);
  const part2Modules = ALL_MODULES.filter((m) => m.part === 2);

  return (
    <div className="space-y-8">
      {/* Primary Hero Learning Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-blue-400">
              Lộ trình 6 tháng · {TOTAL_PERIODS} tiết · {TOTAL_LESSONS} bài học
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Giáo Trình An Ninh Mạng Thực Chiến
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Hiểu sâu bản chất hệ thống từ kiến trúc máy tính, hệ điều hành, mạng đến Active
              Directory, OWASP Top 10:2025, Wazuh 5.0.0 và điều tra số DFIR.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap lg:flex-nowrap items-center">
              <button
                type="button"
                onClick={() => onOpenLesson(nextModule.id, nextLesson.id)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Tiếp tục: {nextLesson.lessonCode}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenLab(nextLesson.recommendedLabId || 'linux-terminal')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Vào phòng Lab</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenQuizzes('exams')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Đề thi 8 môn</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenProgress('studyplan')}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileSpreadsheet className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kế hoạch 6 tháng</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[380px] lg:grid-cols-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenProgress('overview')}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-colors hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bài học</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {overall.completed}/{overall.total}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onOpenProgress('overview')}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-colors hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lab xong</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {progress.completedLabs.length}/{LAB_DEFINITIONS.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onOpenProgress('overview')}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-colors hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cấp {levelInfo.level}</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {progress.xp}{' '}
                <span className="font-sans text-sm font-medium text-slate-500 dark:text-slate-400">
                  XP
                </span>
              </p>
            </button>

            <button
              type="button"
              onClick={() => onOpenProgress('overview')}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left transition-colors hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chuỗi học</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {progress.streakDays}{' '}
                <span className="font-sans text-sm font-medium text-slate-500 dark:text-slate-400">
                  ngày
                </span>
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Part 1: Foundation */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Phần 1: Xây dựng Kiến thức Nền tảng
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Môn 1–5 · 77 tiết · Tháng 1 – Tháng 3/2027
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {part1Modules.map((mod) => {
            const stat = computeModuleCompletion(mod, progress.completedLessons);
            const firstIncomplete =
              mod.lessons.find((l) => !progress.completedLessons.includes(l.id)) || mod.lessons[0];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenLesson(mod.id, firstIncomplete.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#1D4ED8]/50 hover:bg-slate-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/50 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#1D4ED8] dark:text-blue-400">
                      Môn {mod.number}
                    </span>
                    <span className="tabular-nums">
                      {mod.periods} tiết · {mod.lessons.length} bài
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900 group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-blue-400">
                    {mod.shortTitle}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <span>
                      {stat.completed}/{stat.total} bài hoàn thành
                    </span>
                    <span className="font-mono font-semibold">{stat.percentage}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Part 2: Applied & Defense */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Phần 2: Thực chiến & Chuyên sâu
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Môn 6–8 · 81 tiết · Tháng 4 – Tháng 6/2027
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {part2Modules.map((mod) => {
            const stat = computeModuleCompletion(mod, progress.completedLessons);
            const firstIncomplete =
              mod.lessons.find((l) => !progress.completedLessons.includes(l.id)) || mod.lessons[0];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenLesson(mod.id, firstIncomplete.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0F766E]/50 hover:bg-slate-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/50 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#0F766E] dark:text-teal-400">
                      Môn {mod.number}
                    </span>
                    <span className="tabular-nums">
                      {mod.periods} tiết · {mod.lessons.length} bài
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-slate-900 group-hover:text-[#0F766E] dark:text-white dark:group-hover:text-teal-400">
                    {mod.shortTitle}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <span>
                      {stat.completed}/{stat.total} bài hoàn thành
                    </span>
                    <span className="font-mono font-semibold">{stat.percentage}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Labs & Daily Security Puzzle */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Phòng Lab tương tác trên trình duyệt
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Thực hành ngay trên iPad, Android hoặc Windows 11 mà không cần cài máy ảo
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {LAB_DEFINITIONS.map((lab) => {
              const done = progress.completedLabs.includes(lab.id);
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => onOpenLab(lab.id)}
                  className="flex min-h-[56px] items-start justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-left transition-colors hover:border-[#1D4ED8]/50 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-blue-500/50 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate dark:text-white">
                      {lab.shortTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {lab.moduleTag} · {lab.durationMinutes} phút
                    </p>
                  </div>
                  {done ? (
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                      aria-label="Đã hoàn thành"
                    />
                  ) : (
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 mt-1"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-amber-400">
              <Puzzle className="h-4 w-4" aria-hidden="true" />
              <span>Câu đố bảo mật gợi ý</span>
            </div>
            <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
              {dailyPuzzle.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {dailyPuzzle.prompt}
            </p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs text-slate-800 break-all dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {dailyPuzzle.artifact}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuizzes('puzzles')}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173A5B] cursor-pointer"
          >
            <span>Giải ngay (+{dailyPuzzle.xpReward} XP)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
