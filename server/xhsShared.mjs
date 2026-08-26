/**
 * 小红书「同款穿搭复刻」共享逻辑。
 *
 * 同时被两处复用：
 *   - server/xhs-worker.js          —— 生产环境 Cloudflare Worker（持有 DeepSeek 密钥）
 *   - server/xhsDev.mjs（vite 代理）—— 本地开发 /api/xhs 转发
 *
 * 这里只依赖 Fetch API 与标准对象，不依赖 Node 专属能力，保证两端一致。
 */

const DEEPSEEK_ENDPOINT = "https://api.deepseek.com/chat/completions";
const MODEL = "deepseek-chat";

/* ————————————— 小红书笔记 HTML 解析（best-effort） ————————————— */

function decodeEntities(str) {
  return (str || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

/** 抓取页面里所有 <meta> 标签，返回 {property/name -> content} 的映射 */
function extractMetaMap(html) {
  const map = {};
  const re = /<meta[^>]+>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const tag = m[0];
    const keyMatch = tag.match(/(?:property|name)=["']([^"']+)["']/i);
    const valMatch = tag.match(/content=["']([^"']*)["']/i);
    if (!keyMatch || !valMatch) continue;
    const key = keyMatch[1].toLowerCase();
    if (map[key] === undefined) map[key] = decodeEntities(valMatch[1]);
  }
  return map;
}

/** 从 window.__INITIAL_STATE__ 这类内联 JSON 里尽量抠出笔记标题/正文/图片列表 */
function extractStatePayload(html) {
  const result = { title: "", desc: "", images: [] };
  // 常见挂载点：window.__INITIAL_STATE__ = {...} 或 <script>JSON
  const stateMatch =
    html.match(/window\.__INITIAL_STATE__\s*=\s*(\{.*?\})\s*<\/script>/s) ||
    html.match(/<script[^>]*id=["']initial-state["'][^>]*>([\s\S]*?)<\/script>/i);

  let raw = null;
  if (stateMatch) raw = stateMatch[1];
  else {
    // 退而求其次：找 "noteDetailMap" 之类键附近的内容
    const idx = html.indexOf("noteDetailMap");
    if (idx !== -1) raw = html.slice(idx, idx + 80000);
  }
  if (!raw) return result;

  // 去掉注释与尾部多余内容，尝试安全解析
  const cleaned = raw.replace(/^\s*=/g, "").replace(/;\s*$/g, "").trim();
  try {
    const obj = JSON.parse(cleaned);
    result.title = firstString(obj, ["title", "displayTitle"]);
    result.desc = firstString(obj, ["desc", "content", "description"]);
    result.images = collectImageUrls(obj);
  } catch {
    // 解析不了就算了，交给 og meta
  }
  return result;
}

/** 从 JSON 对象里递归取第一个非空字符串（按候选键顺序） */
function firstString(obj, keys) {
  for (const k of keys) {
    const v = findValue(obj, k);
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function collectImageUrls(obj) {
  const urls = new Set();
  const seen = new Set();
  (function walk(node) {
    if (!node || seen.has(node)) return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    if (typeof node === "object") {
      seen.add(node);
      const url = node.url || node.imageUrl || node.originUrl || node.cover;
      if (typeof url === "string" && /^https?:\/\//i.test(url)) {
        // 优先保留大图，去掉头像等明显不是穿搭图的
        if (!/avatar|icon|logo|emoji/i.test(url)) urls.add(url);
      }
      const keys = ["imageList", "image_list", "images", "note", "noteList", "noteDetailMap"];
      Object.keys(node).forEach((k) => {
        if (keys.includes(k) || k.toLowerCase().includes("note")) walk(node[k]);
        else if (typeof node[k] === "string" && /^https?:\/\//i.test(node[k]) && /\.(jpg|jpeg|png|webp)/i.test(node[k])) {
          urls.add(node[k]);
        }
      });
    }
  })(obj);
  return Array.from(urls);
}

function findValue(obj, key) {
  if (!obj || typeof obj !== "object") return undefined;
  if (obj[key] !== undefined) return obj[key];
  if (Array.isArray(obj)) return undefined;
  for (const k of Object.keys(obj)) {
    const v = findValue(obj[k], key);
    if (v !== undefined) return v;
  }
  return undefined;
}

/** 解析笔记 HTML → 结构化笔记数据 */
export function parseXhsNoteFromHtml(html, finalUrl) {
  const meta = extractMetaMap(html);
  const state = extractStatePayload(html);

  const title = state.title || meta["og:title"] || meta["twitter:title"] || "";
  const desc = state.desc || meta["og:description"] || meta["description"] || meta["twitter:description"] || "";

  let images = state.images;
  if (images.length === 0) {
    const cover = meta["og:image"] || meta["twitter:image"];
    if (cover) images = [cover];
  }

  const author =
    meta["og:site_name"] && meta["og:site_name"] !== "小红书" ? meta["og:site_name"] : "";

  return {
    url: finalUrl || meta["og:url"] || "",
    title: decodeEntities(title).trim(),
    desc: decodeEntities(desc).trim(),
    cover: images[0] || "",
    images,
    author: typeof author === "string" ? author.trim() : ""
  };
}

/* ————————————— DeepSeek 调用 ————————————— */

/** 调用 DeepSeek 官方 OpenAI 兼容接口，返回 assistant 文本；出错抛异常 */
export async function callDeepSeek({ messages, apiKey, temperature = 0.4, maxTokens = 900 }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(DEEPSEEK_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({ model: MODEL, messages, temperature, max_tokens: maxTokens, stream: false }),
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

/* ————————————— Prompt 构造 ————————————— */

/**
 * 破解笔记里的穿搭构成。要求模型输出纯 JSON，前端本地无模型时也有一份同构兜底。
 */
const DECOMPOSE_SYSTEM = [
  "你是资深穿搭拆解师。根据用户给的小红书笔记标题与文案，拆解这套 look 的构成。",
  "你只输出一个 JSON 对象，不要 Markdown、不要解释、不要代码块围栏。",
  "JSON 结构必须为：",
  '{"style_tags":["风格标签1","风格标签2"],"scene":"适合场合","palette":["颜色1","颜色2"],"formula":"一句话穿搭公式","slots":[{"part":"top|bottom|shoes|accessory","label":"上装/下装/鞋包/配饰","item":"单品描述","color":"颜色","note":"要点"}]}',
  "slots 至少包含 top 和 bottom；items 用中文短句，颜色用中文。",
  "若笔记信息不足，就基于常见穿搭常识合理推断，但风格标签尽量贴合原文。"
].join("\n");

export function buildDecomposeMessages(note, lang = "zh") {
  const text = [note.title, note.desc].filter(Boolean).join("\n").slice(0, 3000);
  const user =
    lang === "zh"
      ? `请拆解下面这套穿搭的构成：\n${text || "（无文字，请根据常见风格推断）"}`
      : `Please break down the composition of this outfit:\n${text || "(no text, infer from common styles)"}`;
  return [
    { role: "system", content: DECOMPOSE_SYSTEM },
    { role: "user", content: user }
  ];
}

/**
 * 对话式修改：把当前 look 结构 + 用户需求交给模型，让其返回「修改后的全新 look JSON」。
 * 若用户只是闲聊/询问，也允许返回纯文本；前端根据是否含 JSON 判定。
 */
const MODIFY_SYSTEM = [
  "你是穿搭造型师，正在帮用户按需求调整一套已有的穿搭方案。",
  "用户的当前 look 是一个 JSON（见 user 里的 currentLook）。",
  "如果用户明确要求修改（换单品/换风格/换颜色/换场合/加配饰等），你只输出修改后的完整 look JSON，结构必须与 currentLook 完全一致，不要 Markdown、不要解释。",
  "如果用户只是闲聊或询问（不是修改指令），则输出一句简洁的中文答复（不含 JSON）。"
].join("\n");

export function buildModifyMessages(currentLook, instruction, lang = "zh") {
  const user =
    lang === "zh"
      ? `当前穿搭方案 currentLook：\n${JSON.stringify(currentLook)}\n\n用户要求：${instruction}`
      : `Current look (currentLook):\n${JSON.stringify(currentLook)}\n\nUser request: ${instruction}`;
  return [
    { role: "system", content: MODIFY_SYSTEM },
    { role: "user", content: user }
  ];
}

/** 从模型回文里提取 JSON：剥离代码围栏，取首尾花括号之间的内容 */
export function parseModelJson(text) {
  if (!text) return null;
  let t = text.trim();
  // 去掉 ```json ... ``` 围栏
  t = t.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(t.slice(start, end + 1));
  } catch {
    return null;
  }
}