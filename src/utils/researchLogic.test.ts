import assert from 'node:assert/strict';
import test from 'node:test';
import {
  appendPinnedAnswerToNote,
  buildNotebookLmPrompt,
  isValidNotebookLmUrl,
  normalizeNotebookLmUrl,
  normalizeSafeExternalUrl,
  parseSafeMarkdownBlocks,
  sanitizeCitations,
  tokenizeInlineMarkdown,
  trimChatHistory,
} from './researchLogic';

test('isValidNotebookLmUrl allows empty and valid https notebooklm.google.com URLs only', () => {
  assert.equal(isValidNotebookLmUrl(''), true);
  assert.equal(isValidNotebookLmUrl('   '), true);
  assert.equal(isValidNotebookLmUrl('https://notebooklm.google.com/notebook/abc-123'), true);
  assert.equal(isValidNotebookLmUrl('https://notebooklm.google.com/'), true);
  assert.equal(isValidNotebookLmUrl('http://notebooklm.google.com/notebook/abc'), false);
  assert.equal(isValidNotebookLmUrl('https://evil.example/notebook/abc'), false);
  assert.equal(isValidNotebookLmUrl('https://notebooklm.google.com.evil.example/'), false);
  assert.equal(isValidNotebookLmUrl('javascript:alert(1)'), false);
  assert.equal(isValidNotebookLmUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(normalizeNotebookLmUrl('javascript:alert(1)'), '');
});

test('normalizeSafeExternalUrl blocks dangerous schemes', () => {
  assert.equal(normalizeSafeExternalUrl('https://owasp.org/Top10/'), 'https://owasp.org/Top10/');
  assert.equal(normalizeSafeExternalUrl('http://example.com'), 'http://example.com/');
  assert.equal(normalizeSafeExternalUrl('javascript:alert(1)'), null);
  assert.equal(normalizeSafeExternalUrl('vbscript:msgbox(1)'), null);
  assert.equal(normalizeSafeExternalUrl('data:text/html,hi'), null);
});

test('sanitizeCitations deduplicates and drops invalid URLs', () => {
  const result = sanitizeCitations([
    { url: 'https://owasp.org', title: 'OWASP' },
    { url: 'https://owasp.org', title: 'Duplicate' },
    { url: 'javascript:alert(1)', title: 'Bad' },
    { url: 'https://nvd.nist.gov', title: 'NVD' },
  ]);
  assert.equal(result.length, 2);
  assert.equal(result[0].title, 'OWASP');
  assert.equal(result[1].url, 'https://nvd.nist.gov/');
});

test('buildNotebookLmPrompt includes lesson context, quote, and question', () => {
  const prompt = buildNotebookLmPrompt({
    moduleTitle: 'Môn 5: Web & Bảo mật',
    lessonCode: 'Bài 5.3',
    lessonTitle: 'Authentication vs Authorization',
    selectedQuote: 'IDOR là lỗi kiểm tra quyền sở hữu đối tượng',
    question: 'IDOR khác CSRF như thế nào?',
  });
  assert.ok(prompt.includes('Học An ninh mạng'));
  assert.ok(prompt.includes('Bài 5.3'));
  assert.ok(prompt.includes('IDOR là lỗi kiểm tra quyền sở hữu đối tượng'));
  assert.ok(prompt.includes('IDOR khác CSRF như thế nào?'));
});

test('appendPinnedAnswerToNote appends normally and truncates near 5000 char cap', () => {
  const normal = appendPinnedAnswerToNote({
    existingNote: 'Ghi chú ban đầu',
    lessonCode: 'Bài 1.1',
    question: 'RAM khác SSD?',
    answer: 'RAM nhanh nhưng mất dữ liệu khi tắt nguồn.',
    citations: [{ url: 'https://example.com', title: 'Ví dụ' }],
  });
  assert.equal(normal.wasFull, false);
  assert.equal(normal.truncated, false);
  assert.ok(normal.nextNote.includes('[AI - Bài 1.1]'));
  assert.ok(normal.nextNote.includes('https://example.com/'));

  const nearFull = appendPinnedAnswerToNote({
    existingNote: 'A'.repeat(4920),
    lessonCode: 'Bài 1.1',
    question: 'Hỏi dài',
    answer: 'B'.repeat(500),
  });
  assert.equal(nearFull.wasFull, false);
  assert.equal(nearFull.truncated, true);
  assert.ok(nearFull.nextNote.length <= 5000);
  assert.ok(nearFull.nextNote.includes('rút gọn'));

  const completelyFull = appendPinnedAnswerToNote({
    existingNote: 'A'.repeat(4985),
    lessonCode: 'Bài 1.1',
    answer: 'Nội dung mới',
  });
  assert.equal(completelyFull.wasFull, true);
  assert.equal(completelyFull.addedChars, 0);
});

test('trimChatHistory caps count and serialized JSON size', () => {
  const many = Array.from({ length: 45 }, (_, idx) => ({
    id: `msg-${idx}`,
    role: (idx % 2 === 0 ? 'user' : 'assistant') as 'user' | 'assistant',
    text: `Tin nhắn số ${idx}`,
    createdAtMs: 1000 + idx,
  }));
  const trimmed = trimChatHistory(many, 30);
  assert.equal(trimmed.length, 30);
  assert.equal(trimmed[0].id, 'msg-15');

  const huge = Array.from({ length: 15 }, (_, idx) => ({
    id: `h-${idx}`,
    role: 'assistant' as const,
    text: 'X'.repeat(5000),
    createdAtMs: idx,
  }));
  const bounded = trimChatHistory(huge, 30);
  assert.ok(JSON.stringify(bounded).length <= 40000);
  assert.ok(bounded.length < huge.length);
});

test('parseSafeMarkdownBlocks parses headings, lists, code, quote and neutralizes unsafe links', () => {
  const md = [
    '## Tổng quan',
    'Đây là **đoạn văn** có `code` và [bấm](javascript:alert(1)) cùng [OWASP](https://owasp.org).',
    '- Mục A',
    '- Mục B',
    '1. Bước 1',
    '2. Bước 2',
    '> Lưu ý thực tế',
    '```bash',
    'nmap -sS 127.0.0.1',
    '```',
  ].join('\n');

  const blocks = parseSafeMarkdownBlocks(md);
  assert.equal(blocks[0].type, 'heading');
  assert.equal(blocks[1].type, 'paragraph');
  assert.equal(blocks[2].type, 'ul');
  assert.equal(blocks[3].type, 'ol');
  assert.equal(blocks[4].type, 'quote');
  assert.equal(blocks[5].type, 'code');

  const inline = tokenizeInlineMarkdown(
    'Xem [x](javascript:alert(1)) và [y](https://owasp.org) cùng **đậm** và `ls`',
  );
  assert.ok(inline.some((t) => t.type === 'text' && t.text === 'x'));
  assert.ok(!inline.some((t) => t.type === 'text' && t.text.includes(')')));
  assert.ok(!inline.some((t) => t.type === 'link' && t.url.includes('javascript')));
  assert.ok(inline.some((t) => t.type === 'link' && t.url === 'https://owasp.org/'));
  assert.ok(inline.some((t) => t.type === 'bold' && t.text === 'đậm'));
  assert.ok(inline.some((t) => t.type === 'code' && t.text === 'ls'));
});
