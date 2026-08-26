// 嘟嘟对话回复逻辑：
// 优先调用真实大模型（DeepSeek，经服务端代理转发以隐藏 API 密钥），
// 代理不可用 / 超时 / 报错时自动降级为下方基于关键词匹配的本地话术，
// 保证生产环境（GitHub Pages 纯静态）与离线环境下对话不中断。
// 密钥申请与代理部署步骤见 server/chat-worker.js 注释。

const groups = [
  {
    name: "office",
    keywords: ["通勤", "上班", "职场", "office", "work"],
    zh: [
      "通勤穿搭推荐白衬衫 + 高腰直筒裤，简约利落又显高级，外搭一件西装外套更专业。",
      "上班穿搭可以试试针织衫配西裤，舒适又不失干练感。",
      "职场look建议选低调的莫兰迪色系，简洁剪裁最稳妥。"
    ],
    en: [
      "For office wear, go with a white shirt and high-waisted straight pants, add a blazer for a polished, professional look.",
      "Try a knit top with tailored trousers for a comfortable yet sharp office outfit.",
      "For work, stick to muted tones and clean silhouettes for a put-together look."
    ]
  },
  {
    name: "date",
    keywords: ["约会", "情人节", "date"],
    zh: [
      "约会穿搭走温柔有记忆点的路线：小香风外套配直筒裤，或一条修身连衣裙，加一点小首饰点缀就很好看。",
      "约会可以选一条浅色系连衣裙，搭配一点点闪耀的配饰，甜美又不过分。",
      "想让约会造型出彩，试试外套内搭一件亮色小背心，层次感拉满。"
    ],
    en: [
      "For a date, try a soft tweed jacket with straight-leg pants, or a fitted dress with delicate jewelry for a memorable look.",
      "A light-colored dress with a touch of sparkly accessories works great for a date, sweet but not too much.",
      "Layer a bright camisole under a jacket for extra dimension on date night."
    ]
  },
  {
    name: "slim",
    keywords: ["显瘦", "遮肉", "slim"],
    zh: [
      "显瘦的关键在收腰和垂坠感，高腰单品 + 直筒或A字剪裁最稳，避免过于紧身的面料。",
      "想显瘦可以选竖条纹或深色系单品，视觉拉长比例效果很好。",
      "V领设计和高腰线是显瘦利器，搭配垂坠面料的裤子或裙子会更有效果。"
    ],
    en: [
      "The trick to a slimming look is a defined waist and drapey fabric — high-waisted, straight or A-line cuts work best.",
      "Vertical stripes or darker tones can visually elongate your silhouette for a slimmer look.",
      "V-necklines and high waistlines paired with flowy fabrics are great slimming tricks."
    ]
  },
  {
    name: "color",
    keywords: ["颜色", "配色", "color"],
    zh: [
      "配色可以试试同色系深浅搭配，简单又不容易出错。",
      "如果不确定怎么配色，中性色打底加一件亮色单品点缀就很出彩。",
      "黑白灰是万能底色，加一点点鲜艳的配饰或鞋子就能提亮整体。"
    ],
    en: [
      "Try tonal dressing, pairing shades of the same color for an easy, foolproof combo.",
      "If you're unsure, keep neutrals as the base and add one bright statement piece.",
      "Black, white and gray are safe bases — a pop of color in shoes or accessories brightens things up."
    ]
  },
  {
    name: "shoes",
    keywords: ["鞋子", "鞋", "shoes"],
    zh: [
      "百搭鞋子推荐小白鞋或乐福鞋，几乎任何风格都能驾驭。",
      "如果想有气质加成，一双尖头单鞋或短靴会很显腿型。",
      "运动风穿搭配一双复古跑鞋，休闲又不失潮流感。"
    ],
    en: [
      "White sneakers or loafers are versatile picks that go with almost any style.",
      "Pointed-toe flats or ankle boots can elevate your look and flatter your legs.",
      "Retro-style running shoes pair well with casual streetwear for a trendy vibe."
    ]
  },
  {
    name: "height",
    keywords: ["身高", "个子", "height"],
    zh: [
      "个子偏矮的话，高腰单品和露脚踝的裤长会让比例更好看。",
      "身高不是问题，选对垂坠感面料和纵向线条一样能穿出高挑感。",
      "如果身高偏高，可以多尝试宽松或oversize的单品，会很有气场。"
    ],
    en: [
      "If you're on the shorter side, high-waisted pieces and ankle-length pants help lengthen your proportions.",
      "Height isn't everything — drapey fabrics and vertical lines can still create a tall, lean look.",
      "If you're tall, oversized or relaxed-fit pieces can look effortlessly cool on you."
    ]
  },
  {
    name: "hello",
    keywords: ["你好", "嗨", "hello", "hi"],
    zh: [
      "嗨～很高兴见到你，想聊聊今天穿什么吗？",
      "你好呀，我是你的AI造型师，有什么穿搭问题都可以问我～",
      "嗨！今天想尝试什么风格呢？"
    ],
    en: [
      "Hi there! Nice to meet you, want to chat about what to wear today?",
      "Hello, I'm your AI stylist, feel free to ask me anything about fashion!",
      "Hey! What style are you feeling like trying today?"
    ]
  },
  {
    name: "thanks",
    keywords: ["谢谢", "感谢", "thanks", "thank you"],
    zh: [
      "不客气～随时来找我聊穿搭！",
      "能帮到你就太好了，有其他问题随时问我～",
      "不用谢，祝你今天穿得漂漂亮亮！"
    ],
    en: [
      "You're welcome! Come chat with me anytime about styling.",
      "Glad I could help, feel free to ask me anything else!",
      "No worries, hope you look great today!"
    ]
  }
];

const fallbacks = {
  zh: [
    "这个我需要再想想，你可以告诉我更多细节吗？比如场合或者喜欢的颜色。",
    "不如去做一下我们的穿搭测试，我会帮你匹配更适合的风格！",
    "可以去逛逛商城，说不定能找到灵感单品～"
  ],
  en: [
    "Let me think about that — can you tell me more, like the occasion or a color you like?",
    "Why not take our style quiz? I'll help match you with a look that suits you!",
    "You could browse the shop too, might spark some ideas!"
  ]
};

/* ——— 真实大模型接入（DeepSeek 经服务端代理） ——— */

// 生产环境：构建时用 VITE_CHAT_PROXY_URL 指向 Cloudflare Worker（见 server/chat-worker.js）。
// 本地开发：默认走 vite 的 /api/chat 转发（见 vite.config.js + server/deepseekChat.mjs）。
const CHAT_PROXY_URL =
  import.meta.env.VITE_CHAT_PROXY_URL ||
  (import.meta.env.DEV ? "/api/chat" : "");

const DUDU_SYSTEM_PROMPTS = {
  zh:
    "你是「嘟嘟」，Stylist 应用里的红熊猫 AI 造型师，性格软萌、热情，像朋友一样聊天。" +
    "只聊穿搭、风格、购物与日常话题；用简洁、口语化、温暖的中文回答，控制在 2~4 句话以内。" +
    "不要使用 Markdown、链接或 emoji，用自然的短句，偶尔带一点可爱的语气词。",
  en:
    "You are Dudu, a red panda AI stylist in the Stylist app — soft, warm and chatty like a friend. " +
    "Only talk about fashion, style, shopping and everyday life; answer in short, casual, friendly English, 2-4 sentences max. " +
    "No Markdown, links or emoji; use natural short sentences with a touch of cuteness."
};

/** 本地兜底：关键词匹配话术（无网络 / 无代理时的降级逻辑） */
function keywordReply(text, lang = "zh") {
  const normalized = (text || "").toLowerCase();
  const matched = groups.find((group) => group.keywords.some((k) => normalized.includes(k.toLowerCase())));
  if (matched) {
    const pool = matched[lang] || matched.zh;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const pool = fallbacks[lang] || fallbacks.zh;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** 把聊天历史 + 当前输入整理成 DeepSeek 的 messages（跳过图片消息） */
function buildMessages(history, text, lang) {
  const messages = [{ role: "system", content: DUDU_SYSTEM_PROMPTS[lang] || DUDU_SYSTEM_PROMPTS.zh }];
  (history || []).forEach((m) => {
    if (!m || m.image || !m.text) return;
    messages.push({ role: m.role === "user" ? "user" : "assistant", content: m.text });
  });
  messages.push({ role: "user", content: text });
  return messages;
}

async function chatWithProxy(messages) {
  if (!CHAT_PROXY_URL) throw new Error("no chat proxy configured");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(CHAT_PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`chat proxy ${res.status}`);
    const data = await res.json();
    const reply = (data?.reply || "").trim();
    if (!reply) throw new Error("empty reply");
    return reply;
  } finally {
    clearTimeout(timer);
  }
}

export async function getStylistReply(text, lang = "zh", history = []) {
  const normalized = (text || "").trim();
  try {
    if (CHAT_PROXY_URL) {
      return await chatWithProxy(buildMessages(history, normalized, lang));
    }
  } catch (err) {
    console.warn("[stylistAgent] 大模型不可用，降级为本地话术：", err);
  }
  await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 400));
  return keywordReply(normalized, lang);
}

export const quickReplies = {
  zh: ["今天穿什么", "约会穿搭", "黑色配什么颜色"],
  en: ["What to wear today", "Date outfit ideas", "What goes with black"]
};

/** 收到穿搭照片后的反问（索要风格标签） */
export const photoAskReplies = {
  zh: "哇，这套收到啦，已存进你的穿搭库～这套是什么风格呀？（比如「新中式」「复古」，回「算了」就先不标）",
  en: "Love it — saved to your lookbook! What style is this look? (e.g. \"New Chinese\", \"Vintage\" — or say \"skip\")"
};

/** 贴上标签后的确认 */
export function photoTaggedReply(tags, lang = "zh") {
  const label = tags.join(lang === "zh" ? "、" : ", ");
  return lang === "zh"
    ? `已贴上「${label}」标签，随时来穿搭库找它～`
    : `Tagged "${label}" — find it in your lookbook anytime!`;
}

/** 用户放弃打标时的确认 */
export const photoNoTagReplies = {
  zh: "好嘞，先原样存进穿搭库啦～",
  en: "No problem, saved as is!"
};

const SKIP_TAG_WORDS = ["算了", "不用", "跳过", "不标", "skip", "no", "nah", "pass"];

/** 判断用户回复是否表示跳过打标签 */
export function isSkipTag(text) {
  const normalized = (text || "").trim().toLowerCase();
  return SKIP_TAG_WORDS.some((w) => normalized === w.toLowerCase());
}

/** 把用户回复拆成标签列表（支持逗号/顿号/空格分隔，最多 3 个） */
export function parseTagReply(text) {
  return (text || "")
    .split(/[,，、\/\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);
}
