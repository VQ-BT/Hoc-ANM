import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_MODULES } from '../data/curriculum';
import { auth, googleProvider, testConnection } from '../firebase/config';
import {
  deleteCloudAiChat,
  loadCloudProgress,
  saveCloudAiChat,
  saveCloudLessonNote,
  saveCloudProgress,
  saveCloudQuizAttempt,
} from '../firebase/sync';
import {
  LabId,
  QuizAttemptRecord,
  ResearchMessage,
  StudyStatus,
  UserProgressState,
} from '../types/curriculum';
import {
  DEFAULT_PROGRESS,
  evaluateQuizAttempt,
  getTodayIsoDate,
  mergeProgressStates,
  updateStreak,
  XP_REWARDS,
} from '../utils/progressLogic';
import { normalizeNotebookLmUrl, trimChatHistory } from '../utils/researchLogic';

const STORAGE_KEY = 'cyberpath_progress_v1';

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error';

function readLocalProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      inProgressLessons: Array.isArray(parsed.inProgressLessons) ? parsed.inProgressLessons : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      solvedPuzzles: Array.isArray(parsed.solvedPuzzles) ? parsed.solvedPuzzles : [],
      homeLabSteps: Array.isArray(parsed.homeLabSteps) ? parsed.homeLabSteps : [],
      examRubricChecks: Array.isArray(parsed.examRubricChecks) ? parsed.examRubricChecks : [],
      lessonNotes:
        parsed.lessonNotes && typeof parsed.lessonNotes === 'object' ? parsed.lessonNotes : {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      streakDays:
        typeof parsed.streakDays === 'number' && Number.isFinite(parsed.streakDays)
          ? parsed.streakDays
          : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : '',
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      notebookLmUrl:
        typeof parsed.notebookLmUrl === 'string' ? normalizeNotebookLmUrl(parsed.notebookLmUrl) : '',
      aiResearchChats:
        parsed.aiResearchChats && typeof parsed.aiResearchChats === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.aiResearchChats)
                .filter(([k, v]) => typeof k === 'string' && Array.isArray(v))
                .map(([k, v]) => [k, trimChatHistory(v as ResearchMessage[])])
                .filter(([, v]) => (v as ResearchMessage[]).length > 0),
            )
          : {},
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

function writeLocalProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

function getValidLessonIds(): Set<string> {
  const ids = new Set<string>();
  for (const m of ALL_MODULES) {
    for (const l of m.lessons) ids.add(l.id);
  }
  return ids;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgressState>(() => readLocalProgress());
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [syncError, setSyncError] = useState<string | null>(null);

  const progressRef = useRef<UserProgressState>(progress);
  const hasCloudDocRef = useRef<boolean>(false);
  const saveTimerRef = useRef<number | null>(null);
  const noteTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    progressRef.current = progress;
    writeLocalProgress(progress);
    document.documentElement.classList.toggle('dark', progress.theme === 'dark');
  }, [progress]);

  const flushCloudProgress = useCallback(
    async (targetUser: User, nextState: UserProgressState) => {
      if (!targetUser.emailVerified) {
        setSyncStatus('local');
        return;
      }
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        const isNew = !hasCloudDocRef.current;
        await saveCloudProgress(
          targetUser.uid,
          targetUser.displayName || targetUser.email || 'Học viên',
          nextState,
          isNew,
        );
        hasCloudDocRef.current = true;
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus('error');
        setSyncError(err instanceof Error ? err.message : 'Không thể đồng bộ lên đám mây.');
      }
    },
    [],
  );

  const scheduleCloudSave = useCallback(
    (nextState: UserProgressState) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !currentUser.emailVerified) return;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
      setSyncStatus('syncing');
      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null;
        void flushCloudProgress(currentUser, nextState);
      }, 900);
    },
    [flushCloudProgress],
  );

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);

      if (!nextUser) {
        hasCloudDocRef.current = false;
        setSyncStatus('local');
        setSyncError(null);
        return;
      }

      if (!nextUser.emailVerified) {
        setSyncStatus('local');
        setSyncError('Tài khoản cần xác minh email để đồng bộ đám mây.');
        return;
      }

      setSyncStatus('syncing');
      setSyncError(null);
      void (async () => {
        try {
          const remote = await loadCloudProgress(nextUser.uid);
          if (remote) {
            hasCloudDocRef.current = true;
            const merged = mergeProgressStates(progressRef.current, remote);
            setProgress(merged);
            await saveCloudProgress(
              nextUser.uid,
              nextUser.displayName || nextUser.email || 'Học viên',
              merged,
              false,
            );
            setSyncStatus('synced');
          } else {
            hasCloudDocRef.current = false;
            await saveCloudProgress(
              nextUser.uid,
              nextUser.displayName || nextUser.email || 'Học viên',
              progressRef.current,
              true,
            );
            hasCloudDocRef.current = true;
            setSyncStatus('synced');
          }
        } catch (err) {
          setSyncStatus('error');
          setSyncError(err instanceof Error ? err.message : 'Lỗi tải tiến trình từ đám mây.');
        }
      })();
    });

    return () => {
      unsub();
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
      Object.values(noteTimersRef.current).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const applyMutation = useCallback(
    (updater: (prev: UserProgressState) => UserProgressState, countStreak = false) => {
      setProgress((prev) => {
        let next = updater(prev);
        if (countStreak) {
          const streak = updateStreak(next.streakDays, next.lastStudyDate, getTodayIsoDate());
          next = { ...next, streakDays: streak.streakDays, lastStudyDate: streak.lastStudyDate };
        }
        scheduleCloudSave(next);
        return next;
      });
    },
    [scheduleCloudSave],
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      applyMutation((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        const completedLessons = exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId];
        const inProgressLessons = exists
          ? prev.inProgressLessons
          : prev.inProgressLessons.filter((id) => id !== lessonId);
        const xp = Math.max(0, prev.xp + (exists ? -XP_REWARDS.lesson : XP_REWARDS.lesson));
        return { ...prev, completedLessons, inProgressLessons, xp };
      }, true);
    },
    [applyMutation],
  );

  const setLessonStudyStatus = useCallback(
    (lessonId: string, status: StudyStatus) => {
      applyMutation((prev) => {
        const wasCompleted = prev.completedLessons.includes(lessonId);
        const wasInProgress = prev.inProgressLessons.includes(lessonId);

        let completedLessons = prev.completedLessons;
        let inProgressLessons = prev.inProgressLessons;
        let xp = prev.xp;

        if (status === 'completed') {
          if (!wasCompleted) {
            completedLessons = [...completedLessons, lessonId];
            xp = xp + XP_REWARDS.lesson;
          }
          if (wasInProgress) {
            inProgressLessons = inProgressLessons.filter((id) => id !== lessonId);
          }
        } else if (status === 'in_progress') {
          if (wasCompleted) {
            completedLessons = completedLessons.filter((id) => id !== lessonId);
            xp = Math.max(0, xp - XP_REWARDS.lesson);
          }
          if (!wasInProgress) {
            inProgressLessons = [...inProgressLessons, lessonId];
          }
        } else {
          if (wasCompleted) {
            completedLessons = completedLessons.filter((id) => id !== lessonId);
            xp = Math.max(0, xp - XP_REWARDS.lesson);
          }
          if (wasInProgress) {
            inProgressLessons = inProgressLessons.filter((id) => id !== lessonId);
          }
        }

        return { ...prev, completedLessons, inProgressLessons, xp };
      }, status !== 'not_started');
    },
    [applyMutation],
  );

  const toggleHomeLabStep = useCallback(
    (stepId: string) => {
      applyMutation((prev) => {
        const exists = prev.homeLabSteps.includes(stepId);
        const homeLabSteps = exists
          ? prev.homeLabSteps.filter((id) => id !== stepId)
          : [...prev.homeLabSteps, stepId];
        return { ...prev, homeLabSteps };
      }, true);
    },
    [applyMutation],
  );

  const toggleExamRubricCheck = useCallback(
    (itemId: string) => {
      applyMutation((prev) => {
        const exists = prev.examRubricChecks.includes(itemId);
        const examRubricChecks = exists
          ? prev.examRubricChecks.filter((id) => id !== itemId)
          : [...prev.examRubricChecks, itemId];
        return { ...prev, examRubricChecks };
      }, false);
    },
    [applyMutation],
  );

  const toggleExerciseComplete = useCallback(
    (lessonId: string) => {
      applyMutation((prev) => {
        const exists = prev.completedExercises.includes(lessonId);
        const completedExercises = exists
          ? prev.completedExercises.filter((id) => id !== lessonId)
          : [...prev.completedExercises, lessonId];
        const xp = Math.max(0, prev.xp + (exists ? -XP_REWARDS.exercise : XP_REWARDS.exercise));
        return { ...prev, completedExercises, xp };
      }, true);
    },
    [applyMutation],
  );

  const toggleBookmark = useCallback(
    (lessonId: string) => {
      applyMutation((prev) => {
        const exists = prev.bookmarkedLessons.includes(lessonId);
        const bookmarkedLessons = exists
          ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessons, lessonId];
        return { ...prev, bookmarkedLessons };
      }, false);
    },
    [applyMutation],
  );

  const markLabComplete = useCallback(
    (labId: LabId) => {
      applyMutation((prev) => {
        if (prev.completedLabs.includes(labId)) return prev;
        return {
          ...prev,
          completedLabs: [...prev.completedLabs, labId],
          xp: prev.xp + XP_REWARDS.lab,
        };
      }, true);
    },
    [applyMutation],
  );

  const markPuzzleSolved = useCallback(
    (puzzleId: string, xpReward: number) => {
      applyMutation((prev) => {
        if (prev.solvedPuzzles.includes(puzzleId)) return prev;
        return {
          ...prev,
          solvedPuzzles: [...prev.solvedPuzzles, puzzleId],
          xp: prev.xp + Math.max(0, xpReward),
        };
      }, true);
    },
    [applyMutation],
  );

  const recordQuizAttempt = useCallback(
    (moduleId: string, quizTitle: string, correctCount: number, totalCount: number): QuizAttemptRecord => {
      const graded = evaluateQuizAttempt(correctCount, totalCount, 70);
      const attempt: QuizAttemptRecord = {
        id: `qa_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        moduleId,
        quizTitle,
        score: graded.score,
        total: graded.total,
        percentage: graded.percentage,
        passed: graded.passed,
        createdAtMs: Date.now(),
      };

      applyMutation((prev) => {
        const earnedXp = graded.score * 10 + (graded.passed ? XP_REWARDS.quizPassBonus : 0);
        return {
          ...prev,
          quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 100),
          xp: prev.xp + earnedXp,
        };
      }, true);

      const currentUser = auth.currentUser;
      if (currentUser && currentUser.emailVerified) {
        void saveCloudQuizAttempt(currentUser.uid, attempt).catch((err) => {
          setSyncStatus('error');
          setSyncError(err instanceof Error ? err.message : 'Không thể lưu lịch sử kiểm tra.');
        });
      }

      return attempt;
    },
    [applyMutation],
  );

  const recordOfficialExamAttempt = useCallback(
    (
      moduleId: string,
      quizTitle: string,
      totalPoints: number,
      maxPoints: number,
      passed: boolean,
    ): QuizAttemptRecord => {
      const safeMax = Math.max(1, maxPoints);
      const safeScore = Math.max(0, Math.min(safeMax, Math.round(totalPoints * 10) / 10));
      const percentage = Math.round((safeScore / safeMax) * 100);
      const attempt: QuizAttemptRecord = {
        id: `exam_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        moduleId,
        quizTitle,
        score: safeScore,
        total: safeMax,
        percentage,
        passed,
        createdAtMs: Date.now(),
      };

      applyMutation((prev) => {
        const earnedXp = Math.round(safeScore * 10) + (passed ? XP_REWARDS.quizPassBonus : 0);
        return {
          ...prev,
          quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 100),
          xp: prev.xp + earnedXp,
        };
      }, true);

      const currentUser = auth.currentUser;
      if (currentUser && currentUser.emailVerified) {
        void saveCloudQuizAttempt(currentUser.uid, attempt).catch((err) => {
          setSyncStatus('error');
          setSyncError(err instanceof Error ? err.message : 'Không thể lưu lịch sử đề thi.');
        });
      }

      return attempt;
    },
    [applyMutation],
  );

  const saveLessonNote = useCallback((lessonId: string, content: string) => {
    const trimmed = content.slice(0, 5000);
    setProgress((prev) => ({
      ...prev,
      lessonNotes: {
        ...prev.lessonNotes,
        [lessonId]: trimmed,
      },
    }));

    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) return;

    if (noteTimersRef.current[lessonId]) {
      window.clearTimeout(noteTimersRef.current[lessonId]);
    }
    setSyncStatus('syncing');
    noteTimersRef.current[lessonId] = window.setTimeout(() => {
      delete noteTimersRef.current[lessonId];
      void saveCloudLessonNote(currentUser.uid, lessonId, trimmed)
        .then(() => setSyncStatus('synced'))
        .catch((err) => {
          setSyncStatus('error');
          setSyncError(err instanceof Error ? err.message : 'Không thể đồng bộ ghi chú.');
        });
    }, 1000);
  }, []);

  const saveLessonAiChat = useCallback((lessonId: string, messages: ResearchMessage[]) => {
    const trimmed = trimChatHistory(messages);
    setProgress((prev) => {
      const nextChats = { ...(prev.aiResearchChats || {}) };
      if (trimmed.length > 0) {
        nextChats[lessonId] = trimmed;
      } else {
        delete nextChats[lessonId];
      }
      return {
        ...prev,
        aiResearchChats: nextChats,
      };
    });

    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified) return;

    setSyncStatus('syncing');
    const op =
      trimmed.length > 0
        ? saveCloudAiChat(currentUser.uid, lessonId, trimmed)
        : deleteCloudAiChat(currentUser.uid, lessonId);
    void op
      .then(() => setSyncStatus('synced'))
      .catch((err) => {
        setSyncStatus('error');
        setSyncError(err instanceof Error ? err.message : 'Không thể đồng bộ lịch sử AI.');
      });
  }, []);

  const clearLessonAiChat = useCallback(
    (lessonId: string) => {
      saveLessonAiChat(lessonId, []);
    },
    [saveLessonAiChat],
  );

  const saveNotebookLmUrl = useCallback(
    (rawUrl: string): boolean => {
      const trimmed = rawUrl.trim();
      const normalized = normalizeNotebookLmUrl(trimmed);
      if (trimmed && !normalized) {
        return false;
      }
      applyMutation(
        (prev) => ({
          ...prev,
          notebookLmUrl: normalized,
        }),
        false,
      );
      return true;
    },
    [applyMutation],
  );

  const toggleTheme = useCallback(() => {
    applyMutation(
      (prev) => ({
        ...prev,
        theme: prev.theme === 'dark' ? 'light' : 'dark',
      }),
      false,
    );
  }, [applyMutation]);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        data: progressRef.current,
      },
      null,
      2,
    );
  }, []);

  const importProgressJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawJson) as { data?: Partial<UserProgressState> } & Partial<UserProgressState>;
        const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        const validIds = getValidLessonIds();
        const incoming: UserProgressState = {
          completedLessons: Array.isArray(payload.completedLessons)
            ? payload.completedLessons.filter((id) => typeof id === 'string' && validIds.has(id))
            : [],
          inProgressLessons: Array.isArray(payload.inProgressLessons)
            ? payload.inProgressLessons.filter((id) => typeof id === 'string' && validIds.has(id))
            : [],
          completedLabs: Array.isArray(payload.completedLabs)
            ? payload.completedLabs.filter((id) => typeof id === 'string')
            : [],
          completedExercises: Array.isArray(payload.completedExercises)
            ? payload.completedExercises.filter((id) => typeof id === 'string' && validIds.has(id))
            : [],
          bookmarkedLessons: Array.isArray(payload.bookmarkedLessons)
            ? payload.bookmarkedLessons.filter((id) => typeof id === 'string' && validIds.has(id))
            : [],
          solvedPuzzles: Array.isArray(payload.solvedPuzzles)
            ? payload.solvedPuzzles.filter((id) => typeof id === 'string')
            : [],
          homeLabSteps: Array.isArray(payload.homeLabSteps)
            ? payload.homeLabSteps.filter((id) => typeof id === 'string')
            : [],
          examRubricChecks: Array.isArray(payload.examRubricChecks)
            ? payload.examRubricChecks.filter((id) => typeof id === 'string')
            : [],
          lessonNotes:
            payload.lessonNotes && typeof payload.lessonNotes === 'object'
              ? Object.fromEntries(
                  Object.entries(payload.lessonNotes)
                    .filter(([k, v]) => typeof k === 'string' && typeof v === 'string')
                    .map(([k, v]) => [k, v.slice(0, 5000)]),
                )
              : {},
          quizAttempts: Array.isArray(payload.quizAttempts) ? payload.quizAttempts.slice(0, 100) : [],
          xp: typeof payload.xp === 'number' && Number.isFinite(payload.xp) ? Math.max(0, payload.xp) : 0,
          streakDays:
            typeof payload.streakDays === 'number' && Number.isFinite(payload.streakDays)
              ? Math.max(0, payload.streakDays)
              : 0,
          lastStudyDate: typeof payload.lastStudyDate === 'string' ? payload.lastStudyDate : '',
          theme: payload.theme === 'dark' ? 'dark' : progressRef.current.theme,
          notebookLmUrl:
            typeof payload.notebookLmUrl === 'string'
              ? normalizeNotebookLmUrl(payload.notebookLmUrl)
              : '',
          aiResearchChats:
            payload.aiResearchChats && typeof payload.aiResearchChats === 'object'
              ? Object.fromEntries(
                  Object.entries(payload.aiResearchChats)
                    .filter(([k, v]) => typeof k === 'string' && validIds.has(k) && Array.isArray(v))
                    .map(([k, v]) => [k, trimChatHistory(v as ResearchMessage[])])
                    .filter(([, v]) => (v as ResearchMessage[]).length > 0),
                )
              : {},
        };
        const merged = mergeProgressStates(progressRef.current, incoming);
        setProgress(merged);
        scheduleCloudSave(merged);
        return { ok: true, message: 'Đã nhập và hợp nhất dữ liệu tiến trình thành công.' };
      } catch {
        return { ok: false, message: 'Tệp JSON không hợp lệ hoặc sai định dạng sao lưu CyberPath.' };
      }
    },
    [scheduleCloudSave],
  );

  const resetProgress = useCallback(() => {
    const clean: UserProgressState = {
      ...DEFAULT_PROGRESS,
      theme: progressRef.current.theme,
      notebookLmUrl: progressRef.current.notebookLmUrl || '',
    };
    setProgress(clean);
    scheduleCloudSave(clean);
  }, [scheduleCloudSave]);

  const signInWithGoogle = useCallback(async () => {
    setSyncError(null);
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  return {
    progress,
    user,
    authLoading,
    syncStatus,
    syncError,
    toggleLessonComplete,
    setLessonStudyStatus,
    toggleExerciseComplete,
    toggleBookmark,
    markLabComplete,
    markPuzzleSolved,
    toggleHomeLabStep,
    toggleExamRubricCheck,
    recordQuizAttempt,
    recordOfficialExamAttempt,
    saveLessonNote,
    saveLessonAiChat,
    clearLessonAiChat,
    saveNotebookLmUrl,
    toggleTheme,
    exportProgressJson,
    importProgressJson,
    resetProgress,
    signInWithGoogle,
    signOutUser,
  };
}
