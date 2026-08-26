import { fallbackProducts } from "../data/fallback";
import { recommendProducts } from "./productFilter";

/**
 * 小红书同款穿搭复刻：前端 agent。
 *
 * 优先调用后端代理（Cloudflare Worker / 本地 dev）：
 *   - fetchXhsNote(url)   抓取笔记公开内容
 *   - decomposeLook(note) DeepSeek 拆解 look 构成
 *   - modifyLook(...)     对话式修改 look
 *
 * 代理不可用 / 报错 / 未配置密钥时自动降级为本地规则，保证纯静态部署不中断。
 *
 * 生产部署：构建时设 VITE_XHS_PROXY_URL=<worker 地址>（见 server/xhs-worker.js）。
 * 本地开发：走 vite 的 /api/xhs 转发（见 vite.config.js + server/xhsDev.mjs）。
 */
const XHS_PROXY_URL = import.meta.env.VITE_XHS_PROXY_URL || (import.meta.env.DEV ? "/api/xhs" : "");

function makeId() {
  return `xh_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

async function postXhs(path, body) {
  if (!XHS_PROXY_URL) throw new Error("no xhs proxy configured");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 40000);
  try {
    const res = await fetch(`${XHS_PROXY_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error || `proxy ${res.status}`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

/** 抓取小红书笔记（标题/封面/文案/图片） */
export async function fetchXhsNote(url) {
  const data = await postXhs("/note", { url: url.trim() });
  return data.note;
}

/** DeepSeek 拆解 look 构成；失败抛异常，由调用方降级 */
export async function decomposeLook(note, lang = "zh") {
  const data = await postXhs("/analyze", { mode: "decompose", note, lang });
  const look = safeParseLook(data.reply);
  if (!look) throw new Error("模型未返回有效结构");
  return normalizeLook(look, note);
}

/** 对话式修改：返回 { look } 或 { text }；失败抛异常 */
export async function modifyLook(currentLook, instruction, lang = "zh") {
  const data = await postXhs("/analyze", { mode: "modify", look: currentLook, instruction, lang });
  const parsed = safeParseLook(data.reply);
  if (parsed) {
    return { look: normalizeLook(parsed, currentLook) };
  }
  const text = (data.reply || "").trim();
  return text ? { text } : { text: null };
}

export function safeParseLook(text) {
  if (!text) return null;
  let t = String(text).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(t.slice(start, end + 1));
  } catch {
    return null;
  }
}

const PART_LABELS = {
  top: { label: "上装", en: "Top" },
  bottom: { label: "下装", en: "Bottom" },
  shoes: { label: "鞋包", en: "Shoes & Bag" },
  accessory: { label: "配饰", en: "Accessory" }
};

function normalizeLook(look, note) {
  const slots = Array.isArray(look.slots)
    ? look.slots
        .map((s) => {
          const key = ["top", "bottom", "shoes", "accessory"].includes(s.part) ? s.part : "accessory";
          const meta = PART_LABELS[key];
          return {
            part: key,
            label: meta.label,
            label_en: meta.en,
            item: s.item || s.item_cn || "",
            color: s.color || "",
            note: s.note || ""
          };
        })
        .filter((s) => s.item)
    : [];

  return {
    id: makeId(),
    source: "xhs",
    url: note?.url || look.url || "",
    title: look.title || note?.title || "",
    cover: note?.cover || look.cover || "",
    images: Array.isArray(note?.images) ? note.images : [],
    style_tags: Array.isArray(look.style_tags) ? look.style_tags : [],
    scene: look.scene || "",
    palette: Array.isArray(look.palette) ? look.palette : [],
    formula: look.formula || "",
    slots
  };
}

/* ————————————— 本地降级：规则拆解 ————————————— */

const PART_KEYWORDS = {
  top: ["上衣", "上装", "衬衫", "tee", "t恤", "针织", "毛衣", "卫衣", "外套", "西装", "blazer", "大衣", "衬衫", "背心", "吊带", "开衫", "牛仔外套", "风衣"],
  bottom: ["下装", "裤", "裙", "半裙", "短裤", "长裤", "阔腿裤", "牛仔裤", "西裤", "pants", "skirt", "牛仔裤", "工装裤"],
  shoes: ["鞋", "靴", "运动鞋", "小白鞋", "乐福鞋", "帆布鞋", "玛丽珍", "sneaker", "heels", "高跟鞋", "凉鞋"],
  accessory: ["包", "项链", "耳环", "帽子", "围巾", "墨镜", "腰带", "配饰", "bag", "丝巾", "发带", "戒指"]
};

const STYLE_KEYWORDS = [
  { tag: "静奢风", kw: ["静奢", "quiet luxury", "极简高级"] },
  { tag: "格雷系", kw: ["格雷", "灰色", "grey core"] },
  { tag: "法式", kw: ["法式", "french", "法风"] },
  { tag: "新中式", kw: ["新中式", "国风", "中式"] },
  { tag: "复古", kw: ["复古", "vintage", "retro"] },
  { tag: "通勤", kw: ["通勤", "职场", "上班", "office"] },
  { tag: "甜妹", kw: ["甜", "芭比", "芭蕾", "balletcore"] },
  { tag: "辣妹", kw: ["辣妹", "y2k", "性风"] },
  { tag: "松弛感", kw: ["松弛", "休闲", "慵懒", "effortless"] },
  { tag: "运动", kw: ["运动", "sport", "athleisure"] }
];

function localStyles(text) {
  const hit = STYLE_KEYWORDS.filter((s) => s.kw.some((k) => text.toLowerCase().includes(k.toLowerCase())));
  return (hit.length ? hit : STYLE_KEYWORDS.slice(0, 2)).map((s) => s.tag).slice(0, 4);
}

function localSlots(text) {
  const slots = [];
  for (const [part, kws] of Object.entries(PART_KEYWORDS)) {
    const found = kws.find((k) => text.toLowerCase().includes(k.toLowerCase()));
    if (found) {
      const meta = PART_LABELS[part];
      slots.push({ part, label: meta.label, label_en: meta.en, item: found, color: "", note: "本地规则推断" });
    }
  }
  return slots;
}

/** 本地规则拆解（无网络/无模型时） */
export function decomposeLocally(note) {
  const text = `${note?.title || ""} ${note?.desc || ""}`;
  return normalizeLook(
    {
      style_tags: localStyles(text),
      scene: /通勤|上班|职场|office/i.test(text) ? "通勤" : /约会|date/i.test(text) ? "约会" : "日常",
      palette: [],
      formula: "按笔记关键词推断",
      slots: localSlots(text)
    },
    note
  );
}

/* ————————————— 批量生成相似穿搭方案 ————————————— */

const OUTFIT_SLOTS = [
  { key: "top", slot_cn: "上装", slot_en: "Top", category_cn: "上装" },
  { key: "bottom", slot_cn: "下装", slot_en: "Bottom", category_cn: "下装" },
  { key: "shoes", slot_cn: "鞋包", slot_en: "Shoes & Bag", category_cn: "鞋包" },
  { key: "accessory", slot_cn: "配饰", slot_en: "Accessory", category_cn: "配饰" }
];

/**
 * 依据拆解出的 look（风格标签/配色/单品描述），从商品库批量生成 N 套相似穿搭。
 * 优先级：风格标签打分推荐 → 按 look 的颜色/关键词二次筛选 → 全量兜底。
 */
export function generateLookOutfits(look, products = fallbackProducts, count = 3) {
  const catalog = Array.isArray(products) && products.length ? products : fallbackProducts;
  if (!catalog.length) return [];
  const styles = Array.isArray(look?.style_tags) ? look.style_tags : [];

  const ranked = recommendProducts(styles, catalog, 60);
  const colors = (look?.palette || []).map((c) => c.trim()).filter(Boolean);
  const itemTerms = (look?.slots || []).map((s) => s.item).filter(Boolean);

  const colorBoost = (p) => (colors.length && (p.color_tags || []).some((c) => colors.some((x) => x.includes(c) || c.includes(x))) ? 40 : 0);
  const termBoost = (p) =>
    itemTerms.reduce((acc, t) => acc + ((p.title_cn || "").includes(t) ? 15 : 0), 0);

  const pool = ranked
    .map((p) => ({ ...p, _score: (p.score || 0) + colorBoost(p) + termBoost(p) }))
    .sort((a, b) => b._score - a._score);

  const outfits = [];
  for (let i = 0; i < count; i++) {
    const used = new Set();
    const set = [];
    // 每次错开一个偏移，让多套方案之间有差异
    const offset = i;
    const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
    for (const slot of OUTFIT_SLOTS) {
      const found = rotated.find((p) => !used.has(p.id) && p.category_cn === slot.category_cn);
      if (found) {
        used.add(found.id);
        set.push({ ...slot, product: found });
      }
    }
    // 兜底：某类目在推荐池里缺货时，用全量目录补位
    for (const slot of OUTFIT_SLOTS) {
      if (set.some((s) => s.key === slot.key)) continue;
      const found = catalog.find((p) => !used.has(p.id) && p.category_cn === slot.category_cn);
      if (found) {
        used.add(found.id);
        set.push({ ...slot, product: found });
      }
    }
    if (set.length > 0) outfits.push(set);
  }
  return outfits.slice(0, count);
}