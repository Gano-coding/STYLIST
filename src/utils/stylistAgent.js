import { callAiStream, extractPartialAnalysis, stripThinkTags } from "./aiClient";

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

function toChatMessages(history, text) {
  const messages = Array.isArray(history)
    ? history
        .filter((msg) => msg?.text && !msg.streaming)
        .map((msg) => ({
          role: msg.role === "bot" ? "assistant" : "user",
          content: msg.text
        }))
    : [];
  messages.push({ role: "user", content: text });
  return messages;
}

export async function getStylistReply(text, lang = "zh", history = [], { onDelta } = {}) {
  try {
    const { text: reply } = await callAiStream(
      {
        mode: "chat",
        lang,
        messages: toChatMessages(history, text)
      },
      {
        onDelta: (full) => onDelta?.(stripThinkTags(full))
      }
    );
    return stripThinkTags(reply);
  } catch (error) {
    if (error.code === "openrouter_unconfigured" || error.status === 503) {
      throw error;
    }
    return keywordReply(text, lang);
  }
}

export function parseJsonObject(text) {
  const trimmed = String(text || "").trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced ? fenced[1].trim() : trimmed;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("no_json");
  }
  return JSON.parse(raw.slice(start, end + 1));
}

export async function analyzeQuizResult({ quiz, matches, lang = "zh" }, { onDelta } = {}) {
  const { text } = await callAiStream(
    {
      mode: "analyze",
      lang,
      quiz,
      matches
    },
    {
      onDelta: (full) => onDelta?.(stripThinkTags(full))
    }
  );
  return stripThinkTags(text);
}

export async function matchQuizCatalog({ quiz, catalog, lang = "zh" }, { onDelta } = {}) {
  const { text } = await callAiStream(
    {
      mode: "match",
      lang,
      quiz,
      catalog
    },
    {
      onDelta: (raw) => {
        const partial = extractPartialAnalysis(raw);
        onDelta?.(partial || stripThinkTags(raw), raw);
      }
    }
  );
  return parseJsonObject(stripThinkTags(text));
}

export const quickReplies = {
  zh: ["今天穿什么", "约会穿搭", "黑色配什么颜色"],
  en: ["What to wear today", "Date outfit ideas", "What goes with black"]
};

export { stripThinkTags, extractPartialAnalysis };
