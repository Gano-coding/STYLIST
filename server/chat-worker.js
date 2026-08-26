/**
 * 嘟嘟对话的 DeepSeek 代理（Cloudflare Worker）。
 *
 * 为什么需要它：前端是纯静态站点（GitHub Pages），无法安全保存 API 密钥；
 * 由这个 Worker 持有密钥并转发给 DeepSeek 官方 OpenAI 兼容接口，前端只访问
 * 这个 Worker 的公网地址，密钥不会暴露到浏览器。
 *
 * 部署步骤（需先注册 Cloudflare 账号）：
 *   1) 安装 wrangler：npm.cmd install -g wrangler
 *   2) 登录：npx wrangler login
 *   3) 部署：npx wrangler deploy server/chat-worker.js --name stylist-chat
 *   4) 注入密钥（secret 不会进入代码仓库）：
 *      npx wrangler secret put DEEPSEEK_API_KEY --name stylist-chat
 *   5) 记下输出的 https://stylist-chat.<你的子域>.workers.dev，
 *      构建前端时设置环境变量 VITE_CHAT_PROXY_URL=该地址。
 *
 * DeepSeek API Key 申请：https://platform.deepseek.com → 充值 → API Keys → 创建。
 */

const DEEPSEEK_ENDPOINT = "https://api.deepseek.com/chat/completions";
const MODEL = "deepseek-chat";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "POST") {
      return json({ error: "POST only" }, 405);
    }

    const apiKey = env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return json({ error: "server: DEEPSEEK_API_KEY not configured" }, 500);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid JSON body" }, 400);
    }

    const messages = payload?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return json({ error: "messages is required" }, 400);
    }

    let upstream;
    try {
      upstream = await fetch(DEEPSEEK_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          temperature: 0.8,
          max_tokens: 300,
          stream: false
        })
      });
    } catch {
      return json({ error: "upstream unreachable" }, 502);
    }

    if (!upstream.ok) {
      const text = await upstream.text();
      return json({ error: `upstream ${upstream.status}: ${text.slice(0, 200)}` }, 502);
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return json({ error: "upstream returned no content" }, 502);
    }
    return json({ reply });
  }
};