/**
 * 开发环境专用：把 /api/chat 请求转发给 DeepSeek 官方 OpenAI 兼容接口。
 * 只用于本地 `npm run dev`，密钥从 .env.local 的 DEEPSEEK_API_KEY 读取（已被 gitignore）。
 * 生产环境（GitHub Pages 纯静态）没有这层转发，前端改为调用 Cloudflare Worker
 * （见 server/chat-worker.js），用 VITE_CHAT_PROXY_URL 指定其地址。
 */
const DEEPSEEK_ENDPOINT = "https://api.deepseek.com/chat/completions";
const MODEL = "deepseek-chat";

/** 调用 DeepSeek 对话接口，返回 assistant 回复文本；出错时抛异常。 */
export async function chatWithDeepSeek({ messages, apiKey, timeoutMs = 20000 }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(DEEPSEEK_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({ model: MODEL, messages, temperature: 0.8, max_tokens: 300, stream: false }),
      signal: controller.signal
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`deepseek ${res.status}: ${text.slice(0, 200)}`);
    }
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("deepseek empty content");
    return reply;
  } finally {
    clearTimeout(timer);
  }
}