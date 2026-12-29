import {
  CheckSquare,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Search,
  Square,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PDF_STUDY_PLAN_URL, STUDY_PLAN_ENTRIES } from '../data/studyPlanData';
import { StudyPlanEntry, StudyStatus, UserProgressState } from '../types/curriculum';
import { computeStudyPlanStats } from '../utils/progressLogic';

interface StudyPlanSectionProps {
  progress: UserProgressState;
  onSetStudyStatus: (lessonId: string, status: StudyStatus) => void;
  onSaveNote: (lessonId: string, content: string) => void;
  onOpenLesson: (moduleId: string, lessonId: string) => void;
}

function formatDateShort(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
}

function getEntryStatus(entry: StudyPlanEntry, progress: UserProgressState): StudyStatus {
  if (progress.completedLessons.includes(entry.lessonId)) return 'completed';
  if (progress.inProgressLessons.includes(entry.lessonId)) return 'in_progress';
  return 'not_started';
}

function getStatusLabel(status: StudyStatus): string {
  if (status === 'completed') return 'Hoàn thành';
  if (status === 'in_progress') return 'Đang học';
  return 'Chưa học';
}

export function StudyPlanSection({
  progress,
  onSetStudyStatus,
  onSaveNote,
  onOpenLesson,
}: StudyPlanSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [partFilter, setPartFilter] = useState<'all' | '1' | '2'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | StudyStatus | 'review'>('all');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [csvNotice, setCsvNotice] = useState<string | null>(null);

  const stats = useMemo(
    () =>
      computeStudyPlanStats(
        STUDY_PLAN_ENTRIES,
        progress.completedLessons,
        progress.inProgressLessons,
      ),
    [progress.completedLessons, progress.inProgressLessons],
  );

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDY_PLAN_ENTRIES.filter((entry) => {
      if (partFilter !== 'all' && String(entry.part) !== partFilter) return false;
      const st = getEntryStatus(entry, progress);
      if (statusFilter === 'review' && !entry.isReviewExam) return false;
      if (statusFilter !== 'all' && statusFilter !== 'review' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.moduleLabel.toLowerCase().includes(q) ||
        entry.resources.toLowerCase().includes(q) ||
        (progress.lessonNotes[entry.lessonId] || '').toLowerCase().includes(q)
      );
    });
  }, [searchQuery, partFilter, statusFilter, progress]);

  const handleExportCsv = () => {
    const headers = [
      'STT',
      'Phần học',
      'Môn học',
      'Bài học',
      'Số tiết',
      'Ngày bắt đầu',
      'Ngày kết thúc',
      'Trạng thái',
      'Hoàn thành',
      'Nguồn tài liệu tham khảo',
      'Ghi chú cá nhân',
    ];
    const rows = STUDY_PLAN_ENTRIES.map((e) => {
      const st = getEntryStatus(e, progress);
      return [
        e.stt,
        `Phần ${e.part}`,
        e.moduleLabel,
        e.title,
        e.periods,
        e.startDate,
        e.endDate,
        getStatusLabel(st),
        st === 'completed' ? 'X' : '',
        e.resources,
        progress.lessonNotes[e.lessonId] || '',
      ]
        .map(escapeCsvCell)
        .join(',');
    });
    const csvContent = `\uFEFF${headers.map(escapeCsvCell).join(',')}\n${rows.join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ke-hoach-hoc-an-ninh-mang-6-thang-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setCsvNotice('Đã xuất bảng kế hoạch 32 bài học ra tệp CSV (hỗ trợ tiếng Việt trên Excel).');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8] dark:bg-blue-950/60 dark:text-blue-300">
              <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Kế hoạch học An ninh mạng 6 tháng (02/01/2027 – 30/06/2027)
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Bám sát lịch Excel 32 bài học, 158 tiết. Chọn trạng thái học tập để tự động tính tiến độ và đồng bộ ghi chú cá nhân.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Xuất CSV</span>
            </button>
            <a
              href={PDF_STUDY_PLAN_URL}
              download="Ke_Hoach_Hoc_An_Ninh_Mang_6_Thang.pdf"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Tải PDF gốc</span>
            </a>
          </div>
        </div>

        {csvNotice && (
          <p role="status" className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {csvNotice}
          </p>
        )}

        {/* KPI summary matching spreadsheet */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Tổng số bài</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
              {stats.totalLessons}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Tổng số tiết</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
              {stats.totalPeriods}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <p className="text-[11px] font-medium text-emerald-800 dark:text-emerald-300">Hoàn thành</p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-900 tabular-nums dark:text-emerald-200">
              {stats.completedCount}
            </p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3 dark:border-blue-900/50 dark:bg-blue-950/30">
            <p className="text-[11px] font-medium text-blue-800 dark:text-blue-300">Đang học</p>
            <p className="mt-1 font-mono text-xl font-bold text-blue-900 tabular-nums dark:text-blue-200">
              {stats.inProgressCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Số tiết đã học</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
              {stats.completedPeriods}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Tỷ lệ hoàn thành</p>
            <p className="mt-1 font-mono text-xl font-bold text-[#1D4ED8] tabular-nums dark:text-blue-300">
              {stats.completionPercentage}%
            </p>
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
            style={{ width: `${Math.min(100, stats.completionPercentage)}%` }}
          />
        </div>
      </section>

      {/* Filters */}
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài học, môn học, tài liệu tham khảo..."
            aria-label="Tìm kiếm trong kế hoạch học tập"
            className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Lọc theo phần học"
            value={partFilter}
            onChange={(e) => setPartFilter(e.target.value as typeof partFilter)}
            className="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">Tất cả các phần</option>
            <option value="1">Phần 1: Nền tảng (Môn 1–5)</option>
            <option value="2">Phần 2: Thực chiến (Môn 6–8)</option>
          </select>

          <select
            aria-label="Lọc theo trạng thái học tập"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-800 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="not_started">Chưa học ({stats.notStartedCount})</option>
            <option value="in_progress">Đang học ({stats.inProgressCount})</option>
            <option value="completed">Hoàn thành ({stats.completedCount})</option>
            <option value="review">Ôn tập & Kiểm tra (8 bài)</option>
          </select>
        </div>
      </section>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-3.5 w-3.5 rounded-sm border border-amber-300 bg-amber-100 dark:border-amber-700 dark:bg-amber-900/50"
            aria-hidden="true"
          />
          <span>Dòng màu vàng: Ôn tập & Kiểm tra cuối môn / cuối khóa</span>
        </div>
        <span className="tabular-nums">
          Hiển thị {filteredEntries.length}/{STUDY_PLAN_ENTRIES.length} bài học
        </span>
      </div>

      {/* Spreadsheet Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-left text-xs">
            <thead className="bg-[#0F2942] text-white">
              <tr>
                <th className="w-12 px-3 py-3 text-center font-semibold whitespace-nowrap">STT</th>
                <th className="min-w-[165px] px-3 py-3 font-semibold whitespace-nowrap">Môn học</th>
                <th className="min-w-[230px] px-3 py-3 font-semibold">Bài học</th>
                <th className="w-14 px-2 py-3 text-center font-semibold whitespace-nowrap">Tiết</th>
                <th className="min-w-[116px] px-3 py-3 font-semibold whitespace-nowrap">Thời gian</th>
                <th className="min-w-[152px] px-3 py-3 font-semibold whitespace-nowrap">Trạng thái</th>
                <th className="w-14 px-2 py-3 text-center font-semibold whitespace-nowrap">Xong</th>
                <th className="min-w-[200px] px-3 py-3 font-semibold">Tài liệu tham khảo</th>
                <th className="min-w-[170px] px-3 py-3 font-semibold">Ghi chú cá nhân</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredEntries.map((entry) => {
                const status = getEntryStatus(entry, progress);
                const isDone = status === 'completed';
                const noteValue = progress.lessonNotes[entry.lessonId] || '';
                const isEditingNote = editingNoteId === entry.lessonId;

                const rowClass = entry.isReviewExam
                  ? 'bg-amber-50/70 hover:bg-amber-100/60 dark:bg-amber-950/20 dark:hover:bg-amber-950/35'
                  : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40';

                return (
                  <tr key={entry.stt} className={rowClass}>
                    <td className="px-3 py-2.5 text-center font-mono text-slate-500 tabular-nums dark:text-slate-400">
                      {entry.stt}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Phần {entry.part}
                      </span>
                      <span className="block text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        {entry.moduleLabel}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(entry.moduleId, entry.lessonId)}
                        className="text-left font-medium leading-snug text-slate-900 hover:text-[#1D4ED8] hover:underline dark:text-slate-100 dark:hover:text-blue-400 cursor-pointer"
                      >
                        {entry.title}
                      </button>
                    </td>
                    <td className="px-2 py-2.5 text-center font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                      {entry.periods}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-slate-600 whitespace-nowrap tabular-nums dark:text-slate-400">
                      {formatDateShort(entry.startDate)}
                      <span className="block text-slate-400 dark:text-slate-500">
                        → {formatDateShort(entry.endDate)}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <select
                        aria-label={`Trạng thái học của ${entry.title}`}
                        value={status}
                        onChange={(e) =>
                          onSetStudyStatus(entry.lessonId, e.target.value as StudyStatus)
                        }
                        className={`min-h-[36px] min-w-[126px] w-full whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium focus:outline-none cursor-pointer ${
                          status === 'completed'
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : status === 'in_progress'
                              ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                              : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                        }`}
                      >
                        <option value="not_started">Chưa học</option>
                        <option value="in_progress">Đang học</option>
                        <option value="completed">Hoàn thành</option>
                      </select>
                    </td>
                    <td className="px-2 py-2.5 text-center">
                      <button
                        type="button"
                        aria-label={isDone ? `Bỏ đánh dấu ${entry.title}` : `Đánh dấu xong ${entry.title}`}
                        aria-pressed={isDone}
                        onClick={() =>
                          onSetStudyStatus(entry.lessonId, isDone ? 'not_started' : 'completed')
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:bg-slate-700/60 cursor-pointer"
                      >
                        {isDone ? (
                          <CheckSquare className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Square className="h-4.5 w-4.5" />
                        )}
                      </button>
                    </td>
                    <td className="px-3 py-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {entry.resources}
                    </td>
                    <td className="px-3 py-2.5">
                      {isEditingNote ? (
                        <textarea
                          rows={2}
                          autoFocus
                          value={noteValue}
                          onChange={(e) => onSaveNote(entry.lessonId, e.target.value)}
                          onBlur={() => setEditingNoteId(null)}
                          placeholder="Ghi chú cá nhân..."
                          aria-label={`Ghi chú cho ${entry.title}`}
                          className="w-full rounded-lg border border-[#1D4ED8] bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none dark:border-blue-500 dark:bg-slate-950 dark:text-slate-100"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setEditingNoteId(entry.lessonId)}
                          className="w-full min-h-[34px] rounded-lg border border-dashed border-slate-300 px-2 py-1 text-left text-[11px] text-slate-600 hover:border-[#1D4ED8] hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:border-blue-500 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {noteValue.trim() ? (
                            <span className="line-clamp-2">{noteValue}</span>
                          ) : (
                            <span className="italic opacity-70">+ Thêm ghi chú</span>
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-100 font-bold text-slate-900 dark:bg-slate-800 dark:text-white">
                <td className="px-3 py-3 text-center" colSpan={2}>
                  TỔNG
                </td>
                <td className="px-3 py-3">32 bài học & kiểm tra</td>
                <td className="px-2 py-3 text-center font-mono tabular-nums">
                  {stats.totalPeriods}
                </td>
                <td className="px-3 py-3 font-mono text-[11px] whitespace-nowrap">
                  02/01 – 30/06/2027
                </td>
                <td className="px-3 py-3 font-mono text-[11px] tabular-nums" colSpan={2}>
                  {stats.completedCount} / {stats.totalLessons} ({stats.completionPercentage}%)
                </td>
                <td className="px-3 py-3 text-[11px] font-medium text-slate-600 dark:text-slate-300" colSpan={2}>
                  {stats.completedPeriods}/{stats.totalPeriods} tiết đã hoàn thành
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
