import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOfficialExamScore,
  computeStudyPlanStats,
  DEFAULT_PROGRESS,
  evaluateQuizAttempt,
  getLevelInfo,
  mergeProgressStates,
  updateStreak,
} from './progressLogic';

test('getLevelInfo calculates level and progress percentage accurately', () => {
  assert.equal(getLevelInfo(0).level, 1);
  assert.equal(getLevelInfo(0).progressPercent, 0);
  const lvl2 = getLevelInfo(450);
  assert.equal(lvl2.level, 2);
  assert.equal(lvl2.currentLevelXp, 150);
  assert.equal(lvl2.progressPercent, 50);
});

test('updateStreak increments consecutive days and resets after gaps', () => {
  assert.deepEqual(updateStreak(0, '', '2027-01-02'), {
    streakDays: 1,
    lastStudyDate: '2027-01-02',
  });
  assert.deepEqual(updateStreak(3, '2027-01-02', '2027-01-02'), {
    streakDays: 3,
    lastStudyDate: '2027-01-02',
  });
  assert.deepEqual(updateStreak(3, '2027-01-02', '2027-01-03'), {
    streakDays: 4,
    lastStudyDate: '2027-01-03',
  });
  assert.deepEqual(updateStreak(5, '2027-01-02', '2027-01-05'), {
    streakDays: 1,
    lastStudyDate: '2027-01-05',
  });
});

test('evaluateQuizAttempt checks 70% pass threshold', () => {
  assert.deepEqual(evaluateQuizAttempt(4, 6), {
    score: 4,
    total: 6,
    percentage: 67,
    passed: false,
  });
  assert.deepEqual(evaluateQuizAttempt(5, 6), {
    score: 5,
    total: 6,
    percentage: 83,
    passed: true,
  });
});

test('mergeProgressStates combines local and remote records without losing data', () => {
  const local = {
    ...DEFAULT_PROGRESS,
    completedLessons: ['m1-b1', 'm1-b2'],
    completedLabs: ['linux-terminal'],
    xp: 220,
    streakDays: 2,
    lastStudyDate: '2027-01-05',
    lessonNotes: { 'm1-b1': 'Local detailed note about rings' },
    quizAttempts: [
      {
        id: 'att-1',
        moduleId: 'm1',
        quizTitle: 'Môn 1',
        score: 5,
        total: 6,
        percentage: 83,
        passed: true,
        createdAtMs: 2000,
      },
    ],
  };
  const remote = {
    ...DEFAULT_PROGRESS,
    completedLessons: ['m1-b2', 'm2-b1'],
    completedLabs: ['subnet-osi'],
    xp: 310,
    streakDays: 4,
    lastStudyDate: '2027-01-04',
    lessonNotes: { 'm1-b1': 'Short', 'm2-b1': 'Remote note' },
    quizAttempts: [
      {
        id: 'att-2',
        moduleId: 'm2',
        quizTitle: 'Môn 2',
        score: 6,
        total: 6,
        percentage: 100,
        passed: true,
        createdAtMs: 3000,
      },
    ],
  };

  const merged = mergeProgressStates(local, remote);
  assert.deepEqual(merged.completedLessons.sort(), ['m1-b1', 'm1-b2', 'm2-b1']);
  assert.deepEqual(merged.completedLabs.sort(), ['linux-terminal', 'subnet-osi']);
  assert.equal(merged.xp, 310);
  assert.equal(merged.streakDays, 4);
  assert.equal(merged.lastStudyDate, '2027-01-05');
  assert.equal(merged.lessonNotes['m1-b1'], 'Local detailed note about rings');
  assert.equal(merged.lessonNotes['m2-b1'], 'Remote note');
  assert.equal(merged.quizAttempts.length, 2);
});

test('mergeProgressStates deduplicates new tracking fields and strips completed from inProgress', () => {
  const local = {
    ...DEFAULT_PROGRESS,
    completedLessons: ['m1-b1'],
    inProgressLessons: ['m1-b1', 'm1-b2'],
    homeLabSteps: ['lab1-s1'],
    examRubricChecks: ['ex-m1-r1'],
  };
  const remote = {
    ...DEFAULT_PROGRESS,
    completedLessons: ['m1-b2'],
    inProgressLessons: ['m1-b3'],
    homeLabSteps: ['lab1-s1', 'lab1-s2'],
    examRubricChecks: ['ex-m1-r2'],
  };
  const merged = mergeProgressStates(local, remote);
  assert.deepEqual(merged.completedLessons.sort(), ['m1-b1', 'm1-b2']);
  assert.deepEqual(merged.inProgressLessons, ['m1-b3']);
  assert.deepEqual(merged.homeLabSteps.sort(), ['lab1-s1', 'lab1-s2']);
  assert.deepEqual(merged.examRubricChecks.sort(), ['ex-m1-r1', 'ex-m1-r2']);
});

test('computeStudyPlanStats computes spreadsheet KPI metrics accurately', () => {
  const entries = [
    {
      stt: 1,
      part: 1 as const,
      moduleId: 'm1',
      moduleLabel: 'Môn 1',
      lessonId: 'm1-b1',
      title: 'Bài 1',
      periods: 4,
      startDate: '2027-01-02',
      endDate: '2027-01-06',
      isReviewExam: false,
      resources: 'Cover6',
    },
    {
      stt: 2,
      part: 1 as const,
      moduleId: 'm1',
      moduleLabel: 'Môn 1',
      lessonId: 'm1-b2',
      title: 'Bài 2',
      periods: 6,
      startDate: '2027-01-07',
      endDate: '2027-01-10',
      isReviewExam: false,
      resources: 'MDN',
    },
  ];
  const stats = computeStudyPlanStats(entries, ['m1-b1'], ['m1-b1', 'm1-b2']);
  assert.deepEqual(stats, {
    totalLessons: 2,
    totalPeriods: 10,
    completedCount: 1,
    inProgressCount: 1,
    notStartedCount: 0,
    completedPeriods: 4,
    completionPercentage: 40,
  });
});

test('computeOfficialExamScore sums MCQ (5 pts) and practical rubric (5 pts)', () => {
  const rubric = [
    { id: 'r1', label: 'Host-Only', points: 2 },
    { id: 'r2', label: 'IP', points: 2 },
    { id: 'r3', label: 'Snapshot', points: 1 },
  ];
  const failRes = computeOfficialExamScore(1, 3, rubric, ['r1']);
  assert.equal(failRes.mcqPoints, 1.7);
  assert.equal(failRes.practicalPoints, 2);
  assert.equal(failRes.totalPoints, 3.7);
  assert.equal(failRes.passed, false);

  const passRes = computeOfficialExamScore(2, 3, rubric, ['r1', 'r2']);
  assert.equal(passRes.mcqPoints, 3.3);
  assert.equal(passRes.practicalPoints, 4);
  assert.equal(passRes.totalPoints, 7.3);
  assert.equal(passRes.passed, true);
});
