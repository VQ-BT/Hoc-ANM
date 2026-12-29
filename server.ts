import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_ID = 'gemini-helium';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface IncomingHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface IncomingLessonContext {
  moduleTitle?: string;
  lessonCode?: string;
  lessonTitle?: string;
  summary?: string;
  objectives?: string[];
  sectionHeadings?: string[];
  keyExcerpts?: string[];
}

function clampString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function clampStringArray(val: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeHistory(val: unknown): IncomingHistoryItem[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter(
      (item): item is { role: unknown; text: unknown } =>
        Boolean(item) && typeof item === 'object',
    )
    .map((item) => ({
      role: item.role === 'assistant' ? ('assistant' as const) : ('user' as const),
      text: clampString(item.text, 4000),
    }))
    .filter((item) => item.text.length > 0)
    .slice(-12);
}

function sanitizeLessonContext(val: unknown): IncomingLessonContext {
  if (!val || typeof val !== 'object') return {};
  const obj = val as Record<string, unknown>;
  return {
    moduleTitle: clampString(obj.moduleTitle, 140),
    lessonCode: clampString(obj.lessonCode, 40),
    lessonTitle: clampString(obj.lessonTitle, 220),
    summary: clampString(obj.summary, 600),
    objectives: clampStringArray(obj.objectives, 8, 220),
    sectionHeadings: clampStringArray(obj.sectionHeadings, 12, 160),
    keyExcerpts: clampStringArray(obj.keyExcerpts, 6, 300),
  };
}

function isSafeHttpUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function extractCitationsFromSteps(steps: unknown): Array<{ url: string; title?: string }> {
  if (!Array.isArray(steps)) return [];
  const seen = new Set<string>();
  const citations: Array<{ url: string; title?: string }> = [];

  for (const step of steps) {
    if (!step || typeof step !== 'object') continue;
    const s = step as { type?: string; content?: unknown };
    if (s.type !== 'model_output' || !Array.isArray(s.content)) continue;
    for (const block of s.content) {
      if (!block || typeof block !== 'object') continue;
      const b = block as { type?: string; annotations?: unknown };
      if (b.type !== 'text' || !Array.isArray(b.annotations)) continue;
      for (const ann of b.annotations) {
        if (!ann || typeof ann !== 'object') continue;
        const a = ann as { type?: string; url?: unknown; title?: unknown };
        if (a.type === 'url_citation' && isSafeHttpUrl(a.url) && !seen.has(a.url)) {
          seen.add(a.url);
          const title = typeof a.title === 'string' && a.title.trim() ? a.title.trim().slice(0, 180) : undefined;
          citations.push({ url: a.url, ...(title ? { title } : {}) });
          if (citations.length >= 12) return citations;
        }
      }
    }
  }
  return citations;
}

function buildSystemInstruction(ctx: IncomingLessonContext, selectedQuote: string, useWebSearch: boolean): string {
  const sections: string[] = [
    'Bạn là giảng viên An ninh mạng Việt Nam giàu kinh nghiệm (dạy từ cơ bản đến thực chiến Red Team, Blue Team, SOC/DFIR và OWASP).',
    'Nhiệm vụ: Giải thích sâu, rõ ràng, dễ hiểu, có ví dụ đời thường khi phù hợp, trả lời hoàn toàn bằng tiếng Việt chuẩn mực.',
    'Quy tắc trình bày: Dùng Markdown gọn gàng (tiêu đề nhỏ, gạch đầu dòng, khối mã khi minh họa lệnh). Không viết lan man; ưu tiên giúp học viên hiểu bản chất và áp dụng ngay trong phòng Lab.',
    'Nguyên tắc an toàn: Chỉ hướng dẫn thực hành hợp pháp trong môi trường Lab cô lập (VirtualBox Host-Only, TryHackMe, PortSwigger Academy, hệ thống được ủy quyền). Từ chối hướng dẫn tấn công trái phép hoặc tạo mã độc khai thác hệ thống thật.',
  ];

  if (ctx.moduleTitle || ctx.lessonCode || ctx.lessonTitle) {
    sections.push(
      `Ngữ cảnh bài học hiện tại:\n- Môn học: ${ctx.moduleTitle || 'An ninh mạng'}\n- Bài học: ${ctx.lessonCode || ''} ${ctx.lessonTitle || ''}`.trim(),
    );
  }
  if (ctx.summary) {
    sections.push(`Tóm tắt bài học: ${ctx.summary}`);
  }
  if (ctx.objectives && ctx.objectives.length > 0) {
    sections.push(`Mục tiêu bài học:\n${ctx.objectives.map((o) => `- ${o}`).join('\n')}`);
  }
  if (ctx.sectionHeadings && ctx.sectionHeadings.length > 0) {
    sections.push(`Các đề mục trong bài: ${ctx.sectionHeadings.join(' | ')}`);
  }
  if (ctx.keyExcerpts && ctx.keyExcerpts.length > 0) {
    sections.push(`Trích đoạn giáo trình:\n${ctx.keyExcerpts.map((e) => `- ${e}`).join('\n')}`);
  }
  if (selectedQuote) {
    sections.push(`Học viên vừa bôi đen đoạn văn này trong bài để hỏi sâu:\n"${selectedQuote}"`);
  }
  if (useWebSearch) {
    sections.push('Chế độ tra cứu web đang bật: Hãy đối chiếu chuẩn mới nhất (CVE, OWASP, NIST, tài liệu chính thức) khi câu hỏi cần thông tin cập nhật.');
  }
  return sections.join('\n\n');
}

function mapGeminiErrorMessage(err: unknown): string {
  const status =
    err && typeof err === 'object' && 'status' in err && typeof (err as { status?: unknown }).status === 'number'
      ? (err as { status: number }).status
      : undefined;
  const rawMessage = err instanceof Error ? err.message : String(err || '');
  const upper = rawMessage.toUpperCase();

  if (status === 400 && upper.includes('API_KEY')) {
    return 'Khóa Gemini API chưa hợp lệ. Hãy kiểm tra lại khóa trong mục Settings > Secrets.';
  }
  if (status === 403 || upper.includes('PERMISSION_DENIED') || upper.includes('API_KEY_INVALID')) {
    return 'Không có quyền truy cập Gemini API. Hãy kiểm tra lại khóa API trong mục Settings > Secrets.';
  }
  if (status === 429 || upper.includes('RESOURCE_EXHAUSTED')) {
    return 'Đã chạm giới hạn lượt gọi Gemini API (429). Vui lòng đợi ít phút rồi thử lại hoặc kiểm tra gói API trong Settings > Secrets.';
  }
  if (status === 404 || upper.includes('NOT_FOUND')) {
    return 'Không tìm thấy mô hình AI được cấu hình. Vui lòng thử lại sau.';
  }
  return 'Không thể kết nối trợ lý AI lúc này. Vui lòng thử lại sau ít giây.';
}

function writeSseEvent(res: express.Response, payload: Record<string, unknown>): void {
  if (res.writableEnded || res.destroyed) return;
  res.write(`data: ${JSON.stringify(payload)}\n\n`);
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.post('/api/ai/research', async (req, res) => {
    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const question = clampString(body.question, 2000);
    const selectedText = clampString(body.selectedText, 2000);
    const useWebSearch = Boolean(body.useWebSearch);
    const lessonContext = sanitizeLessonContext(body.lessonContext);
    const history = sanitizeHistory(body.history);

    if (!question) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi cần nghiên cứu.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Hãy kiểm tra mục Settings > Secrets.',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof res.flushHeaders === 'function') {
      res.flushHeaders();
    }

    let closed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        closed = true;
      }
    });

    const heartbeat = setInterval(() => {
      if (closed || res.writableEnded || res.destroyed) return;
      res.write(': ping\n\n');
    }, 10000);

    const userPromptText = selectedText
      ? `Về đoạn trích: "${selectedText}"\n\nCâu hỏi của tôi: ${question}`
      : question;

    const inputSteps = [
      ...history.map((h) => ({
        type: (h.role === 'assistant' ? 'model_output' : 'user_input') as 'model_output' | 'user_input',
        content: [{ type: 'text' as const, text: h.text }],
      })),
      {
        type: 'user_input' as const,
        content: [{ type: 'text' as const, text: userPromptText }],
      },
    ];

    const systemInstruction = buildSystemInstruction(lessonContext, selectedText, useWebSearch);
    const tools = useWebSearch ? [{ type: 'google_search' as const }] : undefined;

    try {
      const stream = await ai.interactions.create({
        model: MODEL_ID,
        input: inputSteps,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        ...(tools ? { tools } : {}),
        stream: true,
        store: false,
      });

      const collectedCitations = new Map<string, { url: string; title?: string }>();
      let emittedText = false;

      for await (const event of stream) {
        if (closed) break;
        const ev = event as {
          event_type?: string;
          delta?: { type?: string; text?: string };
          step?: { type?: string; content?: unknown };
          interaction?: { steps?: unknown };
        };

        if (ev.event_type === 'step.delta' && ev.delta?.type === 'text' && ev.delta.text) {
          emittedText = true;
          writeSseEvent(res, { type: 'delta', text: ev.delta.text });
        } else if (ev.event_type === 'step.stop' && ev.step) {
          for (const c of extractCitationsFromSteps([ev.step])) {
            collectedCitations.set(c.url, c);
          }
        } else if (ev.event_type === 'interaction.completed' && ev.interaction?.steps) {
          for (const c of extractCitationsFromSteps(ev.interaction.steps)) {
            collectedCitations.set(c.url, c);
          }
        }
      }

      if (!closed) {
        if (!emittedText) {
          writeSseEvent(res, {
            type: 'error',
            message: 'Trợ lý AI chưa trả về nội dung cho câu hỏi này. Vui lòng thử lại hoặc diễn đạt câu hỏi rõ hơn.',
          });
        } else {
          if (collectedCitations.size > 0) {
            writeSseEvent(res, {
              type: 'citations',
              citations: Array.from(collectedCitations.values()).slice(0, 12),
            });
          }
          writeSseEvent(res, { type: 'done' });
        }
        res.end();
      }
    } catch (err) {
      if (!closed) {
        writeSseEvent(res, { type: 'error', message: mapGeminiErrorMessage(err) });
        res.end();
      }
    } finally {
      clearInterval(heartbeat);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get(/^(?!\/api\/).*/, (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('App build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CyberPath server listening on http://localhost:${PORT}`);
  });
}

void createServer();
