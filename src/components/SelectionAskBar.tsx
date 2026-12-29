import { BookOpenCheck, Sparkles } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface SelectionAskBarProps {
  containerRef: React.RefObject<HTMLElement | null>;
  disabled?: boolean;
  onAskAi: (selectedText: string) => void;
  onAskNotebookLm: (selectedText: string) => void;
}

interface FloatingPos {
  top: number;
  left: number;
  text: string;
}

export function SelectionAskBar({
  containerRef,
  disabled = false,
  onAskAi,
  onAskNotebookLm,
}: SelectionAskBarProps) {
  const [selectionState, setSelectionState] = useState<FloatingPos | null>(null);

  useEffect(() => {
    if (disabled) {
      setSelectionState(null);
      return;
    }

    let rafId: number | null = null;

    const evaluateSelection = () => {
      const container = containerRef.current;
      const sel = window.getSelection();
      if (!container || !sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setSelectionState(null);
        return;
      }

      const rawText = sel.toString().replace(/\s+/g, ' ').trim();
      if (rawText.length < 4) {
        setSelectionState(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const ancestor = range.commonAncestorContainer;
      if (!container.contains(ancestor)) {
        setSelectionState(null);
        return;
      }

      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setSelectionState(null);
        return;
      }

      const barWidth = 236;
      const margin = 12;
      const rawLeft = rect.left + rect.width / 2 - barWidth / 2;
      const left = Math.max(margin, Math.min(window.innerWidth - barWidth - margin, rawLeft));
      const preferredTop = rect.top - 52;
      const top =
        preferredTop >= 68
          ? preferredTop
          : Math.min(window.innerHeight - 64, rect.bottom + 10);

      setSelectionState({
        top,
        left,
        text: rawText.slice(0, 1200),
      });
    };

    const scheduleCheck = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(evaluateSelection);
    };

    const handleScrollOrResize = () => {
      setSelectionState(null);
    };

    document.addEventListener('mouseup', scheduleCheck);
    document.addEventListener('touchend', scheduleCheck);
    document.addEventListener('selectionchange', scheduleCheck);
    document.addEventListener('keyup', scheduleCheck);
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.removeEventListener('mouseup', scheduleCheck);
      document.removeEventListener('touchend', scheduleCheck);
      document.removeEventListener('selectionchange', scheduleCheck);
      document.removeEventListener('keyup', scheduleCheck);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [containerRef, disabled]);

  if (!selectionState) return null;

  const clearNativeSelection = () => {
    try {
      window.getSelection()?.removeAllRanges();
    } catch {
      // Ignore selection clear failures
    }
    setSelectionState(null);
  };

  return (
    <div
      role="toolbar"
      aria-label="Hỏi nhanh đoạn văn đang chọn"
      style={{ top: `${selectionState.top}px`, left: `${selectionState.left}px` }}
      className="fixed z-40 flex items-center gap-1 rounded-xl border border-slate-700 bg-[#0F2942] p-1 shadow-xl"
      onMouseDown={(e) => e.preventDefault()}
    >
      <button
        type="button"
        onClick={() => {
          const text = selectionState.text;
          clearNativeSelection();
          onAskAi(text);
        }}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 text-xs font-semibold text-white hover:bg-[#2563EB] whitespace-nowrap cursor-pointer"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Hỏi AI</span>
      </button>

      <button
        type="button"
        onClick={() => {
          const text = selectionState.text;
          clearNativeSelection();
          onAskNotebookLm(text);
        }}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-teal-700 px-3 text-xs font-semibold text-white hover:bg-teal-600 whitespace-nowrap cursor-pointer"
      >
        <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
        <span>NotebookLM</span>
      </button>
    </div>
  );
}
