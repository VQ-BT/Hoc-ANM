import {
  AlertCircle,
  BookOpenCheck,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Pin,
  RotateCw,
  Send,
  Settings2,
  Sparkles,
  Square,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LessonItem, ModuleItem, ResearchCitation, ResearchMessage } from '../types/curriculum';
import {
  appendPinnedAnswerToNote,
  buildLessonContextSummary,
  buildNotebookLmPrompt,
  copyTextSafely,
  formatCitationDomain,
  getLessonSuggestedPrompts,
  isValidNotebookLmUrl,
  normalizeNotebookLmUrl,
  NOTEBOOKLM_HOME_URL,
  sanitizeCitations,
} from '../utils/researchLogic';
import { SafeMarkdown } from './SafeMarkdown';

interface ResearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  moduleItem: ModuleItem;
  lesson: LessonItem;
  initialQuote: string | null;
  onClearInitialQuote: () => void;
  notebookHighlightIntent?: boolean;
  onConsumeNotebookIntent?: () => void;
  messages: ResearchMessage[];
  onSaveMessages: (lessonId: string, messages: ResearchMessage[]) => void;
  onClearMessages: (lessonId: string) => void;
  notebookLmUrl: string;
  onSaveNotebookLmUrl: (url: string) => boolean;
  existingNote: string;
  onPinToNote: (lessonId: string, nextNote: string) => void;
}

export function ResearchDrawer({
  isOpen,
  onClose,
  moduleItem,
  lesson,
  initialQuote,
  onClearInitialQuote,
  notebookHighlightIntent = false,
  onConsumeNotebookIntent,
  messages,
  onSaveMessages,
  onClearMessages,
  notebookLmUrl,
  onSaveNotebookLmUrl,
  existingNote,
  onPinToNote,
}: ResearchDrawerProps) {
  const [inputValue, setInputValue] = useState('');
  const [activeQuote, setActiveQuote] = useState<string | null>(null);
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [streamingCitations, setStreamingCitations] = useState<ResearchCitation[]>([]);
  const [errorState, setErrorState] = useState<{ message: string; retryPrompt?: string; retryQuote?: string | null } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pinNotice, setPinNotice] = useState<{ msgId: string; text: string; ok: boolean } | null>(null);
  const [notebookNotice, setNotebookNotice] = useState<string | null>(null);
  const [showNotebookConfig, setShowNotebookConfig] = useState(false);
  const [notebookDraft, setNotebookDraft] = useState(notebookLmUrl);
  const [notebookError, setNotebookError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );

  const abortRef = useRef<AbortController | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const lessonContext = useMemo(
    () => buildLessonContextSummary(moduleItem, lesson),
    [moduleItem, lesson],
  );
  const suggestedPrompts = useMemo(() => getLessonSuggestedPrompts(lesson), [lesson]);
  const safeNotebookUrl = useMemo(
    () => normalizeNotebookLmUrl(notebookLmUrl) || NOTEBOOKLM_HOME_URL,
    [notebookLmUrl],
  );
  const hasCustomNotebookUrl = Boolean(normalizeNotebookLmUrl(notebookLmUrl));

  useEffect(() => {
    setNotebookDraft(notebookLmUrl);
  }, [notebookLmUrl]);

  useEffect(() => {
    if (initialQuote) {
      setActiveQuote(initialQuote);
      onClearInitialQuote();
    }
  }, [initialQuote, onClearInitialQuote]);

  useEffect(() => {
    if (isOpen && notebookHighlightIntent) {
      setShowNotebookConfig(true);
      setNotebookNotice('Hãy bấm "Mở NotebookLM" để sao chép prompt kèm đoạn bôi đen và mở sổ ghi chú.');
      onConsumeNotebookIntent?.();
    }
  }, [isOpen, notebookHighlightIntent, onConsumeNotebookIntent]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [isOpen, messages.length, streamingText]);

  // Cancel stream if lesson changes or drawer unmounts
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [lesson.id]);

  useEffect(() => {
    setConfirmClear(false);
    setErrorState(null);
    setPinNotice(null);
    setStreamingText('');
    setStreamingCitations([]);
    setIsStreaming(false);
    abortRef.current?.abort();
  }, [lesson.id]);

  if (!isOpen) return null;

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const sendQuestion = async (rawQuestion: string, quoteOverride?: string | null) => {
    const question = rawQuestion.trim();
    if (!question || isStreaming) return;
    if (!isOnline) {
      setErrorState({
        message: 'Thiết bị đang ngoại tuyến. Bạn vẫn xem được lịch sử đã lưu và sẽ hỏi lại khi có mạng.',
        retryPrompt: question,
        retryQuote: quoteOverride ?? activeQuote,
      });
      return;
    }

    const usedQuote = quoteOverride !== undefined ? quoteOverride : activeQuote;
    const userMessage: ResearchMessage = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: question,
      createdAtMs: Date.now(),
      ...(usedQuote ? { selectedQuote: usedQuote } : {}),
      usedWebSearch: useWebSearch,
    };

    const nextMessages = [...messages, userMessage];
    onSaveMessages(lesson.id, nextMessages);
    setInputValue('');
    setActiveQuote(null);
    setErrorState(null);
    setStreamingText('');
    setStreamingCitations([]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    let accumulatedText = '';
    let accumulatedCitations: ResearchCitation[] = [];

    try {
      const response = await fetch('/api/ai/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          selectedText: usedQuote || undefined,
          useWebSearch,
          lessonContext,
          history: messages.slice(-10).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverError = 'Không thể kết nối trợ lý AI lúc này.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) serverError = errJson.error;
        } catch {
          // Keep default error message
        }
        setErrorState({ message: serverError, retryPrompt: question, retryQuote: usedQuote });
        setIsStreaming(false);
        return;
      }

      if (!response.body) {
        setErrorState({
          message: 'Máy chủ không trả về luồng dữ liệu phản hồi.',
          retryPrompt: question,
          retryQuote: usedQuote,
        });
        setIsStreaming(false);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split('\n\n');
        buffer = frames.pop() || '';

        for (const frame of frames) {
          const line = frame
            .split('\n')
            .find((l) => l.startsWith('data:'));
          if (!line) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr) continue;

          try {
            const payload = JSON.parse(payloadStr) as {
              type?: string;
              text?: string;
              citations?: unknown;
              message?: string;
            };
            if (payload.type === 'delta' && typeof payload.text === 'string') {
              accumulatedText += payload.text;
              setStreamingText(accumulatedText);
            } else if (payload.type === 'citations') {
              const safe = sanitizeCitations(payload.citations);
              accumulatedCitations = safe;
              setStreamingCitations(safe);
            } else if (payload.type === 'error') {
              setErrorState({
                message: payload.message || 'Đã xảy ra lỗi khi gọi Gemini AI.',
                retryPrompt: question,
                retryQuote: usedQuote,
              });
            }
          } catch {
            // Ignore malformed SSE chunk
          }
        }
      }

      if (accumulatedText.trim()) {
        const assistantMessage: ResearchMessage = {
          id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          text: accumulatedText.trim(),
          createdAtMs: Date.now(),
          usedWebSearch: useWebSearch,
          ...(accumulatedCitations.length > 0 ? { citations: accumulatedCitations } : {}),
        };
        onSaveMessages(lesson.id, [...nextMessages, assistantMessage]);
      }
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        if (accumulatedText.trim()) {
          const partialMessage: ResearchMessage = {
            id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role: 'assistant',
            text: accumulatedText.trim(),
            createdAtMs: Date.now(),
            usedWebSearch: useWebSearch,
            ...(accumulatedCitations.length > 0 ? { citations: accumulatedCitations } : {}),
          };
          onSaveMessages(lesson.id, [...nextMessages, partialMessage]);
        }
      } else {
        setErrorState({
          message: 'Mất kết nối tới máy chủ AI. Hãy kiểm tra mạng và thử lại.',
          retryPrompt: question,
          retryQuote: usedQuote,
        });
      }
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
      setStreamingText('');
      setStreamingCitations([]);
    }
  };

  const handleCopy = async (text: string, key: string) => {
    const ok = await copyTextSafely(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1700);
    }
  };

  const handlePinAnswer = (msg: ResearchMessage, msgIndex: number) => {
    const prevUser = msgIndex > 0 && messages[msgIndex - 1]?.role === 'user' ? messages[msgIndex - 1] : undefined;
    const res = appendPinnedAnswerToNote({
      existingNote,
      lessonCode: lesson.lessonCode,
      question: prevUser?.text,
      answer: msg.text,
      citations: msg.citations,
    });

    if (res.wasFull) {
      setPinNotice({
        msgId: msg.id,
        ok: false,
        text: 'Ghi chú bài học đã đạt gần giới hạn 5000 ký tự. Hãy rút gọn ghi chú trước khi ghim thêm.',
      });
      return;
    }

    onPinToNote(lesson.id, res.nextNote);
    setPinNotice({
      msgId: msg.id,
      ok: true,
      text: res.truncated
        ? 'Đã ghim vào ghi chú (rút gọn để vừa giới hạn 5000 ký tự).'
        : 'Đã ghim câu trả lời vào ghi chú cá nhân của bài học.',
    });
    window.setTimeout(() => {
      setPinNotice((prev) => (prev?.msgId === msg.id ? null : prev));
    }, 3200);
  };

  const handleCopyNotebookPrompt = async (customQuestion?: string, answerPreview?: string) => {
    const prompt = buildNotebookLmPrompt({
      moduleTitle: lessonContext.moduleTitle,
      lessonCode: lesson.lessonCode,
      lessonTitle: lesson.title,
      selectedQuote: activeQuote || undefined,
      question: customQuestion || inputValue.trim() || undefined,
      answerPreview,
    });
    const ok = await copyTextSafely(prompt);
    setNotebookNotice(
      ok
        ? 'Đã chép prompt theo bài học — hãy dán (Ctrl+V / Dán) vào sổ "Học An ninh mạng" trên NotebookLM.'
        : 'Không thể tự động sao chép prompt. Bạn hãy chọn và chép câu hỏi thủ công.',
    );
    window.setTimeout(() => setNotebookNotice(null), 5000);
  };

  const handleSaveNotebookUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = notebookDraft.trim();
    if (!isValidNotebookLmUrl(trimmed)) {
      setNotebookError(
        'Liên kết không hợp lệ. Vui lòng dán địa chỉ bắt đầu bằng https://notebooklm.google.com/...',
      );
      return;
    }
    const saved = onSaveNotebookLmUrl(trimmed);
    if (!saved) {
      setNotebookError('Không thể lưu liên kết NotebookLM này.');
      return;
    }
    setNotebookError(null);
    setShowNotebookConfig(false);
    setNotebookNotice(
      trimmed
        ? 'Đã lưu liên kết sổ ghi chú Google NotebookLM.'
        : 'Đã xóa liên kết tùy chỉnh, dùng trang chủ NotebookLM.',
    );
    window.setTimeout(() => setNotebookNotice(null), 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel (bottom sheet on mobile, right drawer on tablet/desktop) */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="research-drawer-title"
        className="relative z-10 flex h-[86vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:h-full sm:w-[440px] sm:rounded-none sm:border-l dark:border-slate-800 dark:bg-slate-950"
      >
        {/* Header */}
        <header className="shrink-0 bg-[#0F2942] px-4 py-3 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <h2
                  id="research-drawer-title"
                  className="font-display text-sm font-bold leading-snug truncate"
                >
                  Nghiên cứu sâu · {lesson.lessonCode}
                </h2>
              </div>
              <p className="mt-0.5 text-[11.5px] text-slate-300 truncate">
                {lessonContext.moduleTitle} — {lesson.title}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  aria-label="Xóa hội thoại bài này"
                  title="Xóa hội thoại bài này"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng ngăn kéo nghiên cứu sâu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* NotebookLM quick action bar */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/10 px-2.5 py-2">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpenCheck className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
              <span className="text-[11.5px] font-medium text-teal-100 truncate">
                {hasCustomNotebookUrl ? 'Sổ: Học An ninh mạng' : 'Google NotebookLM'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowNotebookConfig((prev) => !prev)}
                aria-expanded={showNotebookConfig}
                aria-label="Cấu hình liên kết NotebookLM"
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-white/10 px-2 text-[11px] font-medium text-slate-100 hover:bg-white/20 cursor-pointer"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cài đặt</span>
              </button>
              <a
                href={safeNotebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void handleCopyNotebookPrompt()}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg bg-teal-600 px-2.5 text-[11px] font-semibold text-white hover:bg-teal-500 whitespace-nowrap"
              >
                <span>Mở NotebookLM</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        {/* NotebookLM Config Panel (collapsible) */}
        {showNotebookConfig && (
          <form
            noValidate
            onSubmit={handleSaveNotebookUrl}
            className="shrink-0 space-y-2 border-b border-teal-200 bg-teal-50/80 px-4 py-3 dark:border-teal-900/60 dark:bg-teal-950/30"
          >
            <label
              htmlFor="drawer-notebooklm-url"
              className="block text-xs font-semibold text-teal-950 dark:text-teal-200"
            >
              Liên kết sổ ghi chú Google NotebookLM ("Học An ninh mạng")
            </label>
            <div className="flex gap-2">
              <input
                id="drawer-notebooklm-url"
                type="url"
                value={notebookDraft}
                onChange={(e) => {
                  setNotebookDraft(e.target.value);
                  if (notebookError) setNotebookError(null);
                }}
                placeholder="https://notebooklm.google.com/notebook/..."
                className="min-h-[38px] min-w-0 flex-1 rounded-lg border border-teal-300 bg-white px-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none dark:border-teal-800 dark:bg-slate-900 dark:text-slate-100"
              />
              <button
                type="submit"
                className="min-h-[38px] rounded-lg bg-teal-700 px-3 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Lưu
              </button>
              {hasCustomNotebookUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setNotebookDraft('');
                    onSaveNotebookLmUrl('');
                    setNotebookError(null);
                  }}
                  className="min-h-[38px] rounded-lg border border-teal-300 bg-white px-2.5 text-xs font-medium text-teal-900 hover:bg-teal-100 shrink-0 cursor-pointer dark:border-teal-800 dark:bg-slate-900 dark:text-teal-200"
                >
                  Xóa
                </button>
              )}
            </div>
            {notebookError ? (
              <p role="alert" className="text-[11px] font-medium text-rose-700 dark:text-rose-400">
                {notebookError}
              </p>
            ) : (
              <p className="text-[11px] text-teal-900/80 dark:text-teal-300/80">
                Do giới hạn từ Google, NotebookLM không hỗ trợ nhúng khung trực tiếp. Khi bấm mở, ứng dụng sẽ tự động sao chép sẵn câu hỏi kèm ngữ cảnh bài học.
              </p>
            )}
          </form>
        )}

        {/* Inline notices */}
        {notebookNotice && (
          <div
            role="status"
            className="shrink-0 border-b border-teal-200 bg-teal-50 px-4 py-2 text-[11.5px] font-medium text-teal-900 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200"
          >
            {notebookNotice}
          </div>
        )}

        {!isOnline && (
          <div
            role="status"
            className="flex shrink-0 items-center gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Bạn đang ngoại tuyến. Lịch sử đã lưu vẫn đọc được.</span>
          </div>
        )}

        {/* Confirm Clear Chat Banner */}
        {confirmClear && (
          <div
            role="alertdialog"
            aria-label="Xác nhận xóa hội thoại"
            className="shrink-0 border-b border-rose-200 bg-rose-50 px-4 py-3 dark:border-rose-900 dark:bg-rose-950/40"
          >
            <p className="text-xs font-semibold text-rose-900 dark:text-rose-200">
              Xóa toàn bộ lịch sử hỏi đáp AI của {lesson.lessonCode}?
            </p>
            <p className="mt-0.5 text-[11px] text-rose-800 dark:text-rose-300">
              Các nội dung đã ghim vào Ghi chú bài học vẫn được giữ nguyên.
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearMessages(lesson.id);
                  setConfirmClear(false);
                }}
                className="min-h-[34px] rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[34px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Hủy
              </button>
            </div>
          </div>
        )}

        {/* Messages Scroll Area */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.length === 0 && !isStreaming && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Hỏi sâu trực tiếp trong {lesson.lessonCode}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Trợ lý đã nắm tóm tắt, mục tiêu và đề mục bài học. Bạn có thể chọn câu hỏi gợi ý, gõ thắc mắc riêng, hoặc bôi đen bất kỳ đoạn văn nào trong bài để hỏi nhanh.
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Câu hỏi gợi ý
                </p>
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={!isOnline}
                    onClick={() => void sendQuestion(prompt)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] disabled:opacity-50 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-950/40"
                  >
                    <span className="leading-snug">{prompt}</span>
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              {msg.role === 'user' ? (
                <div className="max-w-[90%] space-y-1.5 rounded-2xl rounded-tr-sm bg-[#1D4ED8] px-3.5 py-2.5 text-white">
                  {msg.selectedQuote && (
                    <p className="border-l-2 border-sky-200/80 pl-2 text-[11px] italic text-sky-100 line-clamp-3">
                      "{msg.selectedQuote}"
                    </p>
                  )}
                  <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap break-words">
                    {msg.text}
                  </p>
                  {msg.usedWebSearch && (
                    <p className="inline-flex items-center gap-1 text-[10.5px] text-sky-100/90">
                      <Globe className="h-3 w-3" aria-hidden="true" />
                      <span>Có tra cứu web</span>
                    </p>
                  )}
                </div>
              ) : (
                <div className="w-full space-y-2.5 rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                  <SafeMarkdown content={msg.text} />

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="border-t border-slate-200 pt-2.5 dark:border-slate-800">
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        Nguồn tham khảo web
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {msg.citations.map((c, cIdx) => (
                          <a
                            key={cIdx}
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-[#1D4ED8] hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-950 dark:text-blue-400"
                          >
                            <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span className="truncate">{c.title || formatCitationDomain(c.url)}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Per-answer actions */}
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-200 pt-2 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => void handleCopy(msg.text, `copy-${msg.id}`)}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                    >
                      {copiedKey === `copy-${msg.id}` ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePinAnswer(msg, idx)}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 text-[11px] font-semibold text-[#1D4ED8] hover:bg-blue-100 cursor-pointer dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300"
                    >
                      <Pin className="h-3 w-3" aria-hidden="true" />
                      <span>Ghim vào ghi chú</span>
                    </button>

                    <a
                      href={safeNotebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        void handleCopyNotebookPrompt(
                          idx > 0 && messages[idx - 1]?.role === 'user'
                            ? messages[idx - 1].text
                            : undefined,
                          msg.text,
                        )
                      }
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 text-[11px] font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-300"
                    >
                      <BookOpenCheck className="h-3 w-3" aria-hidden="true" />
                      <span>NotebookLM</span>
                    </a>
                  </div>

                  {pinNotice && pinNotice.msgId === msg.id && (
                    <p
                      role="status"
                      className={`text-[11px] font-medium ${
                        pinNotice.ok
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {pinNotice.text}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Streaming assistant bubble */}
          {isStreaming && (
            <div className="w-full space-y-2 rounded-2xl rounded-tl-sm border border-blue-200 bg-blue-50/40 p-3.5 dark:border-blue-900/60 dark:bg-blue-950/20">
              {streamingText ? (
                <SafeMarkdown content={streamingText} />
              ) : (
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-[#1D4ED8] animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Đang phân tích câu hỏi theo ngữ cảnh {lesson.lessonCode}
                    {useWebSearch ? ' và tra cứu web...' : '...'}
                  </span>
                </div>
              )}
              {streamingCitations.length > 0 && (
                <div className="flex flex-wrap gap-1.5 border-t border-blue-200/70 pt-2 dark:border-blue-900/50">
                  {streamingCitations.map((c, cIdx) => (
                    <a
                      key={cIdx}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400"
                    >
                      <Globe className="h-3 w-3" aria-hidden="true" />
                      <span className="truncate max-w-[200px]">
                        {c.title || formatCitationDomain(c.url)}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Error state */}
          {errorState && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div className="space-y-2 min-w-0">
                  <p className="leading-relaxed">{errorState.message}</p>
                  {errorState.retryPrompt && (
                    <button
                      type="button"
                      onClick={() =>
                        void sendQuestion(errorState.retryPrompt!, errorState.retryQuote)
                      }
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-rose-700 px-3 text-xs font-semibold text-white hover:bg-rose-800 cursor-pointer"
                    >
                      <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Thử lại</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Composer */}
        <footer className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
          {activeQuote && (
            <div className="mb-2 flex items-start justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 dark:border-sky-900 dark:bg-sky-950/40">
              <p className="text-[11px] text-sky-950 line-clamp-2 dark:text-sky-200">
                <strong className="font-semibold">Đang trích dẫn:</strong> "{activeQuote}"
              </p>
              <button
                type="button"
                onClick={() => setActiveQuote(null)}
                aria-label="Bỏ đoạn trích dẫn"
                className="shrink-0 rounded p-0.5 text-sky-700 hover:bg-sky-100 cursor-pointer dark:text-sky-300 dark:hover:bg-sky-900/50"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="mb-2 flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none dark:text-slate-300">
              <input
                type="checkbox"
                checked={useWebSearch}
                onChange={(e) => setUseWebSearch(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#1D4ED8]"
              />
              <Globe className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>Tra cứu web kèm nguồn (CVE, OWASP, NIST)</span>
            </label>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(inputValue);
            }}
            className="flex items-end gap-2"
          >
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void sendQuestion(inputValue);
                }
              }}
              rows={2}
              maxLength={2000}
              placeholder="Đặt câu hỏi sâu về nội dung bài học..."
              className="min-h-[44px] max-h-28 flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-[13.5px] leading-snug text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
            />
            {isStreaming ? (
              <button
                type="button"
                onClick={stopStreaming}
                aria-label="Dừng tạo câu trả lời"
                className="inline-flex h-[44px] items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-700 shrink-0 cursor-pointer"
              >
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Dừng</span>
              </button>
            ) : (
              <button
                type="submit"
                disabled={!inputValue.trim() || !isOnline}
                aria-label="Gửi câu hỏi cho AI"
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-[#1D4ED8] text-white hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-45 shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </form>
        </footer>
      </section>
    </div>
  );
}
