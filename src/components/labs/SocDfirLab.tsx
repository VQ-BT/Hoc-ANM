import { ArrowDown, ArrowUp, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface SocDfirLabProps {
  onTaskDone: (taskId: string) => void;
}

const SOC_ALERTS = [
  {
    id: 'alert-1',
    title: 'Windows Security Event ID 4769 — RC4 Encryption (0x17)',
    source: 'Wazuh 5.0.0 · DC-Lab (192.168.56.5)',
    log: '{"event_id": 4769, "user": "svc_sql_legacy", "encryption_type": "0x17 (RC4)", "source_ip": "192.168.56.20", "count_1m": 18}',
    correctVerdict: 'tp' as const,
    explanation:
      'True Positive! Một máy trạm yêu cầu liên tiếp 18 Service Ticket với mã hóa RC4 yếu (0x17) trong 1 phút là dấu hiệu điển hình của Kerberoasting (MITRE T1558.003).',
  },
  {
    id: 'alert-2',
    title: 'Suricata IDS — HTTP Request to 1.1.1.1',
    source: 'Suricata eve.json · SOC-Wazuh (192.168.56.50)',
    log: '{"event_type": "alert", "src_ip": "192.168.56.50", "dest_ip": "1.1.1.1", "alert": {"signature": "Lab Healthcheck curl test"}, "note": "Khớp lịch bảo trì kiểm thử tích hợp Suricata-Wazuh"}',
    correctVerdict: 'fp' as const,
    explanation:
      'False Positive (lưu lượng kiểm thử hợp lệ)! Đây là lệnh curl -s http://1.1.1.1/ do quản trị viên chạy trong giờ bảo trì để xác minh pipeline Wazuh-Suricata.',
  },
];

const INITIAL_ORDER = [
  { id: 'disk', label: 'Ảnh ổ cứng bit-by-bit (SSD/HDD bằng FTK Imager / dcfldd)' },
  { id: 'backup', label: 'Nhật ký từ xa (SIEM / Wazuh) & Bản sao lưu ngoại tuyến' },
  { id: 'cache', label: 'Thanh ghi CPU & Bộ nhớ Cache (Registers / L1-L3)' },
  { id: 'ram', label: 'Bộ nhớ RAM khả biến (WinPmem / AVML) & Kết nối mạng đang mở' },
];

const CORRECT_ORDER_IDS = ['cache', 'ram', 'disk', 'backup'];

export function SocDfirLab({ onTaskDone }: SocDfirLabProps) {
  const [verdicts, setVerdicts] = useState<Record<string, 'tp' | 'fp'>>({});
  const [items, setItems] = useState(INITIAL_ORDER);
  const [orderChecked, setOrderChecked] = useState<boolean | null>(null);

  const handleVerdict = (alertId: string, verdict: 'tp' | 'fp') => {
    const next = { ...verdicts, [alertId]: verdict };
    setVerdicts(next);
    const allRight = SOC_ALERTS.every((a) => next[a.id] === a.correctVerdict);
    if (allRight) onTaskDone('triage-alert');
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setItems(copy);
    setOrderChecked(null);
  };

  const checkOrder = () => {
    const isCorrect = items.every((item, idx) => item.id === CORRECT_ORDER_IDS[idx]);
    setOrderChecked(isCorrect);
    if (isCorrect) onTaskDone('order-volatility');
  };

  return (
    <div className="space-y-6">
      {/* Alert Triage */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Phân loại Cảnh báo SOC (Wazuh 5.0.0 & Suricata eve.json)
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Xác định cảnh báo nào là sự cố thật (True Positive) và cảnh báo nào là báo nhầm hợp lệ (False Positive)
        </p>

        <div className="mt-4 space-y-4">
          {SOC_ALERTS.map((alert) => {
            const chosen = verdicts[alert.id];
            const isCorrect = chosen === alert.correctVerdict;
            return (
              <div
                key={alert.id}
                className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {alert.source}
                </p>
                <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {alert.title}
                </h4>
                <pre className="mt-2.5 overflow-x-auto rounded-lg border border-slate-800 bg-[#0F172A] p-3 font-mono text-[11px] text-slate-100">
                  {alert.log}
                </pre>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleVerdict(alert.id, 'tp')}
                    className={`min-h-[40px] rounded-lg border px-3.5 text-xs font-semibold cursor-pointer ${
                      chosen === 'tp'
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    True Positive (Sự cố thật)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVerdict(alert.id, 'fp')}
                    className={`min-h-[40px] rounded-lg border px-3.5 text-xs font-semibold cursor-pointer ${
                      chosen === 'fp'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    False Positive (Báo nhầm)
                  </button>
                </div>

                {chosen && (
                  <p
                    className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                    }`}
                  >
                    {isCorrect ? alert.explanation : 'Chưa đúng — hãy xem lại ngữ cảnh thời gian và hành vi bất thường.'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Order of Volatility */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Thử thách DFIR: Sắp xếp Thứ tự Bay hơi (Order of Volatility)
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Dùng nút Lên / Xuống để sắp xếp chứng cứ từ <strong>dễ mất nhất (số 1)</strong> đến <strong>bền vững nhất (số 4)</strong>
        </p>

        <div className="mt-4 space-y-2">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F2942] font-mono text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                  {item.label}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  aria-label={`Di chuyển mục ${idx + 1} lên`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label={`Di chuyển mục ${idx + 1} xuống`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={checkOrder}
            className="min-h-[44px] rounded-xl bg-[#1D4ED8] px-5 text-xs font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
          >
            Kiểm tra thứ tự
          </button>

          {orderChecked === true && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Chính xác! Cache/Registers → RAM → Disk → Backup/Log từ xa.
            </span>
          )}
          {orderChecked === false && (
            <span className="text-xs font-medium text-rose-700 dark:text-rose-400">
              Chưa đúng. Nhớ nguyên tắc: dữ liệu mất ngay khi tắt nguồn phải thu thập trước tiên.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
