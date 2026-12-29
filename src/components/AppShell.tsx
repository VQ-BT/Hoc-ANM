import { User } from 'firebase/auth';
import {
  BookOpen,
  BookText,
  ClipboardCheck,
  Home,
  LogIn,
  LogOut,
  Moon,
  Shield,
  Sun,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import React from 'react';
import { SyncStatus } from '../hooks/useProgress';
import { AppView, ThemeMode } from '../types/curriculum';
import { OfflineIndicator } from './OfflineIndicator';
import { PWAInstallButton } from './PWAInstallButton';

interface AppShellProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  overallPercentage: number;
  level: number;
  streakDays: number;
  user: User | null;
  syncStatus: SyncStatus;
  onSignIn: () => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppView; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Tổng quan', shortLabel: 'Tổng quan', icon: Home },
  { id: 'curriculum', label: 'Giáo trình', shortLabel: 'Giáo trình', icon: BookOpen },
  { id: 'labs', label: 'Thực hành Lab', shortLabel: 'Lab', icon: Terminal },
  { id: 'quizzes', label: 'Bài tập & Câu đố', shortLabel: 'Kiểm tra', icon: ClipboardCheck },
  { id: 'reference', label: 'Tra cứu & PDF', shortLabel: 'Tra cứu', icon: BookText },
  { id: 'progress', label: 'Tiến trình & Đồng bộ', shortLabel: 'Tiến trình', icon: TrendingUp },
];

const MOBILE_NAV_ITEMS = NAV_ITEMS.slice(0, 5);

export function AppShell({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  overallPercentage,
  level,
  streakDays,
  user,
  syncStatus,
  onSignIn,
  onSignOut,
  children,
}: AppShellProps) {
  const activeLabel = NAV_ITEMS.find((item) => item.id === activeView)?.label || 'CyberPath';

  const syncLabel =
    syncStatus === 'synced'
      ? 'Đã đồng bộ'
      : syncStatus === 'syncing'
        ? 'Đang đồng bộ'
        : syncStatus === 'error'
          ? 'Lỗi đồng bộ'
          : 'Lưu trên máy';

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-slate-900 dark:bg-[#0B1120] dark:text-slate-100 lg:flex">
      {/* Desktop & iPad Landscape Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white dark:lg:border-slate-800 dark:lg:bg-slate-900 lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F2942] text-white">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-base font-bold leading-tight text-slate-900 dark:text-white truncate">
              CyberPath
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
              Giáo trình 6 tháng · 158 tiết
            </p>
          </div>
        </div>

        <nav aria-label="Điều hướng chính" className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Tiến độ khóa học</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                {overallPercentage}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Cấp {level} · Chuỗi {streakDays} ngày
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="truncate">{syncLabel}</span>
            {user ? (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Đăng xuất
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:text-[#1E40AF] dark:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Đồng bộ
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2942] text-white lg:hidden">
              <Shield className="h-4 w-4" aria-hidden="true" />
            </div>
            <h1 className="font-display text-base font-bold text-slate-900 truncate dark:text-white">
              {activeLabel}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />

            <button
              type="button"
              onClick={() => onSelectView('progress')}
              aria-label="Mở tiến trình và tài khoản"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-mono tabular-nums">{overallPercentage}%</span>
            </button>

            {user ? (
              <button
                type="button"
                onClick={() => onSelectView('progress')}
                className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="max-w-[140px] truncate">{user.displayName || user.email}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Đăng nhập Google
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Moon className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Compact Mobile & iPad Portrait Bottom Navigation */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm pb-safe lg:hidden dark:border-slate-800 dark:bg-slate-900/95"
      >
        <div className="grid grid-cols-5">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1D4ED8] dark:text-blue-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap truncate max-w-full">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator />
    </div>
  );
}
