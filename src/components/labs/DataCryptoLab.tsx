import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  decodeBase64Utf8,
  decimalToRepresentations,
  encodeBase64Utf8,
} from '../../utils/cyberTools';

interface DataCryptoLabProps {
  onTaskDone: (taskId: string) => void;
}

async function computeSha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function DataCryptoLab({ onTaskDone }: DataCryptoLabProps) {
  const [decInput, setDecInput] = useState('192');
  const [b64Plain, setB64Plain] = useState('Admin:123456');
  const [b64Encoded, setB64Encoded] = useState('Q3liZXJTZWN1cml0eTIwMjc=');
  const [b64DecodedOut, setB64DecodedOut] = useState('');
  const [hashAInput, setHashAInput] = useState('Cyber123');
  const [hashBInput, setHashBInput] = useState('cyber123');
  const [hashA, setHashA] = useState('');
  const [hashB, setHashB] = useState('');

  const parsedNum = Number(decInput);
  const conv = decimalToRepresentations(
    decInput.trim() === '' ? -1 : parsedNum,
  );

  useEffect(() => {
    if (decInput.trim() === '192' && conv.valid) {
      onTaskDone('convert-192');
    }
  }, [decInput, conv.valid, onTaskDone]);

  const handleComputeHashes = async () => {
    const [a, b] = await Promise.all([
      computeSha256Hex(hashAInput),
      computeSha256Hex(hashBInput),
    ]);
    setHashA(a);
    setHashB(b);
    if (hashAInput !== hashBInput) {
      onTaskDone('avalanche');
    }
  };

  useEffect(() => {
    void computeSha256Hex(hashAInput).then(setHashA);
    void computeSha256Hex(hashBInput).then(setHashB);
  }, []);

  const diffChars =
    hashA && hashB && hashA.length === hashB.length
      ? hashA.split('').filter((ch, i) => ch !== hashB[i]).length
      : 0;

  return (
    <div className="space-y-6">
      {/* Binary & Hex Converter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Chuyển đổi Thập phân ↔ Nhị phân 8-bit ↔ Hex
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Thử thách giáo trình: nhập <strong>192</strong> (kết quả 0xC0) hoặc <strong>255</strong> (kết quả 0xFF)
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <div>
            <label
              htmlFor="dec-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Số thập phân (0–255)
            </label>
            <input
              id="dec-input"
              type="number"
              min={0}
              max={255}
              value={decInput}
              onChange={(e) => setDecInput(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-base font-bold text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Nhị phân 8-bit</p>
            <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
              {conv.valid ? conv.binary8 : '—'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Thập lục phân (Hex)</p>
            <p className="mt-1 font-mono text-lg font-bold text-[#1D4ED8] dark:text-blue-400">
              {conv.valid ? conv.hex : '—'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Gợi ý ASCII</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
              {conv.valid ? conv.asciiHint : 'Nhập số 0–255'}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Magic Bytes phổ biến:</span>
          <span className="font-mono text-slate-700 dark:text-slate-200">PDF: 25 50 44 46 (%PDF)</span>
          <span>·</span>
          <span className="font-mono text-slate-700 dark:text-slate-200">EXE: 4D 5A (MZ)</span>
          <span>·</span>
          <span className="font-mono text-slate-700 dark:text-slate-200">PNG: 89 50 4E 47</span>
        </div>
      </div>

      {/* Base64 UTF-8 Tool */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Mã hóa & Giải mã Base64 (Encoding — KHÔNG phải Encryption!)
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2.5">
            <label
              htmlFor="b64-plain"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Văn bản gốc → Mã hóa Base64
            </label>
            <input
              id="b64-plain"
              type="text"
              value={b64Plain}
              onChange={(e) => setB64Plain(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 break-all dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {encodeBase64Utf8(b64Plain)}
            </div>
          </div>

          <div className="space-y-2.5">
            <label
              htmlFor="b64-enc"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Chuỗi Base64 → Giải mã
            </label>
            <div className="flex gap-2">
              <input
                id="b64-enc"
                type="text"
                value={b64Encoded}
                onChange={(e) => setB64Encoded(e.target.value)}
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="button"
                onClick={() => {
                  const res = decodeBase64Utf8(b64Encoded);
                  setB64DecodedOut(res.value);
                  if (res.ok && b64Encoded.trim() === 'Q3liZXJTZWN1cml0eTIwMjc=') {
                    onTaskDone('decode-b64');
                  }
                }}
                className="min-h-[44px] rounded-xl bg-[#1D4ED8] px-4 text-xs font-semibold text-white hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Giải mã Base64
              </button>
            </div>
            {b64DecodedOut && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 font-mono text-xs font-semibold text-emerald-900 break-all dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{b64DecodedOut}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SHA-256 Avalanche Effect */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Kiểm chứng Hiệu ứng Tuyết lở SHA-256 (Web Crypto API)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chỉ đổi 1 ký tự hoa thành thường ("Cyber123" vs "cyber123") — mã băm thay đổi gần như hoàn toàn
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleComputeHashes()}
            className="min-h-[40px] rounded-xl bg-[#0F2942] px-4 text-xs font-semibold text-white hover:bg-[#173A5B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kiểm chứng SHA-256
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="hash-a" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Chuỗi A
            </label>
            <input
              id="hash-a"
              type="text"
              value={hashAInput}
              onChange={(e) => setHashAInput(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] break-all text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {hashA}
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="hash-b" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Chuỗi B
            </label>
            <input
              id="hash-b"
              type="text"
              value={hashBInput}
              onChange={(e) => setHashBInput(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] break-all text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {hashB}
            </p>
          </div>
        </div>

        {hashA && hashB && (
          <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            Khác biệt: <strong>{diffChars}/64</strong> ký tự Hex ({Math.round((diffChars / 64) * 100)}%) thay đổi hoàn toàn.
          </p>
        )}
      </div>
    </div>
  );
}
