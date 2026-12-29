import type { LessonItem, ModuleItem, ResearchCitation, ResearchMessage } from '../types/curriculum';

export const MAX_NOTE_LENGTH = 5000;
export const MAX_CHAT_MESSAGES_PER_LESSON = 30;
export const MAX_CHAT_JSON_LENGTH = 40000;
export const NOTEBOOKLM_HOME_URL = 'https://notebooklm.google.com/';
export const MAX_NOTEBOOKLM_URL_LENGTH = 500;
export const MAX_QUESTION_LENGTH = 2000;
export const MAX_SELECTED_QUOTE_LENGTH = 2000;

export function isValidNotebookLmUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.length > MAX_NOTEBOOKLM_URL_LENGTH) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    return parsed.hostname === 'notebooklm.google.com';
  } catch {
    return false;
  }
}

export function normalizeNotebookLmUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (!isValidNotebookLmUrl(trimmed)) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.toString();
  } catch {
    return '';
  }
}

export function normalizeSafeExternalUrl(raw: string): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function sanitizeCitations(raw: unknown): ResearchCitation[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: ResearchCitation[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as { url?: unknown; title?: unknown };
    if (typeof candidate.url !== 'string') continue;
    const safeUrl = normalizeSafeExternalUrl(candidate.url);
    if (!safeUrl || seen.has(safeUrl)) continue;
    seen.add(safeUrl);
    const title =
      typeof candidate.title === 'string' && candidate.title.trim()
        ? candidate.title.trim().slice(0, 180)
        : undefined;
    result.push({ url: safeUrl, ...(title ? { title } : {}) });
    if (result.length >= 12) break;
  }
  return result;
}

export function trimChatHistory(
  messages: ResearchMessage[],
  maxMessages = MAX_CHAT_MESSAGES_PER_LESSON,
): ResearchMessage[] {
  const safe = messages
    .filter(
      (m): m is ResearchMessage =>
        Boolean(m) &&
        typeof m.id === 'string' &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.text === 'string' &&
        typeof m.createdAtMs === 'number' &&
        Number.isFinite(m.createdAtMs),
    )
    .map((m) => ({
      id: m.id.slice(0, 80),
      role: m.role,
      text: m.text.slice(0, 8000),
      createdAtMs: m.createdAtMs,
      ...(typeof m.selectedQuote === 'string' && m.selectedQuote.trim()
        ? { selectedQuote: m.selectedQuote.trim().slice(0, MAX_SELECTED_QUOTE_LENGTH) }
        : {}),
      ...(typeof m.usedWebSearch === 'boolean' ? { usedWebSearch: m.usedWebSearch } : {}),
      ...(Array.isArray(m.citations) && m.citations.length > 0
        ? { citations: sanitizeCitations(m.citations) }
        : {}),
    }));

  let trimmed = safe.slice(-maxMessages);
  // Ensure serialized JSON always fits Firestore's 40,000-character limit
  while (trimmed.length > 1 && JSON.stringify(trimmed).length > MAX_CHAT_JSON_LENGTH) {
    trimmed = trimmed.slice(1);
  }
  if (trimmed.length === 1 && JSON.stringify(trimmed).length > MAX_CHAT_JSON_LENGTH) {
    trimmed = [
      {
        ...trimmed[0],
        text: trimmed[0].text.slice(0, 4000),
      },
    ];
  }
  return trimmed;
}

export function buildLessonContextSummary(moduleItem: ModuleItem, lesson: LessonItem): {
  moduleTitle: string;
  lessonCode: string;
  lessonTitle: string;
  summary: string;
  objectives: string[];
  sectionHeadings: string[];
  keyExcerpts: string[];
} {
  const keyExcerpts: string[] = [];
  for (const sec of lesson.sections.slice(0, 6)) {
    const snippet = sec.body.replace(/\s+/g, ' ').trim().slice(0, 260);
    if (snippet) {
      keyExcerpts.push(`${sec.heading}: ${snippet}`);
    }
  }
  return {
    moduleTitle: `Môn ${moduleItem.number}: ${moduleItem.shortTitle}`,
    lessonCode: lesson.lessonCode,
    lessonTitle: lesson.title,
    summary: lesson.summary.slice(0, 600),
    objectives: lesson.objectives.slice(0, 8).map((o) => o.slice(0, 220)),
    sectionHeadings: lesson.sections.slice(0, 12).map((s) => s.heading.slice(0, 160)),
    keyExcerpts,
  };
}

export function getLessonSuggestedPrompts(lesson: LessonItem): string[] {
  const shortTitle = lesson.title.split('(')[0].trim().slice(0, 70);
  const prompts = [
    `Giải thích dễ hiểu bản chất "${shortTitle}" bằng ví dụ đời thường`,
    `Trong thực tế Red Team vs Blue Team, kiến thức của ${lesson.lessonCode} áp dụng thế nào?`,
    `Cho tôi 2 câu hỏi tự kiểm tra nhanh bám sát nội dung ${lesson.lessonCode} (chưa lộ đáp án ngay)`,
    `Những hiểu lầm phổ biến nhất của người mới khi học ${lesson.lessonCode} là gì?`,
  ];
  return prompts;
}

export function buildNotebookLmPrompt(params: {
  moduleTitle: string;
  lessonCode: string;
  lessonTitle: string;
  question?: string;
  selectedQuote?: string;
  answerPreview?: string;
}): string {
  const parts: string[] = [
    `Trong sổ ghi chú "Học An ninh mạng", hãy phân tích sâu theo giáo trình ${params.moduleTitle} — ${params.lessonCode}: ${params.lessonTitle}.`,
  ];
  if (params.selectedQuote && params.selectedQuote.trim()) {
    parts.push(`Đoạn trích cần làm rõ:\n"${params.selectedQuote.trim().slice(0, 600)}"`);
  }
  if (params.question && params.question.trim()) {
    parts.push(`Câu hỏi trọng tâm:\n${params.question.trim().slice(0, 600)}`);
  } else {
    parts.push(
      'Hãy tóm tắt bản chất dễ hiểu, đối chiếu góc nhìn tấn công/phòng thủ và đưa ra ví dụ thực tế trong phòng Lab.',
    );
  }
  if (params.answerPreview && params.answerPreview.trim()) {
    parts.push(
      `Gợi ý tham chiếu từ AI (hãy kiểm chứng và mở rộng theo tài liệu trong sổ ghi chú):\n${params.answerPreview
        .trim()
        .slice(0, 500)}`,
    );
  }
  return parts.join('\n\n');
}

export function appendPinnedAnswerToNote(params: {
  existingNote: string;
  lessonCode: string;
  question?: string;
  answer: string;
  citations?: ResearchCitation[];
  maxLength?: number;
}): { nextNote: string; truncated: boolean; wasFull: boolean; addedChars: number } {
  const maxLength = params.maxLength ?? MAX_NOTE_LENGTH;
  const current = params.existingNote || '';
  const remaining = maxLength - current.length;

  if (remaining < 40) {
    return { nextNote: current, truncated: false, wasFull: true, addedChars: 0 };
  }

  const lines: string[] = [`[AI - ${params.lessonCode}]`];
  if (params.question && params.question.trim()) {
    lines.push(`Hỏi: ${params.question.trim().replace(/\s+/g, ' ').slice(0, 200)}`);
  }
  lines.push(params.answer.trim());
  const validCitations = sanitizeCitations(params.citations ?? []).slice(0, 4);
  if (validCitations.length > 0) {
    lines.push('Nguồn:');
    for (const c of validCitations) {
      lines.push(`- ${c.title ? `${c.title}: ` : ''}${c.url}`);
    }
  }

  const separator = current.trim().length > 0 ? '\n\n---\n' : '';
  const addition = separator + lines.join('\n');

  if (current.length + addition.length <= maxLength) {
    return {
      nextNote: current + addition,
      truncated: false,
      wasFull: false,
      addedChars: addition.length,
    };
  }

  const suffix = '\n... (đã rút gọn do giới hạn 5000 ký tự)';
  const allowed = maxLength - current.length - suffix.length;
  if (allowed <= separator.length + 10) {
    return { nextNote: current, truncated: false, wasFull: true, addedChars: 0 };
  }
  const clipped = addition.slice(0, allowed).trimEnd() + suffix;
  return {
    nextNote: current + clipped,
    truncated: true,
    wasFull: false,
    addedChars: clipped.length,
  };
}

export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; label: string; url: string };

export function tokenizeInlineMarkdown(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\[[^\]]+\]\((?:[^()\s]|\([^()\s]*\))+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', text: raw.slice(1, -1) });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', text: raw.slice(2, -2) });
    } else if (raw.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)$/.exec(raw);
      if (linkMatch) {
        const safeUrl = normalizeSafeExternalUrl(linkMatch[2]);
        if (safeUrl) {
          tokens.push({ type: 'link', label: linkMatch[1], url: safeUrl });
        } else {
          tokens.push({ type: 'text', text: linkMatch[1] });
        }
      } else {
        tokens.push({ type: 'text', text: raw });
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', text: input.slice(lastIndex) });
  }
  return tokens;
}

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'code'; language: string; code: string }
  | { type: 'quote'; text: string };

export function parseSafeMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const normalized = (markdown || '').replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim().replace(/[^a-zA-Z0-9_+-]/g, '').slice(0, 24);
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ type: 'code', language, code: codeLines.join('\n') });
      continue;
    }

    // Heading
    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = Math.min(3, headingMatch[1].length) as 1 | 2 | 3;
      blocks.push({ type: 'heading', level, text: headingMatch[2].trim() });
      i += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push({ type: 'quote', text: quoteLines.join(' ').trim() });
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (join consecutive non-special lines)
    const paraLines: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function formatCitationDomain(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawUrl;
  }
}
