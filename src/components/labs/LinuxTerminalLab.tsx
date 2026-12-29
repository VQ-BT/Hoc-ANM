import { CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ChmodState,
  chmodStateToOctal,
  chmodStateToSymbolic,
  evaluateLinuxCommand,
  parseOctalChmod,
} from '../../utils/cyberTools';

interface LinuxTerminalLabProps {
  onTaskDone: (taskId: string) => void;
  completedTasks: string[];
}

const QUICK_COMMANDS = [
  'cat /etc/passwd',
  'find / -perm -4000 -type f 2>/dev/null',
  'ss -tulpn',
  'grep "Failed password" /var/log/auth.log',
  'sudo -l',
  'id',
  'help',
];

const INITIAL_CHMOD: ChmodState = {
  suid: true,
  sgid: false,
  sticky: false,
  owner: { r: true, w: true, x: true },
  group: { r: true, w: false, x: true },
  others: { r: false, w: false, x: false },
};

export function LinuxTerminalLab({ onTaskDone, completedTasks }: LinuxTerminalLabProps) {
  const [history, setHistory] = useState<{ cmd: string; output: string }[]>([
    {
      cmd: 'whoami',
      output: 'analyst01 — Chào mừng đến với Terminal Lab mô phỏng (gõ "help" hoặc bấm lệnh nhanh bên dưới).',
    },
  ]);
  const [input, setInput] = useState('');
  const [chmod, setChmod] = useState<ChmodState>(INITIAL_CHMOD);
  const [octalDraft, setOctalDraft] = useState(chmodStateToOctal(INITIAL_CHMOD));
  const endRef = useRef<HTMLDivElement | null>(null);

  const octalValue = chmodStateToOctal(chmod);
  const symbolicValue = chmodStateToSymbolic(chmod);

  useEffect(() => {
    setOctalDraft(octalValue);
  }, [octalValue]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (trimmed === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const res = evaluateLinuxCommand(trimmed);
    setHistory((prev) => [...prev, { cmd: trimmed, output: res.output }]);
    setInput('');
    if (res.taskCompleted) {
      onTaskDone(res.taskCompleted);
    }
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  };

  const toggleBit = (scope: 'owner' | 'group' | 'others', bit: 'r' | 'w' | 'x') => {
    setChmod((prev) => ({
      ...prev,
      [scope]: { ...prev[scope], [bit]: !prev[scope][bit] },
    }));
  };

  return (
    <div className="space-y-6">
      {/* Simulated Terminal */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Terminal Linux Mô phỏng (Không cần VM)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nhiệm vụ: rà soát /etc/passwd, tìm file SUID, xem cổng mở và lọc IP Brute-Force
            </p>
          </div>
          <button
            type="button"
            onClick={() => setHistory([{ cmd: 'help', output: evaluateLinuxCommand('help').output }])}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Xóa màn hình</span>
          </button>
        </div>

        {/* Touch-friendly quick command bar */}
        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-[11px] text-slate-700 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500 cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Output Window */}
        <div className="mt-4 rounded-xl border border-slate-800 bg-[#0B1220] p-4 font-mono text-xs text-slate-100">
          <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-emerald-400">
                  <span className="text-sky-400">analyst01@kali-lab</span>:~$ {entry.cmd}
                </p>
                <pre className="whitespace-pre-wrap break-words text-slate-200 leading-relaxed">
                  {entry.output}
                </pre>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="mt-4 flex items-center gap-2 border-t border-slate-800 pt-3"
          >
            <span className="shrink-0 text-emerald-400">$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Gõ lệnh Linux (ví dụ: cat /etc/passwd)..."
              aria-label="Ô nhập lệnh Linux"
              className="min-h-[40px] min-w-0 flex-1 bg-transparent font-mono text-xs text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[#1D4ED8] px-3 text-xs font-sans font-semibold text-white hover:bg-[#1E40AF] shrink-0 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chạy</span>
            </button>
          </form>
        </div>

        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          Hoàn thành nhiệm vụ terminal: {completedTasks.length}/4
        </p>
      </div>

      {/* Interactive chmod Octal Calculator */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Máy tính Phân quyền Linux (rwx & SUID/SGID/Sticky)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Thử tái tạo quyền <code className="font-mono font-semibold">rwsr-x---</code> từ giáo trình (đáp án: 4750)
            </p>
          </div>
          {octalValue === '4750' && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Khớp thử thách 4750!
            </span>
          )}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            {/* Special bits */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'suid', label: 'SUID (4)' },
                  { key: 'sgid', label: 'SGID (2)' },
                  { key: 'sticky', label: 'Sticky (1)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setChmod((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className={`min-h-[42px] rounded-xl border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                    chmod[item.key]
                      ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-200'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Owner / Group / Others grid */}
            <div className="space-y-2">
              {(
                [
                  { scope: 'owner', label: 'Chủ sở hữu (Owner)' },
                  { scope: 'group', label: 'Nhóm (Group)' },
                  { scope: 'others', label: 'Người khác (Others)' },
                ] as const
              ).map(({ scope, label }) => (
                <div
                  key={scope}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                >
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {label}
                  </span>
                  <div className="flex gap-1.5">
                    {(
                      [
                        { bit: 'r', label: 'r (4)' },
                        { bit: 'w', label: 'w (2)' },
                        { bit: 'x', label: 'x (1)' },
                      ] as const
                    ).map(({ bit, label: bitLabel }) => (
                      <button
                        key={bit}
                        type="button"
                        onClick={() => toggleBit(scope, bit)}
                        className={`min-h-[38px] min-w-[54px] rounded-lg border font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          chmod[scope][bit]
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                            : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                        }`}
                      >
                        {bitLabel}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="octal-input"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
                >
                  Mã bát phân (3 hoặc 4 chữ số)
                </label>
                <input
                  id="octal-input"
                  type="text"
                  maxLength={4}
                  value={octalDraft}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-7]/g, '').slice(0, 4);
                    setOctalDraft(val);
                    const parsed = parseOctalChmod(val);
                    if (parsed) setChmod(parsed);
                  }}
                  className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 font-mono text-2xl font-bold text-slate-900 tracking-widest focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Chuỗi ký hiệu (ls -l)
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#1D4ED8] tracking-wider dark:text-blue-400">
                  -{symbolicValue}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {['600', '644', '755', '2770', '4750'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    const parsed = parseOctalChmod(preset);
                    if (parsed) setChmod(parsed);
                  }}
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs font-medium text-slate-700 hover:border-[#1D4ED8] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
