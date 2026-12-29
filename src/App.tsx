import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { CurriculumView } from './components/CurriculumView';
import { DashboardView } from './components/DashboardView';
import { LabsView } from './components/LabsView';
import { ProgressView } from './components/ProgressView';
import { QuizzesView } from './components/QuizzesView';
import { ReferenceView, RefTab } from './components/ReferenceView';
import { ALL_MODULES } from './data/curriculum';
import { useProgress } from './hooks/useProgress';
import { AppView, LabId } from './types/curriculum';
import { computeOverallCompletion, getLevelInfo } from './utils/progressLogic';

export default function App() {
  const {
    progress,
    user,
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
  } = useProgress();

  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(ALL_MODULES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(ALL_MODULES[0].lessons[0].id);
  const [selectedLabId, setSelectedLabId] = useState<LabId>('linux-terminal');
  const [quizInitialTab, setQuizInitialTab] = useState<'quiz' | 'exams' | 'puzzles' | 'history'>('quiz');
  const [referenceInitialTab, setReferenceInitialTab] = useState<RefTab>('glossary');
  const [progressInitialTab, setProgressInitialTab] = useState<'overview' | 'studyplan'>('overview');
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const overall = computeOverallCompletion(ALL_MODULES, progress.completedLessons);
  const levelInfo = getLevelInfo(progress.xp);

  const handleOpenLesson = (moduleId: string, lessonId: string) => {
    setSelectedModuleId(moduleId);
    setSelectedLessonId(lessonId);
    setActiveView('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId: LabId) => {
    setSelectedLabId(labId);
    setActiveView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuizzes = (tab: 'quiz' | 'exams' | 'puzzles' | 'history') => {
    setQuizInitialTab(tab);
    setActiveView('quizzes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProgress = (tab: 'overview' | 'studyplan' = 'overview') => {
    setProgressInitialTab(tab);
    setActiveView('progress');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenReference = (tab: RefTab = 'glossary') => {
    setReferenceInitialTab(tab);
    setActiveView('reference');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignIn = () => {
    setAuthNotice(null);
    void signInWithGoogle().catch((err) => {
      setAuthNotice(
        err instanceof Error && err.message.includes('popup-closed')
          ? 'Bạn đã đóng cửa sổ đăng nhập Google.'
          : 'Không thể đăng nhập Google lúc này. Tiến trình vẫn được lưu an toàn trên thiết bị.',
      );
    });
  };

  const handleSignOut = () => {
    void signOutUser().catch(() => {
      setAuthNotice('Không thể đăng xuất lúc này.');
    });
  };

  return (
    <AppShell
      activeView={activeView}
      onSelectView={(view) => {
        setActiveView(view);
        setAuthNotice(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      theme={progress.theme}
      onToggleTheme={toggleTheme}
      overallPercentage={overall.percentage}
      level={levelInfo.level}
      streakDays={progress.streakDays}
      user={user}
      syncStatus={syncStatus}
      onSignIn={handleSignIn}
      onSignOut={handleSignOut}
    >
      {authNotice && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
        >
          {authNotice}
        </div>
      )}

      {activeView === 'dashboard' && (
        <DashboardView
          progress={progress}
          onOpenLesson={handleOpenLesson}
          onOpenLab={handleOpenLab}
          onOpenQuizzes={handleOpenQuizzes}
          onOpenProgress={handleOpenProgress}
        />
      )}

      {activeView === 'curriculum' && (
        <CurriculumView
          selectedModuleId={selectedModuleId}
          selectedLessonId={selectedLessonId}
          onSelectLesson={(moduleId, lessonId) => {
            setSelectedModuleId(moduleId);
            setSelectedLessonId(lessonId);
          }}
          onOpenLab={handleOpenLab}
          progress={progress}
          onToggleLessonComplete={toggleLessonComplete}
          onToggleExerciseComplete={toggleExerciseComplete}
          onToggleBookmark={toggleBookmark}
          onSaveNote={saveLessonNote}
          onSaveAiChat={saveLessonAiChat}
          onClearAiChat={clearLessonAiChat}
          onSaveNotebookLmUrl={saveNotebookLmUrl}
        />
      )}

      {activeView === 'labs' && (
        <LabsView
          selectedLabId={selectedLabId}
          onSelectLab={setSelectedLabId}
          progress={progress}
          onMarkLabComplete={markLabComplete}
          onOpenHomeLabGuide={() => handleOpenReference('homelab')}
        />
      )}

      {activeView === 'quizzes' && (
        <QuizzesView
          key={quizInitialTab}
          initialTab={quizInitialTab}
          progress={progress}
          onRecordQuizAttempt={recordQuizAttempt}
          onRecordOfficialExam={recordOfficialExamAttempt}
          onToggleExamRubricCheck={toggleExamRubricCheck}
          onMarkPuzzleSolved={markPuzzleSolved}
        />
      )}

      {activeView === 'reference' && (
        <ReferenceView
          key={referenceInitialTab}
          initialTab={referenceInitialTab}
          homeLabSteps={progress.homeLabSteps}
          onToggleHomeLabStep={toggleHomeLabStep}
        />
      )}

      {activeView === 'progress' && (
        <ProgressView
          key={progressInitialTab}
          initialTab={progressInitialTab}
          progress={progress}
          user={user}
          syncStatus={syncStatus}
          syncError={syncError}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
          onOpenLesson={handleOpenLesson}
          onSetStudyStatus={setLessonStudyStatus}
          onSaveNote={saveLessonNote}
          onSaveNotebookLmUrl={saveNotebookLmUrl}
          onExportJson={exportProgressJson}
          onImportJson={importProgressJson}
          onResetProgress={resetProgress}
        />
      )}
    </AppShell>
  );
}
