import { AlertTriangle, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { simulateSqlLogin } from '../../utils/cyberTools';

interface SqliCookieLabProps {
  onTaskDone: (taskId: string) => void;
}

export function SqliCookieLab({ onTaskDone }: SqliCookieLabProps) {
  const [userInput, setUserInput] = useState("' OR '1'='1");
  const [mode, setMode] = useState<'vulnerable' | 'parameterized'>('vulnerable');
  const [httpOnly, setHttpOnly] = useState(false);
  const [secureFlag, setSecureFlag] = useState(false);
  const [sameSite, setSameSite] = useState<'None' | 'Lax' | 'Strict'>('None');

  const sqlRes = simulateSqlLogin(userInput, mode);

  useEffect(() => {
    if (mode === 'vulnerable' && sqlRes.injected) {
      onTaskDone('exploit-sqli');
    }
    if (mode === 'parameterized' && userInput.includes("'")) {
      onTaskDone('verify-patch');
    }
  }, [mode, sqlRes.injected, userInput, onTaskDone]);

  useEffect(() => {
    if (httpOnly && secureFlag && sameSite === 'Strict') {
      onTaskDone('harden-cookie');
    }
  }, [httpOnly, secureFlag, sameSite, onTaskDone]);

  const cookieHeader = [
    'Set-Cookie: session_id=eyJhbGciOi...;',
    httpOnly ? 'HttpOnly;' : '',
    secureFlag ? 'Secure;' : '',
    `SameSite=${sameSite}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="space-y-6">
      {/* SQL Injection vs Parameterized Query */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Mô phỏng SQL Injection vs Prepared Statement
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Thử nhập payload khai thác rồi chuyển sang chế độ An toàn (tham số hóa <code>?</code>)
            </p>
          </div>

          <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('vulnerable')}
              className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                mode === 'vulnerable'
                  ? 'bg-white text-rose-700 shadow-xs dark:bg-slate-900 dark:text-rose-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Nối chuỗi (Dính lỗi)
            </button>
            <button
              type="button"
              onClick={() => setMode('parameterized')}
              className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                mode === 'parameterized'
                  ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Prepared Statement
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {["' OR '1'='1", "admin' --", 'student'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setUserInput(sample)}
                className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-700 hover:border-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            aria-label="Nhập tên đăng nhập kiểm thử SQLi"
            placeholder="Nhập username hoặc payload SQLi..."
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 font-mono text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />

          <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-4 font-mono text-xs text-slate-100 break-all">
            {sqlRes.queryRendered}
          </div>

          <div
            role="status"
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
              sqlRes.severity === 'vulnerable' && sqlRes.injected
                ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                : mode === 'parameterized'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
            }`}
          >
            {mode === 'parameterized' ? (
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
            )}
            <span>{sqlRes.message}</span>
          </div>

          {sqlRes.rows.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <tr>
                    <th className="px-3.5 py-2 font-semibold">ID</th>
                    <th className="px-3.5 py-2 font-semibold">Username</th>
                    <th className="px-3.5 py-2 font-semibold">Vai trò</th>
                    <th className="px-3.5 py-2 font-semibold">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {sqlRes.rows.map((r) => (
                    <tr key={r.id}>
                      <td className="px-3.5 py-2 font-mono">{r.id}</td>
                      <td className="px-3.5 py-2 font-mono font-semibold">{r.username}</td>
                      <td className="px-3.5 py-2">{r.role}</td>
                      <td className="px-3.5 py-2 font-mono">{r.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Cookie Flags Hardening Lab */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Lock className="h-4.5 w-4.5 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Gia cố 3 Cờ Bảo mật Cookie (HttpOnly · Secure · SameSite)
          </h3>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setHttpOnly((v) => !v)}
            className={`min-h-[60px] rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
              httpOnly
                ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
                : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
            }`}
          >
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              HttpOnly: {httpOnly ? 'BẬT' : 'TẮT'}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
              Chặn JS đọc <code>document.cookie</code> khi bị XSS
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSecureFlag((v) => !v)}
            className={`min-h-[60px] rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
              secureFlag
                ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
                : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
            }`}
          >
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              Secure: {secureFlag ? 'BẬT' : 'TẮT'}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
              Chỉ gửi cookie qua kết nối HTTPS mã hóa
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              setSameSite((prev) => (prev === 'None' ? 'Lax' : prev === 'Lax' ? 'Strict' : 'None'))
            }
            className={`min-h-[60px] rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
              sameSite === 'Strict'
                ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
                : sameSite === 'Lax'
                  ? 'border-amber-400 bg-amber-50 dark:border-amber-600 dark:bg-amber-950/40'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
            }`}
          >
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              SameSite={sameSite}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
              Nhấn để đổi None → Lax → Strict (chống CSRF)
            </p>
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-800 bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100 break-all">
          {cookieHeader}
        </div>

        <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
          <div className={`rounded-lg p-2.5 ${httpOnly ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300'}`}>
            XSS đọc Cookie: <strong>{httpOnly ? 'Đã chặn' : 'Bị lộ!'}</strong>
          </div>
          <div className={`rounded-lg p-2.5 ${secureFlag ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300'}`}>
            Nghe lén HTTP/MITM: <strong>{secureFlag ? 'Đã chặn' : 'Bị lộ!'}</strong>
          </div>
          <div className={`rounded-lg p-2.5 ${sameSite === 'Strict' ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300' : 'bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300'}`}>
            CSRF chéo trang: <strong>{sameSite === 'Strict' ? 'Đã chặn tối đa' : sameSite === 'Lax' ? 'Mức cơ bản' : 'Có nguy cơ!'}</strong>
          </div>
        </div>

        {httpOnly && secureFlag && sameSite === 'Strict' && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Đã bật đủ 3 cờ bảo mật Cookie chuẩn giáo trình!</span>
          </p>
        )}
      </div>
    </div>
  );
}
