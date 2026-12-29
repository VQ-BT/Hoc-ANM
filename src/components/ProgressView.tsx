import { User } from 'firebase/auth';
import {
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  LogIn,
  LogOut,
  RotateCcw,
  TrendingUp,
  Upload,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { ALL_MODULES, LAB_DEFINITIONS } from '../data/curriculum';
import { SyncStatus } from '../hooks/useProgress';
import { StudyStatus, UserProgressState } from '../types/curriculum';
import {
  computeModuleCompletion,
  computeOverallCompletion,
  getLevelInfo,
} from '../utils/progressLogic';
import {
  isValidNotebookLmUrl,
  normalizeNotebookLmUrl,
  NOTEBOOKLM_HOME_URL,
} from '../utils/researchLogic';
import { StudyPlanSection } from './StudyPlanSection';

interface ProgressViewProps {
  initialTab?: 'overview' | 'studyplan';
  progress: UserProgressState;
  user: User | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenLesson: (moduleId: string, lessonId: string) => void;
  onSetStudyStatus: (lessonId: string, status: StudyStatus) => void;
  onSaveNote: (lessonId: string, content: string) => void;
  onSaveNotebookLmUrl: (url: string) => boolean;
  onExportJson: () => string;
  onImportJson: (raw: string) => { ok: boolean; message: string };
  onResetProgress: () => void;
}

export function ProgressView({
  initialTab = 'overview',
  progress,
  user,
  syncStatus,
  syncError,
  onSignIn,
  onSignOut,
  onOpenLesson,
  onSetStudyStatus,
  onSaveNote,
  onSaveNotebookLmUrl,
  onExportJson,
  onImportJson,
  onResetProgress,
}: ProgressViewProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'studyplan'>(initialTab);
  const overall = computeOverallCompletion(ALL_MODULES, progress.completedLessons);
  const levelInfo = getLevelInfo(progress.xp);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [notebookDraft, setNotebookDraft] = useState(progress.notebookLmUrl || '');
  const [notebookFeedback, setNotebookFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setNotebookDraft(progress.notebookLmUrl || '');
  }, [progress.notebookLmUrl]);

  const safeNotebookUrl =
    normalizeNotebookLmUrl(progress.notebookLmUrl || '') || NOTEBOOKLM_HOME_URL;

  const allLessonsMap = new Map<string, { moduleId: string; code: string; title: string }>();
  for (const m of ALL_MODULES) {
    for (const l of m.lessons) {
      allLessonsMap.set(l.id, { moduleId: m.id, code: l.lessonCode, title: l.title });
    }
  }

  const savedNotesEntries = Object.entries(progress.lessonNotes).filter(
    ([, content]) => content.trim().length > 0,
  );

  const handleDownloadBackup = () => {
    const json = onExportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cyberpath-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ ok: true, text: 'Đã tải xuống tệp sao lưu JSON tiến trình học tập.' });
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportJson(String(reader.result || ''));
      setFeedback({ ok: result.ok, text: result.message });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'overview', label: 'Tổng quan & Đồng bộ', icon: TrendingUp },
            { id: 'studyplan', label: 'Kế hoạch 6 tháng (32 bài)', icon: FileSpreadsheet },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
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

      {activeTab === 'studyplan' && (
        <StudyPlanSection
          progress={progress}
          onSetStudyStatus={onSetStudyStatus}
          onSaveNote={onSaveNote}
          onOpenLesson={onOpenLesson}
        />
      )}

      {activeTab === 'overview' && (
      <div className="space-y-6">
      {/* Cloud Sync & Account Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {user ? (
                <Cloud className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
              ) : (
                <CloudOff className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {user
                  ? `Đang đồng bộ: ${user.displayName || user.email}`
                  : 'Chế độ lưu trữ trên thiết bị'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {user
                  ? syncStatus === 'synced'
                    ? 'Tiến trình, điểm kiểm tra và ghi chú đã được đồng bộ lên đám mây.'
                    : syncStatus === 'syncing'
                      ? 'Đang đồng bộ dữ liệu...'
                      : syncStatus === 'error'
                        ? syncError || 'Không thể đồng bộ lúc này. Dữ liệu vẫn an toàn trên máy.'
                        : 'Sẵn sàng đồng bộ giữa iPad, Android và Windows 11.'
                  : 'Đăng nhập Google để tự động đồng bộ tiến trình học tập giữa iPad, Android và Windows 11.'}
              </p>
            </div>
          </div>

          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Đăng xuất</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Đăng nhập Google để đồng bộ</span>
            </button>
          )}
        </div>
      </section>

      {/* Google NotebookLM Settings Card */}
      <section className="rounded-2xl border border-teal-200 bg-white p-6 dark:border-teal-900/60 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
              <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Google NotebookLM — Sổ ghi chú "Học An ninh mạng"
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Dán đường dẫn sổ ghi chú NotebookLM của bạn để nút "Mở NotebookLM" trong từng bài học trỏ thẳng đến đúng sổ tay (đồng bộ theo tài khoản).
              </p>
            </div>
          </div>
          <a
            href={safeNotebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap shrink-0"
          >
            <span>Mở sổ NotebookLM</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = notebookDraft.trim();
            if (!isValidNotebookLmUrl(trimmed)) {
              setNotebookFeedback({
                ok: false,
                text: 'Liên kết không hợp lệ. Vui lòng nhập địa chỉ bắt đầu bằng https://notebooklm.google.com/...',
              });
              return;
            }
            const ok = onSaveNotebookLmUrl(trimmed);
            setNotebookFeedback(
              ok
                ? {
                    ok: true,
                    text: trimmed
                      ? 'Đã lưu liên kết Google NotebookLM.'
                      : 'Đã xóa liên kết tùy chỉnh, sẽ mở trang chủ NotebookLM.',
                  }
                : { ok: false, text: 'Không thể lưu liên kết này.' },
            );
          }}
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <label htmlFor="settings-notebooklm-url" className="sr-only">
            Liên kết Google NotebookLM
          </label>
          <input
            id="settings-notebooklm-url"
            type="url"
            value={notebookDraft}
            onChange={(e) => {
              setNotebookDraft(e.target.value);
              if (notebookFeedback) setNotebookFeedback(null);
            }}
            placeholder="https://notebooklm.google.com/notebook/..."
            className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-[#0F2942] px-4 text-xs font-semibold text-white hover:bg-[#173A5B] whitespace-nowrap cursor-pointer"
            >
              Lưu liên kết
            </button>
            {progress.notebookLmUrl && (
              <button
                type="button"
                onClick={() => {
                  setNotebookDraft('');
                  onSaveNotebookLmUrl('');
                  setNotebookFeedback({ ok: true, text: 'Đã xóa liên kết NotebookLM.' });
                }}
                className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Xóa
              </button>
            )}
          </div>
        </form>
        {notebookFeedback && (
          <p
            role={notebookFeedback.ok ? 'status' : 'alert'}
            className={`mt-2 text-xs font-medium ${
              notebookFeedback.ok
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {notebookFeedback.text}
          </p>
        )}
      </section>

      {/* Level & Summary Metrics */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Cấp độ hiện tại</p>
          <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Cấp {levelInfo.level} · {levelInfo.title}
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-[#1D4ED8]"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] font-mono text-slate-500 tabular-nums dark:text-slate-400">
            {levelInfo.currentLevelXp}/{levelInfo.nextLevelXp} XP lên cấp kế tiếp
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hoàn thành bài học</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {overall.completed}/{overall.total}{' '}
            <span className="font-sans text-sm font-medium text-slate-500 dark:text-slate-400">
              ({overall.percentage}%)
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Bài tập tự kiểm tra: {progress.completedExercises.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Thực hành Lab</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {progress.completedLabs.length}/{LAB_DEFINITIONS.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Câu đố đã giải: {progress.solvedPuzzles.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Chuỗi ngày học</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {progress.streakDays}{' '}
            <span className="font-sans text-sm font-medium text-slate-500 dark:text-slate-400">
              ngày
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Tổng điểm: {progress.xp} XP
          </p>
        </div>
      </section>

      {/* Per-module Progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Tiến độ theo từng môn học
        </h3>
        <div className="mt-4 space-y-3.5">
          {ALL_MODULES.map((mod) => {
            const stat = computeModuleCompletion(mod, progress.completedLessons);
            return (
              <div key={mod.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Môn {mod.number}: {mod.shortTitle}
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                    {stat.completed}/{stat.total} · {stat.percentage}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      mod.part === 1 ? 'bg-[#1D4ED8]' : 'bg-[#0F766E]'
                    }`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bookmarks & Notes */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Bài học đã đánh dấu ({progress.bookmarkedLessons.length})
            </h3>
          </div>
          {progress.bookmarkedLessons.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Chưa có bài học nào được đánh dấu. Nhấn "Đánh dấu" trong bài đọc để lưu lại.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {progress.bookmarkedLessons.map((id) => {
                const info = allLessonsMap.get(id);
                if (!info) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onOpenLesson(info.moduleId, id)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-left text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <span className="truncate">
                      {info.code}: {info.title}
                    </span>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Ghi chú đã lưu ({savedNotesEntries.length})
            </h3>
          </div>
          {savedNotesEntries.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Bạn chưa viết ghi chú cho bài học nào.
            </p>
          ) : (
            <div className="mt-3 space-y-2.5 max-h-64 overflow-y-auto">
              {savedNotesEntries.map(([lessonId, note]) => {
                const info = allLessonsMap.get(lessonId);
                return (
                  <button
                    key={lessonId}
                    type="button"
                    onClick={() => info && onOpenLesson(info.moduleId, lessonId)}
                    className="block w-full rounded-xl border border-slate-200 p-3 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {info ? `${info.code}: ${info.title}` : lessonId}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {note}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Export / Import / Reset */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Sao lưu & Quản lý dữ liệu cục bộ
        </h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Xuất sao lưu JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Nhập sao lưu JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileImport}
            className="sr-only"
          />

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Đặt lại tiến trình</span>
          </button>
        </div>

        {feedback && (
          <p
            role="status"
            className={`mt-3 text-xs font-medium ${
              feedback.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {feedback.text}
          </p>
        )}

        {confirmReset && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-confirm-title"
            className="mt-4 rounded-xl border border-rose-300 bg-rose-50 p-4 dark:border-rose-800 dark:bg-rose-950/40"
          >
            <p
              id="reset-confirm-title"
              className="text-sm font-semibold text-rose-900 dark:text-rose-200"
            >
              Bạn chắc chắn muốn xóa toàn bộ tiến trình học tập?
            </p>
            <p className="mt-1 text-xs text-rose-800 dark:text-rose-300">
              Hành động này sẽ đặt lại bài học, điểm XP và bài tập đã đánh dấu. Nên xuất sao lưu JSON trước.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setFeedback({ ok: true, text: 'Đã đặt lại toàn bộ tiến trình học tập.' });
                }}
                className="min-h-[40px] rounded-lg bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                Xác nhận đặt lại
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
              >
                Hủy
              </button>
            </div>
          </div>
        )}
      </section>
      </div>
      )}
    </div>
  );
}
