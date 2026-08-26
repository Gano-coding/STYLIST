/**
 * 小红书同款穿搭复刻 —— Cloudflare Worker。
 *
 * 为什么需要它：前端是纯静态站点（GitHub Pages），直接抓取小红书会被 CORS /
 * 签名 / 风控拦截，且无法安全保存 DeepSeek 密钥。由本 Worker 承接抓取与拆解：
 *   - POST /note     抓取笔记公开页（标题/封面/文案/图片）并解析
 *   - POST /analyze  调用 DeepSeek 拆解 look 构成（或对话式修改）
 *
 * 部署步骤（与 chat-worker 一致）：
 *   1) npm.cmd install -g wrangler
 *   2) npx wrangler login
 *   3) npx wrangler deploy server/xhs-worker.js --name stylist-xhs
 *   4) npx wrangler secret put DEEPSEEK_API_KEY --name stylist-xhs
 *   5) 前端构建时设置环境变量 VITE_XHS_PROXY_URL=https://stylist-xhs.<子域>.workers.dev
 */

import {
  parseXhsNoteFromHtml,
  callDeepSeek,
  buildDecomposeMessages,
  buildModifyMessages
} from "./xhsShared.mjs";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS }
  });
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

/** 抓取小红书笔记公开页并解析；不登录、不越权，只读公开可访问内容 */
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

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "POST") {
      return json({ error: "POST only" }, 405);
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "");

    // —— 抓取笔记 ——
    if (path.endsWith("/note")) {
      const body = await readJson(request);
      const target = typeof body?.url === "string" ? body.url.trim() : "";
      if (!/^https?:\/\//i.test(target)) {
        return json({ error: "需要合法的笔记链接 url" }, 400);
      }
      try {
        const note = await fetchNote(target);
        return json({ note });
      } catch (err) {
        return json({ error: `抓取失败：${String(err?.message || err)}` }, 502);
      }
    }

    // —— 拆解 / 对话修改 ——
    if (path.endsWith("/analyze")) {
      const apiKey = env.DEEPSEEK_API_KEY;
      if (!apiKey) {
        return json({ error: "server: DEEPSEEK_API_KEY not configured" }, 500);
      }
      const body = await readJson(request);
      const mode = body?.mode;
      const lang = body?.lang === "en" ? "en" : "zh";

      let messages;
      if (mode === "modify") {
        if (!body?.look || typeof body?.instruction !== "string" || !body.instruction.trim()) {
          return json({ error: "modify 需要 look 与 instruction" }, 400);
        }
        messages = buildModifyMessages(body.look, body.instruction.trim(), lang);
      } else {
        messages = buildDecomposeMessages(body?.note || {}, lang);
      }

      try {
        const reply = await callDeepSeek({ messages, apiKey });
        return json({ reply });
      } catch (err) {
        return json({ error: `拆解失败：${String(err?.message || err)}` }, 502);
      }
    }

    return json({ error: "not found" }, 404);
  }
};