import { Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import {
  copyTextSafely,
  parseSafeMarkdownBlocks,
  tokenizeInlineMarkdown,
} from '../utils/researchLogic';

interface SafeMarkdownProps {
  content: string;
}

function InlineContent({ text }: { text: string }) {
  const tokens = tokenizeInlineMarkdown(text);
  return (
    <>
      {tokens.map((tok, idx) => {
        if (tok.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
              {tok.text}
            </strong>
          );
        }
        if (tok.type === 'code') {
          return (
            <code
              key={idx}
              className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[12px] text-slate-900 dark:bg-slate-800 dark:text-sky-200"
            >
              {tok.text}
            </code>
          );
        }
        if (tok.type === 'link') {
          return (
            <a
              key={idx}
              href={tok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-0.5 font-medium text-[#1D4ED8] underline decoration-blue-300 underline-offset-2 hover:text-[#1E40AF] dark:text-blue-400 dark:decoration-blue-700"
            >
              <span>{tok.label}</span>
              <ExternalLink className="inline h-3 w-3 shrink-0 self-center" aria-hidden="true" />
            </a>
          );
        }
        return <span key={idx}>{tok.text}</span>;
      })}
    </>
  );
}

export function SafeMarkdown({ content }: SafeMarkdownProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const blocks = parseSafeMarkdownBlocks(content);

  const handleCopy = async (code: string, idx: number) => {
    const ok = await copyTextSafely(code);
    if (ok) {
      setCopiedIdx(idx);
      window.setTimeout(() => {
        setCopiedIdx((prev) => (prev === idx ? null : prev));
      }, 1600);
    }
  };

  return (
    <div className="space-y-2.5 text-[13.5px] leading-relaxed text-slate-800 dark:text-slate-200">
      {blocks.map((block, idx) => {
        if (block.type === 'heading') {
          const cls =
            block.level === 1
              ? 'font-display text-base font-bold text-slate-900 dark:text-white pt-1'
              : block.level === 2
                ? 'font-display text-sm font-bold text-slate-900 dark:text-white pt-1'
                : 'text-[13.5px] font-bold text-slate-900 dark:text-slate-100 pt-0.5';
          return (
            <p key={idx} className={cls}>
              <InlineContent text={block.text} />
            </p>
          );
        }
        if (block.type === 'quote') {
          return (
            <blockquote
              key={idx}
              className="rounded-r-lg border-l-2 border-sky-500 bg-sky-50/70 px-3 py-2 text-[13px] text-sky-950 dark:border-sky-400 dark:bg-sky-950/35 dark:text-sky-100"
            >
              <InlineContent text={block.text} />
            </blockquote>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={idx} className="space-y-1.5 pl-4 list-disc marker:text-slate-400">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-relaxed">
                  <InlineContent text={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={idx} className="space-y-1.5 pl-5 list-decimal marker:font-mono marker:text-xs marker:text-slate-500">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-relaxed">
                  <InlineContent text={item} />
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === 'code') {
          return (
            <div key={idx} className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-3 py-1.5">
                <span className="font-mono text-[11px] text-slate-400">
                  {block.language || 'code'}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy(block.code, idx)}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded px-2 text-[11px] font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Chép</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-slate-100">
                <code>{block.code}</code>
              </pre>
            </div>
          );
        }
        return (
          <p key={idx} className="leading-relaxed">
            <InlineContent text={block.text} />
          </p>
        );
      })}
    </div>
  );
}
