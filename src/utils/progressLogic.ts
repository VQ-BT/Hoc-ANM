import {
  ExamRubricItem,
  ModuleItem,
  QuizAttemptRecord,
  ResearchMessage,
  StudyPlanEntry,
  UserProgressState,
} from '../types/curriculum';
import { normalizeNotebookLmUrl, trimChatHistory } from './researchLogic';

export const DEFAULT_PROGRESS: UserProgressState = {
  completedLessons: [],
  inProgressLessons: [],
  completedLabs: [],
  completedExercises: [],
  bookmarkedLessons: [],
  solvedPuzzles: [],
  homeLabSteps: [],
  examRubricChecks: [],
  lessonNotes: {},
  quizAttempts: [],
  xp: 0,
  streakDays: 0,
  lastStudyDate: '',
  theme: 'light',
  notebookLmUrl: '',
  aiResearchChats: {},
};

export const XP_REWARDS = {
  lesson: 50,
  exercise: 25,
  lab: 120,
  puzzle: 40,
  quizPassBonus: 60,
} as const;

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  const step = 300;
  const level = Math.floor(safeXp / step) + 1;
  const currentLevelXp = safeXp % step;
  const progressPercent = Math.min(100, Math.round((currentLevelXp / step) * 100));

  const titles = [
    'Tân binh Mạng',
    'Học viên Nền tảng',
    'Thực tập sinh SOC',
    'Chuyên viên Hệ thống',
    'Nhà phân tích Bảo mật',
    'Kỹ sư Kiểm thử Web',
    'Chuyên gia Phòng thủ',
  ];
  const title = titles[Math.min(titles.length - 1, level - 1)];

  return {
    level,
    title,
    currentLevelXp,
    nextLevelXp: step,
    progressPercent,
  };
}

export function updateStreak(
  currentStreak: number,
  lastStudyDate: string,
  todayIso: string,
): { streakDays: number; lastStudyDate: string } {
  if (!lastStudyDate) {
    return { streakDays: 1, lastStudyDate: todayIso };
  }
  if (lastStudyDate === todayIso) {
    return { streakDays: Math.max(1, currentStreak), lastStudyDate: todayIso };
  }
  const prev = new Date(`${lastStudyDate}T00:00:00Z`).getTime();
  const curr = new Date(`${todayIso}T00:00:00Z`).getTime();
  const diffDays = Math.round((curr - prev) / 86_400_000);
  if (diffDays === 1) {
    return { streakDays: Math.max(1, currentStreak) + 1, lastStudyDate: todayIso };
  }
  return { streakDays: 1, lastStudyDate: todayIso };
}

export function computeOverallCompletion(
  modules: ModuleItem[],
  completedLessons: string[],
): { completed: number; total: number; percentage: number } {
  const doneSet = new Set(completedLessons);
  const total = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completed = modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => doneSet.has(l.id)).length,
    0,
  );
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function computeModuleCompletion(
  module: ModuleItem,
  completedLessons: string[],
): { completed: number; total: number; percentage: number } {
  const doneSet = new Set(completedLessons);
  const total = module.lessons.length;
  const completed = module.lessons.filter((l) => doneSet.has(l.id)).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function evaluateQuizAttempt(
  correctCount: number,
  totalCount: number,
  passThreshold = 70,
): { score: number; total: number; percentage: number; passed: boolean } {
  const safeTotal = Math.max(0, totalCount);
  const safeScore = Math.max(0, Math.min(safeTotal, correctCount));
  const percentage = safeTotal === 0 ? 0 : Math.round((safeScore / safeTotal) * 100);
  return {
    score: safeScore,
    total: safeTotal,
    percentage,
    passed: percentage >= passThreshold,
  };
}

export function mergeUniqueStrings(a: string[], b: string[], maxItems = 200): string[] {
  const set = new Set([...a, ...b].filter((item) => typeof item === 'string' && item.length > 0));
  return Array.from(set).slice(0, maxItems);
}

export function mergeProgressStates(
  local: UserProgressState,
  remote: UserProgressState,
): UserProgressState {
  const mergedNotes: Record<string, string> = { ...remote.lessonNotes };
  for (const [k, v] of Object.entries(local.lessonNotes)) {
    if (!mergedNotes[k] || v.length > mergedNotes[k].length) {
      mergedNotes[k] = v;
    }
  }

  const attemptMap = new Map<string, QuizAttemptRecord>();
  for (const att of [...remote.quizAttempts, ...local.quizAttempts]) {
    if (att.id && !attemptMap.has(att.id)) {
      attemptMap.set(att.id, att);
    }
  }
  const quizAttempts = Array.from(attemptMap.values())
    .sort((a, b) => b.createdAtMs - a.createdAtMs)
    .slice(0, 100);

  const mergedCompleted = mergeUniqueStrings(local.completedLessons, remote.completedLessons, 200);
  const completedSet = new Set(mergedCompleted);
  const mergedInProgress = mergeUniqueStrings(
    local.inProgressLessons || [],
    remote.inProgressLessons || [],
    200,
  ).filter((id) => !completedSet.has(id));

  const mergedAiChats: Record<string, ResearchMessage[]> = {};
  const remoteChats = remote.aiResearchChats || {};
  const localChats = local.aiResearchChats || {};
  const chatLessonIds = new Set([...Object.keys(remoteChats), ...Object.keys(localChats)]);
  for (const lessonId of chatLessonIds) {
    const rList = Array.isArray(remoteChats[lessonId]) ? remoteChats[lessonId] : [];
    const lList = Array.isArray(localChats[lessonId]) ? localChats[lessonId] : [];
    const msgMap = new Map<string, ResearchMessage>();
    for (const msg of [...rList, ...lList]) {
      if (msg && typeof msg.id === 'string' && !msgMap.has(msg.id)) {
        msgMap.set(msg.id, msg);
      }
    }
    const mergedList = Array.from(msgMap.values()).sort((a, b) => a.createdAtMs - b.createdAtMs);
    const trimmed = trimChatHistory(mergedList);
    if (trimmed.length > 0) {
      mergedAiChats[lessonId] = trimmed;
    }
  }

  const localNotebook = normalizeNotebookLmUrl(local.notebookLmUrl || '');
  const remoteNotebook = normalizeNotebookLmUrl(remote.notebookLmUrl || '');

  return {
    completedLessons: mergedCompleted,
    inProgressLessons: mergedInProgress,
    completedLabs: mergeUniqueStrings(local.completedLabs, remote.completedLabs, 50),
    completedExercises: mergeUniqueStrings(local.completedExercises, remote.completedExercises, 200),
    bookmarkedLessons: mergeUniqueStrings(local.bookmarkedLessons, remote.bookmarkedLessons, 100),
    solvedPuzzles: mergeUniqueStrings(local.solvedPuzzles, remote.solvedPuzzles, 100),
    homeLabSteps: mergeUniqueStrings(local.homeLabSteps || [], remote.homeLabSteps || [], 100),
    examRubricChecks: mergeUniqueStrings(
      local.examRubricChecks || [],
      remote.examRubricChecks || [],
      100,
    ),
    lessonNotes: mergedNotes,
    quizAttempts,
    xp: Math.max(local.xp, remote.xp),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastStudyDate:
      local.lastStudyDate > remote.lastStudyDate ? local.lastStudyDate : remote.lastStudyDate,
    theme: local.theme,
    notebookLmUrl: localNotebook || remoteNotebook,
    aiResearchChats: mergedAiChats,
  };
}

export function getTodayIsoDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getBestScoreByModule(
  attempts: QuizAttemptRecord[],
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const att of attempts) {
    if (map[att.moduleId] === undefined || att.percentage > map[att.moduleId]) {
      map[att.moduleId] = att.percentage;
    }
  }
  return map;
}

export function computeStudyPlanStats(
  entries: StudyPlanEntry[],
  completedLessons: string[],
  inProgressLessons: string[],
): {
  totalLessons: number;
  totalPeriods: number;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  completedPeriods: number;
  completionPercentage: number;
} {
  const doneSet = new Set(completedLessons);
  const activeSet = new Set(inProgressLessons.filter((id) => !doneSet.has(id)));
  const totalLessons = entries.length;
  const totalPeriods = entries.reduce((sum, e) => sum + e.periods, 0);
  let completedCount = 0;
  let inProgressCount = 0;
  let completedPeriods = 0;

  for (const e of entries) {
    if (doneSet.has(e.lessonId)) {
      completedCount += 1;
      completedPeriods += e.periods;
    } else if (activeSet.has(e.lessonId)) {
      inProgressCount += 1;
    }
  }

  const notStartedCount = Math.max(0, totalLessons - completedCount - inProgressCount);
  const completionPercentage =
    totalPeriods === 0 ? 0 : Math.round((completedPeriods / totalPeriods) * 1000) / 10;

  return {
    totalLessons,
    totalPeriods,
    completedCount,
    inProgressCount,
    notStartedCount,
    completedPeriods,
    completionPercentage,
  };
}

export function computeOfficialExamScore(
  mcqCorrect: number,
  mcqTotal: number,
  rubric: ExamRubricItem[],
  checkedRubricIds: string[],
  mcqMaxPoints = 5,
  practicalMaxPoints = 5,
  passThresholdPoints = 7,
): {
  mcqPoints: number;
  practicalPoints: number;
  totalPoints: number;
  passed: boolean;
} {
  const safeTotal = Math.max(0, mcqTotal);
  const safeCorrect = Math.max(0, Math.min(safeTotal, mcqCorrect));
  const mcqPoints =
    safeTotal === 0 ? 0 : Math.round(((safeCorrect / safeTotal) * mcqMaxPoints) * 10) / 10;

  const checkedSet = new Set(checkedRubricIds);
  const rawPractical = rubric.reduce(
    (sum, item) => (checkedSet.has(item.id) ? sum + item.points : sum),
    0,
  );
  const practicalPoints = Math.min(practicalMaxPoints, Math.round(rawPractical * 10) / 10);
  const totalPoints = Math.round((mcqPoints + practicalPoints) * 10) / 10;

  return {
    mcqPoints,
    practicalPoints,
    totalPoints,
    passed: totalPoints >= passThresholdPoints,
  };
}
