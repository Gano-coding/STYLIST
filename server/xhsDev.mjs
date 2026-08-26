/**
 * 本地开发专用：为 /api/xhs 提供转发（笔记抓取 + DeepSeek 拆解/修改）。
 * 由 vite.config.js 挂载；生产环境（GitHub Pages 纯静态）改用 Cloudflare Worker
 * （见 server/xhs-worker.js），前端用 VITE_XHS_PROXY_URL 指定其地址。
 */
import {
  parseXhsNoteFromHtml,
  callDeepSeek,
  buildDecomposeMessages,
  buildModifyMessages
} from "./xhsShared.mjs";

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

/** 抓取笔记公开页并解析（仅开发环境用） */
async function fetchNote(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": USER_AGENT, Accept: "text/html" },
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`fetch ${res.status}`);
    const html = await res.text();
    const note = parseXhsNoteFromHtml(html, res.url || url);
    if (!note.title && !note.desc && note.images.length === 0) {
      throw new Error("页面未解析到笔记内容，可能触发了风控");
    }
    return note;
  } finally {
    clearTimeout(timer);
  }
}

/** 处理 /api/xhs 请求（note / analyze），返回 { status, body } */
export async function handleXhsRequest(path, body, apiKey) {
  const cleanPath = String(path || "").replace(/\/+$/, "");

  if (cleanPath.endsWith("/note")) {
    const target = typeof body?.url === "string" ? body.url.trim() : "";
    if (!/^https?:\/\//i.test(target)) {
      return { status: 400, body: { error: "需要合法的笔记链接 url" } };
    }
    try {
      return { status: 200, body: { note: await fetchNote(target) } };
    } catch (err) {
      return { status: 502, body: { error: `抓取失败：${String(err?.message || err)}` } };
    }
  }

  if (cleanPath.endsWith("/analyze")) {
    if (!apiKey) {
      return { status: 503, body: { error: "DEEPSEEK_API_KEY 未配置：在 .env.local 写入后重启 dev" } };
    }
    const mode = body?.mode;
    const lang = body?.lang === "en" ? "en" : "zh";
    let messages;
    if (mode === "modify") {
      if (!body?.look || typeof body?.instruction !== "string" || !body.instruction.trim()) {
        return { status: 400, body: { error: "modify 需要 look 与 instruction" } };
      }
      messages = buildModifyMessages(body.look, body.instruction.trim(), lang);
    } else {
      messages = buildDecomposeMessages(body?.note || {}, lang);
    }
    try {
      const reply = await callDeepSeek({ messages, apiKey });
      return { status: 200, body: { reply } };
    } catch (err) {
      return { status: 502, body: { error: `拆解失败：${String(err?.message || err)}` } };
    }
  }

  return { status: 404, body: { error: "not found" } };
}