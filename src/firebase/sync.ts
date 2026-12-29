import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { QuizAttemptRecord, ResearchMessage, UserProgressState } from '../types/curriculum';
import { DEFAULT_PROGRESS, mergeUniqueStrings } from '../utils/progressLogic';
import { normalizeNotebookLmUrl, trimChatHistory } from '../utils/researchLogic';
import { db, handleFirestoreError, OperationType } from './config';

function sanitizeId(raw: string, maxLen = 64): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, maxLen) || 'item';
}

export async function loadCloudProgress(uid: string): Promise<UserProgressState | null> {
  const progressPath = `users/${uid}/progress/main`;
  const attemptsPath = `users/${uid}/quizAttempts`;
  const notesPath = `users/${uid}/notes`;
  const aiChatsPath = `users/${uid}/aiChats`;

  try {
    const progressSnap = await getDoc(doc(db, 'users', uid, 'progress', 'main'));
    if (!progressSnap.exists()) {
      return null;
    }
    const data = progressSnap.data();

    const attemptsSnap = await getDocs(
      query(collection(db, 'users', uid, 'quizAttempts'), limit(100)),
    ).catch((err) => {
      handleFirestoreError(err, OperationType.LIST, attemptsPath);
    });

    const notesSnap = await getDocs(
      query(collection(db, 'users', uid, 'notes'), limit(100)),
    ).catch((err) => {
      handleFirestoreError(err, OperationType.LIST, notesPath);
    });

    const aiChatsSnap = await getDocs(
      query(collection(db, 'users', uid, 'aiChats'), limit(100)),
    ).catch((err) => {
      handleFirestoreError(err, OperationType.LIST, aiChatsPath);
    });

    const quizAttempts: QuizAttemptRecord[] = [];
    attemptsSnap.forEach((docSnap) => {
      const d = docSnap.data();
      const createdAtMs =
        d.createdAt && typeof d.createdAt.toMillis === 'function'
          ? d.createdAt.toMillis()
          : Date.now();
      quizAttempts.push({
        id: docSnap.id,
        moduleId: String(d.moduleId || 'all'),
        quizTitle: String(d.quizTitle || 'Bài kiểm tra'),
        score: Number(d.score || 0),
        total: Number(d.total || 0),
        percentage: Number(d.percentage || 0),
        passed: Boolean(d.passed),
        createdAtMs,
      });
    });
    quizAttempts.sort((a, b) => b.createdAtMs - a.createdAtMs);

    const lessonNotes: Record<string, string> = {};
    notesSnap.forEach((docSnap) => {
      const d = docSnap.data();
      if (typeof d.content === 'string') {
        lessonNotes[docSnap.id] = d.content;
      }
    });

    const aiResearchChats: Record<string, ResearchMessage[]> = {};
    aiChatsSnap.forEach((docSnap) => {
      const d = docSnap.data();
      if (typeof d.messagesJson === 'string') {
        try {
          const parsed = JSON.parse(d.messagesJson);
          if (Array.isArray(parsed)) {
            const trimmed = trimChatHistory(parsed as ResearchMessage[]);
            if (trimmed.length > 0) {
              aiResearchChats[docSnap.id] = trimmed;
            }
          }
        } catch {
          // Ignore malformed legacy chat doc
        }
      }
    });

    return {
      completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
      inProgressLessons: Array.isArray(data.inProgressLessons) ? data.inProgressLessons : [],
      completedLabs: Array.isArray(data.completedLabs) ? data.completedLabs : [],
      completedExercises: Array.isArray(data.completedExercises) ? data.completedExercises : [],
      bookmarkedLessons: Array.isArray(data.bookmarkedLessons) ? data.bookmarkedLessons : [],
      solvedPuzzles: Array.isArray(data.solvedPuzzles) ? data.solvedPuzzles : [],
      homeLabSteps: Array.isArray(data.homeLabSteps) ? data.homeLabSteps : [],
      examRubricChecks: Array.isArray(data.examRubricChecks) ? data.examRubricChecks : [],
      lessonNotes,
      quizAttempts,
      xp: Number(data.xp || 0),
      streakDays: Number(data.streakDays || 0),
      lastStudyDate: typeof data.lastStudyDate === 'string' ? data.lastStudyDate : '',
      theme: data.theme === 'dark' ? 'dark' : 'light',
      notebookLmUrl:
        typeof data.notebookLmUrl === 'string' ? normalizeNotebookLmUrl(data.notebookLmUrl) : '',
      aiResearchChats,
    };
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('{"error":')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.GET, progressPath);
  }
}

export async function saveCloudProgress(
  uid: string,
  displayName: string,
  state: UserProgressState,
  isNewDoc: boolean,
): Promise<void> {
  const path = `users/${uid}/progress/main`;
  const ref = doc(db, 'users', uid, 'progress', 'main');
  const payload = {
    ownerId: uid,
    displayName: displayName.slice(0, 100),
    completedLessons: mergeUniqueStrings(state.completedLessons, [], 200),
    inProgressLessons: mergeUniqueStrings(state.inProgressLessons, [], 200),
    completedLabs: mergeUniqueStrings(state.completedLabs, [], 50),
    completedExercises: mergeUniqueStrings(state.completedExercises, [], 200),
    bookmarkedLessons: mergeUniqueStrings(state.bookmarkedLessons, [], 100),
    solvedPuzzles: mergeUniqueStrings(state.solvedPuzzles, [], 100),
    homeLabSteps: mergeUniqueStrings(state.homeLabSteps, [], 100),
    examRubricChecks: mergeUniqueStrings(state.examRubricChecks, [], 100),
    xp: Math.max(0, Math.min(1000000, Math.floor(state.xp))),
    streakDays: Math.max(0, Math.min(10000, Math.floor(state.streakDays))),
    lastStudyDate: /^\d{4}-\d{2}-\d{2}$/.test(state.lastStudyDate) ? state.lastStudyDate : '',
    theme: state.theme === 'dark' ? 'dark' : 'light',
    notebookLmUrl: normalizeNotebookLmUrl(state.notebookLmUrl || ''),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNewDoc) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNewDoc ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function saveCloudQuizAttempt(
  uid: string,
  attempt: QuizAttemptRecord,
): Promise<void> {
  const safeId = sanitizeId(attempt.id, 64);
  const path = `users/${uid}/quizAttempts/${safeId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'quizAttempts', safeId), {
      ownerId: uid,
      moduleId: sanitizeId(attempt.moduleId, 32),
      quizTitle: attempt.quizTitle.slice(0, 120),
      score: Math.max(0, Math.round(attempt.score * 10) / 10),
      total: Math.max(1, Math.round(attempt.total * 10) / 10),
      percentage: Math.max(0, Math.min(100, Math.round(attempt.percentage))),
      passed: Boolean(attempt.passed),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveCloudLessonNote(
  uid: string,
  lessonId: string,
  content: string,
): Promise<void> {
  const safeLessonId = sanitizeId(lessonId, 64);
  const path = `users/${uid}/notes/${safeLessonId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'notes', safeLessonId), {
      ownerId: uid,
      lessonId: safeLessonId,
      content: content.slice(0, 5000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCloudAiChat(
  uid: string,
  lessonId: string,
  messages: ResearchMessage[],
): Promise<void> {
  const safeLessonId = sanitizeId(lessonId, 64);
  const path = `users/${uid}/aiChats/${safeLessonId}`;
  const bounded = trimChatHistory(messages);
  const messagesJson = JSON.stringify(bounded);
  try {
    await setDoc(doc(db, 'users', uid, 'aiChats', safeLessonId), {
      ownerId: uid,
      lessonId: safeLessonId,
      messagesJson: messagesJson.slice(0, 40000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCloudAiChat(uid: string, lessonId: string): Promise<void> {
  const safeLessonId = sanitizeId(lessonId, 64);
  const path = `users/${uid}/aiChats/${safeLessonId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'aiChats', safeLessonId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function loadRecentCloudAttempts(uid: string): Promise<QuizAttemptRecord[]> {
  const path = `users/${uid}/quizAttempts`;
  try {
    const snap = await getDocs(
      query(collection(db, 'users', uid, 'quizAttempts'), limit(100)),
    );
    const items: QuizAttemptRecord[] = [];
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      items.push({
        id: docSnap.id,
        moduleId: String(d.moduleId || 'all'),
        quizTitle: String(d.quizTitle || 'Bài kiểm tra'),
        score: Number(d.score || 0),
        total: Number(d.total || 0),
        percentage: Number(d.percentage || 0),
        passed: Boolean(d.passed),
        createdAtMs:
          d.createdAt && typeof d.createdAt.toMillis === 'function'
            ? d.createdAt.toMillis()
            : Date.now(),
      });
    });
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs).slice(0, 50);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export { DEFAULT_PROGRESS };
