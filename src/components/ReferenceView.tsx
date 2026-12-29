import {
  AlertTriangle,
  BookText,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Search,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PDF_CURRICULUM_URL } from '../data/curriculum';
import { HOME_LAB_GUIDES, PDF_HOME_LAB_URL } from '../data/homeLabGuides';
import { PDF_EXAM_BANK_URL } from '../data/moduleExams';
import {
  CASE_STUDIES,
  CHEAT_SHEET,
  GLOSSARY_ENTRIES,
  HOME_LAB_VMS,
} from '../data/referenceData';
import { PDF_STUDY_PLAN_URL } from '../data/studyPlanData';

export type RefTab = 'glossary' | 'cases' | 'cheatsheet' | 'homelab' | 'pdf';

interface PdfDocEntry {
  id: string;
  title: string;
  filename: string;
  pagesLabel: string;
  description: string;
  url: string;
}

const PDF_LIBRARY: PdfDocEntry[] = [
  {
    id: 'curriculum',
    title: 'Giáo trình An ninh mạng 6 tháng',
    filename: 'Giao_Trinh_An_Ninh_Mang_6_Thang_202_Trang.pdf',
    pagesLabel: '202 trang · Giáo trình chính',
    description: 'Toàn bộ 2 phần, 8 môn học, 158 tiết lý thuyết, bảng đối chiếu và phụ lục A–F.',
    url: PDF_CURRICULUM_URL,
  },
  {
    id: 'homelab',
    title: 'Phụ lục Thực hành Step-by-Step Home Lab',
    filename: 'Phu_Luc_Thuc_Hanh_Step_By_Step_Home_Lab.pdf',
    pagesLabel: '3 trang · Thực hành cầm tay',
    description: 'Hướng dẫn dựng VirtualBox, Kali, Metasploitable 2, Nmap, Burp Suite, Wazuh 5.0.0 & Suricata.',
    url: PDF_HOME_LAB_URL,
  },
  {
    id: 'studyplan',
    title: 'Kế hoạch Học An ninh mạng 6 tháng',
    filename: 'Ke_Hoach_Hoc_An_Ninh_Mang_6_Thang.pdf',
    pagesLabel: '2 trang · Lịch trình 32 bài',
    description: 'Bảng tiến độ từ 02/01/2027 đến 30/06/2027 kèm nguồn tài liệu tham khảo từng bài.',
    url: PDF_STUDY_PLAN_URL,
  },
  {
    id: 'exams',
    title: 'Bộ đề Kiểm tra & Đáp án 8 Môn',
    filename: 'Bo_De_Kiem_Tra_Va_Dap_An_8_Mon.pdf',
    pagesLabel: '7 trang · Đề thi & Thang điểm',
    description: '8 đề kiểm tra cuối môn & cuối khóa gồm trắc nghiệm (5đ) + thực hành (5đ) và giải thích chi tiết.',
    url: PDF_EXAM_BANK_URL,
  },
];

interface ReferenceViewProps {
  initialTab?: RefTab;
  homeLabSteps: string[];
  onToggleHomeLabStep: (stepId: string) => void;
}

const CERT_ROADMAP = [
  {
    track: 'Blue Team / SOC / DFIR',
    starter: 'CompTIA Security+, Blue Team Level 1 (BTL1)',
    advanced: 'CompTIA CySA+, CCD (Certified CyberDefender)',
    platforms: 'TryHackMe SOC Level 1/2, CyberDefenders, LetsDefend',
  },
  {
    track: 'Web Pentester / AppSec',
    starter: 'PortSwigger BSCP, INE eJPT',
    advanced: 'OSCP, PortSwigger BSCP, OSWE',
    platforms: 'PortSwigger Web Security Academy, Hack The Box',
  },
  {
    track: 'Red Team / AD Infrastructure',
    starter: 'TCM PNPT, Altered Security CRTP',
    advanced: 'OSCP, CRTO (Red Team Ops)',
    platforms: 'Active Directory Home Lab, Hack The Box Pro Labs',
  },
];

export function ReferenceView({
  initialTab = 'glossary',
  homeLabSteps,
  onToggleHomeLabStep,
}: ReferenceViewProps) {
  const [activeTab, setActiveTab] = useState<RefTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<'all' | 'A-D' | 'E-N' | 'O-Z'>('all');
  const [selectedGuideId, setSelectedGuideId] = useState<string>(HOME_LAB_GUIDES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedPdfId, setSelectedPdfId] = useState<string>(PDF_LIBRARY[0].id);

  const totalGuideSteps = useMemo(
    () => HOME_LAB_GUIDES.reduce((sum, g) => sum + g.steps.length, 0),
    [],
  );
  const completedGuideSteps = useMemo(() => {
    const validIds = new Set(HOME_LAB_GUIDES.flatMap((g) => g.steps.map((s) => s.id)));
    return homeLabSteps.filter((id) => validIds.has(id)).length;
  }, [homeLabSteps]);

  const activeGuide =
    HOME_LAB_GUIDES.find((g) => g.id === selectedGuideId) || HOME_LAB_GUIDES[0];
  const activePdf = PDF_LIBRARY.find((p) => p.id === selectedPdfId) || PDF_LIBRARY[0];

  const markCopied = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const fallbackCopyText = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore copy fallback failure in restricted sandboxes
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleCopyCommand = (key: string, text: string) => {
    const clean = text.trim();
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      void navigator.clipboard
        .writeText(clean)
        .then(() => markCopied(key))
        .catch(() => {
          fallbackCopyText(clean);
          markCopied(key);
        });
    } else {
      fallbackCopyText(clean);
      markCopied(key);
    }
  };

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (groupFilter !== 'all' && entry.group !== groupFilter) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) || entry.definition.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, groupFilter]);

  return (
    <div className="space-y-6">
      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'glossary', label: 'Từ điển thuật ngữ', icon: BookText },
            { id: 'cases', label: '8 Case Studies', icon: ShieldCheck },
            { id: 'cheatsheet', label: 'Bảng lệnh & Chứng chỉ', icon: Terminal },
            { id: 'homelab', label: 'Home Lab Step-by-Step', icon: Server },
            { id: 'pdf', label: 'Tài liệu PDF gốc (4 file)', icon: FileText },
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

      {/* Glossary */}
      {activeTab === 'glossary' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm thuật ngữ (ví dụ: Kerberoasting, OWASP, NTLM Relay...)"
                aria-label="Tìm kiếm thuật ngữ an ninh mạng"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {(['all', 'A-D', 'E-N', 'O-Z'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroupFilter(g)}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    groupFilter === g
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {g === 'all' ? 'Tất cả' : g}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Hiển thị {filteredGlossary.length}/{GLOSSARY_ENTRIES.length} thuật ngữ (Phụ lục B)
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGlossary.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.term}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-400">{item.group}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Case Studies */}
      {activeTab === 'cases' && (
        <div className="space-y-4">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {cs.title}
              </h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3 text-xs leading-relaxed">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <p className="font-bold text-slate-900 dark:text-white">Bối cảnh</p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{cs.context}</p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
                  <p className="font-bold text-rose-900 dark:text-rose-300">Nguyên nhân gốc</p>
                  <p className="mt-1 text-rose-950/90 dark:text-rose-100/80">{cs.rootCause}</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                  <p className="font-bold text-emerald-900 dark:text-emerald-300">Bài học thực chiến</p>
                  <p className="mt-1 text-emerald-950/90 dark:text-emerald-100/80">{cs.lessonLearned}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                <strong>Câu hỏi thảo luận:</strong> {cs.discussionQuestion}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Cheat Sheet & Certifications */}
      {activeTab === 'cheatsheet' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Bảng tổng hợp lệnh thực hành (Phụ lục D)
            </h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#0F2942] text-white">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Nhóm công cụ</th>
                    <th className="px-4 py-2.5 font-semibold">Lệnh tiêu biểu</th>
                    <th className="px-4 py-2.5 font-semibold">Công dụng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {CHEAT_SHEET.map((row) => (
                    <tr key={row.group}>
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                        {row.group}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#1D4ED8] dark:text-blue-300">
                        {row.command}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Lộ trình Chứng chỉ Quốc tế sau 6 tháng
            </h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Nhánh nghề nghiệp</th>
                    <th className="px-4 py-2.5 font-semibold">Khởi đầu (Tháng 7–9)</th>
                    <th className="px-4 py-2.5 font-semibold">Nâng cao (Năm 2)</th>
                    <th className="px-4 py-2.5 font-semibold">Nền tảng luyện tập</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {CERT_ROADMAP.map((item) => (
                    <tr key={item.track}>
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                        {item.track}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{item.starter}</td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{item.advanced}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">{item.platforms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Home Lab VMs + Step-by-Step Interactive Guides */}
      {activeTab === 'homelab' && (
        <div className="space-y-6">
          {/* Mandatory Safety Banner */}
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-4 text-xs leading-relaxed text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <div>
              <p className="font-bold">CẢNH BÁO AN TOÀN & PHÁP LÝ BẮT BUỘC</p>
              <p className="mt-0.5">
                Toàn bộ các bài thực hành dưới đây chỉ được phép chạy bên trong mạng ảo cô lập{' '}
                <strong className="font-mono">Host-Only (192.168.56.0/24)</strong> trên máy tính cá
                nhân hoặc trên các nền tảng hợp pháp (TryHackMe, PortSwigger, Coddy Tech). Tuyệt đối
                không quét hay khai thác nhằm vào IP công cộng hoặc hệ thống không được cấp phép.
              </p>
            </div>
          </div>

          {/* Interactive 5-Lab Step-by-Step Guide */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Hướng dẫn Step-by-Step Dựng Home Lab & Thực chiến (5 Lab)
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  Tiến độ tự dựng Lab: <strong>{completedGuideSteps}/{totalGuideSteps}</strong> bước
                  đã đánh dấu hoàn thành (tự động lưu tiến trình).
                </p>
              </div>
              <a
                href={PDF_HOME_LAB_URL}
                download="Phu_Luc_Thuc_Hanh_Step_By_Step_Home_Lab.pdf"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Tải Phụ lục PDF</span>
              </a>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {HOME_LAB_GUIDES.map((guide) => {
                const active = guide.id === activeGuide.id;
                const doneCount = guide.steps.filter((s) => homeLabSteps.includes(s.id)).length;
                const allDone = doneCount === guide.steps.length;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setSelectedGuideId(guide.id)}
                    className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] dark:border-blue-500 dark:bg-blue-950/60'
                        : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-bold ${
                          active ? 'text-[#1D4ED8] dark:text-blue-300' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {guide.code}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          allDone ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {doneCount}/{guide.steps.length}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                      {guide.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#0F766E] dark:text-teal-400">
                    {activeGuide.code} · Áp dụng: {activeGuide.appliesTo}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {activeGuide.title}
                  </h4>
                  {activeGuide.requirements && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Yêu cầu: {activeGuide.requirements}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {activeGuide.steps.map((step) => {
                  const checked = homeLabSteps.includes(step.id);
                  const isCopied = copiedKey === step.id;
                  return (
                    <div
                      key={step.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        checked
                          ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800/70 dark:bg-emerald-950/25'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleHomeLabStep(step.id)}
                          className="mt-1 h-4.5 w-4.5 rounded border-slate-300 accent-emerald-600"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-blue-400">
                              Bước {step.stepNumber}
                            </span>
                            <span
                              className={`text-sm font-semibold ${
                                checked
                                  ? 'text-emerald-900 line-through decoration-emerald-500/60 dark:text-emerald-200'
                                  : 'text-slate-900 dark:text-white'
                              }`}
                            >
                              {step.title}
                            </span>
                            {checked && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {step.description}
                          </p>
                        </div>
                      </label>

                      {step.command && (
                        <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                          <div className="flex items-center justify-between border-b border-slate-800 px-3 py-1.5 text-[11px] text-slate-300">
                            <span className="font-medium">{step.commandLabel || 'Câu lệnh'}</span>
                            <button
                              type="button"
                              onClick={() => handleCopyCommand(step.id, step.command || '')}
                              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                  <span className="text-emerald-400">Đã sao chép</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Sao chép</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="overflow-x-auto p-3 font-mono text-xs text-slate-100">
                            <code>{step.command}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeGuide.commandsBlock && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                  <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2 text-xs text-slate-300">
                    <span className="font-semibold">{activeGuide.commandsBlock.label}</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyCommand(
                          `${activeGuide.id}-block`,
                          activeGuide.commandsBlock?.code || '',
                        )
                      }
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
                    >
                      {copiedKey === `${activeGuide.id}-block` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sao chép tất cả</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{activeGuide.commandsBlock.code}</code>
                  </pre>
                </div>
              )}
            </div>
          </section>

          {/* VM Allocation Table (Appendix C) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Kiến trúc Home Lab cô lập trên dải 192.168.56.0/24 (Phụ lục C)
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
              Quy tắc 3 KHÔNG: KHÔNG gắn card Bridged cho máy ảo có lỗ hổng · KHÔNG lưu mật khẩu cá
              nhân trong VM Lab · KHÔNG quên chụp Snapshot Clean_Base.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#0F2942] text-white">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Máy ảo</th>
                    <th className="px-4 py-2.5 font-semibold">Hệ điều hành</th>
                    <th className="px-4 py-2.5 font-semibold">RAM / CPU</th>
                    <th className="px-4 py-2.5 font-semibold">Chế độ mạng</th>
                    <th className="px-4 py-2.5 font-semibold">IP Host-Only</th>
                    <th className="px-4 py-2.5 font-semibold">Môn học</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {HOME_LAB_VMS.map((vm) => (
                    <tr key={vm.name}>
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                        {vm.name}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{vm.os}</td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {vm.resources}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{vm.network}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[#1D4ED8] dark:text-blue-300 whitespace-nowrap">
                        {vm.ip}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">{vm.modules}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4-PDF Library */}
      {activeTab === 'pdf' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PDF_LIBRARY.map((doc) => {
              const active = doc.id === activePdf.id;
              return (
                <div
                  key={doc.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                    active
                      ? 'border-[#1D4ED8] bg-[#EFF6FF]/70 dark:border-blue-500 dark:bg-blue-950/40'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400">
                      {doc.pagesLabel}
                    </p>
                    <h3 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {doc.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {doc.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPdfId(doc.id)}
                      className={`min-h-[38px] flex-1 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1D4ED8] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {active ? 'Đang xem' : 'Xem trước'}
                    </button>
                    <a
                      href={doc.url}
                      download={doc.filename}
                      aria-label={`Tải về ${doc.title}`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {activePdf.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activePdf.pagesLabel} · Lưu nội bộ trong ứng dụng để mở nhanh trên Windows 11, iPad và Android.
              </p>
            </div>
            <a
              href={activePdf.url}
              download={activePdf.filename}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Tải / Mở tệp PDF</span>
            </a>
          </div>

          <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <iframe
              key={activePdf.id}
              src={activePdf.url}
              title={activePdf.title}
              className="h-[72vh] w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
