/**
 * 嘟嘟语音引擎。
 * 音色：优先用 Edge 在线神经网络语音（云小夏 zh-CN-YunxiaNeural，官方标注
 * “Cute”人设，比之前的元气女声更圆润憨厚），走本地开发代理 /api/tts 绕开
 * 浏览器无法伪造 Origin 头的限制；拿不到在线音色时（比如生产环境纯静态站点，
 * 或代理请求失败）自动降级为浏览器系统语音，保证功能不中断。
 * 活人感：整段回复按句子拆分后顺序播放，句间停顿自然，随时可打断。
 */

/** 嘟嘟的音色人设（想调音色只改这里）。
 * edge* 是 Edge 神经网络语音的 SSML 参数；rate/pitch 是系统语音兜底用的原生刻度（0.1~10 / 0~2）。 */
export const DUDU_VOICE = {
  zh: {
    speechLang: "zh-CN",
    rate: 0.92,
    pitch: 1.05,
    edgeVoice: "zh-CN-YunxiaNeural",
    edgeLang: "zh-CN",
    edgePitch: "+10Hz",
    edgeRate: "-5%",
    edgeVolume: "+0%"
  },
  en: {
    speechLang: "en-US",
    rate: 0.92,
    pitch: 1.0,
    edgeVoice: "en-US-AnaNeural",
    edgeLang: "en-US",
    edgePitch: "+0Hz",
    edgeRate: "-5%",
    edgeVolume: "+0%"
  }
};

/** 清理不适合朗读的内容：markdown、链接、emoji、波浪号 */
export function cleanTextForSpeech(text) {
  return (text || "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu, "")
    .replace(/‍|️/g, "")
    .replace(/[~～]/g, "，")
    .replace(/\s+/g, " ")
    .trim();
}

/** 按句末标点拆句，短回复基本是一两句，长回复边播边等 */
export function splitSentences(text) {
  const parts = text
    .split(/(?<=[。！？!?；;…])|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length ? parts : [text];
}

/* ——— 系统语音兜底 ——— */

let systemVoices = [];
function warmSystemVoices() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const load = () => { systemVoices = window.speechSynthesis.getVoices(); };
  load();
  window.speechSynthesis.addEventListener?.("voiceschanged", load);
}
warmSystemVoices();

const SYSTEM_VOICE_PREFS = {
  zh: [/Xiaoyi/i, /Xiaoxiao/i, /Xiaoshuang/i, /Xiaoyou/i, /Yaoyao|Ting|Mei.?Jia/i, /Google 普通话/i, /zh([-_]CN)?/i],
  en: [/Ana/i, /Aria/i, /Jenny/i, /Google US English/i, /en([-_]US)?/i]
};

function pickSystemVoice(lang) {
  const prefs = SYSTEM_VOICE_PREFS[lang] || SYSTEM_VOICE_PREFS.zh;
  for (const pref of prefs) {
    const hit = systemVoices.find((v) => pref.test(v.name) || pref.test(v.lang));
    if (hit) return hit;
  }
  return null;
}

function speakSystemSentence(text, profile) {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      resolve(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = profile.speechLang;
    const voice = pickSystemVoice(profile.speechLang.startsWith("zh") ? "zh" : "en");
    if (voice) utter.voice = voice;
    utter.rate = profile.rate;
    utter.pitch = profile.pitch;
    utter.onend = () => resolve(true);
    utter.onerror = () => resolve(false);
    window.speechSynthesis.speak(utter);
  });
}

/* ——— Edge 在线神经网络语音：走本地开发代理 /api/tts，或生产环境指定的公网代理 ——— */

/**
 * 开发模式：走同域 Vite 中间件 /api/tts。
 * 生产模式（GitHub Pages 纯静态）：通过 import.meta.env.VITE_TTS_PROXY_URL
 * 指定一个公网可达的同构代理（必须实现与 /api/tts 一致的 POST 协议）。
 * 例如当前用 Cloudflare Quick Tunnel 把本地 dev server 透传到公网，
 * 就把隧道根 URL 填到这个变量里。
 */
const TTS_PROXY_BASE = (import.meta.env.VITE_TTS_PROXY_URL || "").replace(/\/$/, "");
const TTS_ENDPOINT = TTS_PROXY_BASE ? `${TTS_PROXY_BASE}/api/tts` : "/api/tts";

async function speakEdgeSentence(text, profile, speaker) {
  const res = await fetch(TTS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      voice: profile.edgeVoice,
      lang: profile.edgeLang,
      pitch: profile.edgePitch,
      rate: profile.edgeRate,
      volume: profile.edgeVolume
    })
  });
  if (!res.ok) throw new Error(`edge-tts proxy ${res.status}`);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);
  speaker._audio = audio;
  try {
    await new Promise((resolve, reject) => {
      audio.onended = () => resolve();
      audio.onerror = () => reject(new Error("edge-tts playback error"));
      audio.play().catch(reject);
    });
  } finally {
    URL.revokeObjectURL(url);
    if (speaker._audio === audio) speaker._audio = null;
  }
}

/* ——— 播放器：分句顺序播放，可打断 ——— */

export class DuduSpeaker {
  constructor({ onSpeakingChange } = {}) {
    this.onSpeakingChange = onSpeakingChange;
    this._runId = 0;
    this._speaking = false;
    this._audio = null;
    this._edgeFailed = false;
  }

  get speaking() {
    return this._speaking;
  }

  _setSpeaking(value) {
    if (this._speaking === value) return;
    this._speaking = value;
    this.onSpeakingChange?.(value);
  }

  /** 立刻静音并作废未完成的播放 */
  stop() {
    this._runId += 1;
    if (this._audio) {
      try { this._audio.pause(); } catch { /* 忽略 */ }
      this._audio = null;
    }
    window.speechSynthesis?.cancel();
    this._setSpeaking(false);
  }

  async _speakOne(sentence, profile) {
    if (!this._edgeFailed) {
      try {
        await speakEdgeSentence(sentence, profile, this);
        return;
      } catch (err) {
        this._edgeFailed = true;
        console.warn("[voice] Edge TTS 不可用，本次会话降级为系统语音：", err);
      }
    }
    await speakSystemSentence(sentence, profile);
  }

  async speak(text, lang = "zh") {
    if (typeof window === "undefined") return;
    const profile = DUDU_VOICE[lang] || DUDU_VOICE.zh;
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return;
    this.stop();
    const runId = this._runId;
    const sentences = splitSentences(cleaned);
    this._setSpeaking(true);
    try {
      for (const sentence of sentences) {
        if (this._runId !== runId) return;
        await this._speakOne(sentence, profile);
      }
    } finally {
      if (this._runId === runId) this._setSpeaking(false);
    }
  }
}
