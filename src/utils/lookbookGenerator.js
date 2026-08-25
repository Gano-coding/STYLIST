import localforage from "localforage";
import { getColorHex } from "./huangli";

export const LOOKBOOK_STORAGE_KEY = "stylelens_lookbook_items";

function makeId() {
  return `lb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function snapshotProduct(product) {
  return {
    id: product.id,
    brand_cn: product.brand_cn,
    brand_en: product.brand_en,
    title_cn: product.title_cn,
    title_en: product.title_en,
    image: product.image,
    price_cny: product.price_cny,
    price_usd: product.price_usd,
    member_price_cny: product.member_price_cny,
    member_price_usd: product.member_price_usd
  };
}

function dateLabels(isoDate) {
  const d = isoDate ? new Date(`${isoDate}T00:00:00`) : new Date();
  return {
    cn: `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`,
    en: d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  };
}

/** Quiz 结果 → 画报 */
export function buildQuizLookbook({ character, bloggers = [], products = [], huangli = null, styles = [], outfit = [] }) {
  const date = dateLabels();
  const sections = [];

  if (character) {
    sections.push({
      heading_cn: "主角造型",
      heading_en: "The Muse",
      note_cn: character.description_cn,
      note_en: character.description_en,
      images: [{ src: character.image, caption_cn: character.name_cn, caption_en: character.name_en }]
    });
  }

  // 以角色为原型的全套穿搭（上装/下装/鞋包/配饰）
  const outfitItems = (outfit || []).filter((slot) => slot?.product);
  if (outfitItems.length > 0) {
    sections.push({
      heading_cn: "原型同款全套",
      heading_en: "The Full Look",
      note_cn: character ? `以「${character.name_cn}」为原型搭配` : undefined,
      note_en: character ? `A full set inspired by ${character.name_en}` : undefined,
      images: outfitItems.map((slot) => ({
        src: slot.product.image,
        caption_cn: `${slot.slot_cn} · ${slot.product.title_cn}`,
        caption_en: `${slot.slot_en} · ${slot.product.title_en}`
      }))
    });
  }

  const bloggerImages = (bloggers || [])
    .flatMap((b) => (Array.isArray(b.notes) ? b.notes : []).map((n) => ({
      src: n.image,
      caption_cn: b.nickname_cn,
      caption_en: b.nickname_en
    })))
    .filter((img) => img.src)
    .slice(0, 3);
  if (bloggerImages.length > 0) {
    sections.push({
      heading_cn: "街拍灵感",
      heading_en: "Street Inspo",
      images: bloggerImages
    });
  }

  const luckyColors = Array.isArray(huangli?.lucky_colors) ? huangli.lucky_colors.slice(0, 4) : [];

  return {
    id: makeId(),
    kind: "generated",
    source: "quiz",
    createdAt: Date.now(),
    title_cn: character ? `「${character.name_cn}」风格画报` : "我的风格画报",
    title_en: character ? `${character.name_en} Style Zine` : "My Style Zine",
    subtitle_cn: character ? `${character.show_cn} · ${date.cn}` : date.cn,
    subtitle_en: character ? `${character.show_en} · ${date.en}` : date.en,
    coverImage: character?.image || products[0]?.image || null,
    palette: luckyColors.map((name) => ({ name, hex: getColorHex(name) })),
    avoidPalette: [],
    patternSeed: null,
    sections,
    products: (outfitItems.length > 0
      ? outfitItems.map((slot) => slot.product)
      : (products || []).slice(0, 4)
    ).map(snapshotProduct),
    tags: Array.isArray(styles) ? styles.slice(0, 4) : []
  };
}

/** 黄历今日 → 画报 */
export function buildHuangliLookbook({ today, products = [] }) {
  const date = dateLabels(today?.date);
  const recommended = (today?.recommended_products || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  const sections = [];
  if (recommended.length > 0) {
    sections.push({
      heading_cn: "今日宜穿",
      heading_en: "Wear Today",
      images: recommended.map((p) => ({
        src: p.image,
        caption_cn: p.title_cn,
        caption_en: p.title_en
      }))
    });
  }

  return {
    id: makeId(),
    kind: "generated",
    source: "huangli",
    createdAt: Date.now(),
    title_cn: "今日黄历穿搭画报",
    title_en: "Daily Almanac Zine",
    subtitle_cn: `${date.cn} · 五行属${today?.day_wuxing || ""}`,
    subtitle_en: `${date.en} · ${today?.day_wuxing_en || ""} Day`,
    coverImage: recommended[0]?.image || null,
    palette: (today?.lucky_colors || []).slice(0, 4).map((name) => ({ name, hex: getColorHex(name) })),
    avoidPalette: (today?.avoid_colors || []).slice(0, 4).map((name) => ({ name, hex: getColorHex(name) })),
    patternSeed: today?.date ? new Date(`${today.date}T00:00:00`).getDate() : null,
    sections,
    products: recommended.map(snapshotProduct),
    tags: (today?.yi_cn || []).slice(0, 3)
  };
}

/** 我的上传 → 画报 */
export function buildUploadsLookbook({ items = [] }) {
  const date = dateLabels();
  const withImages = (items || []).filter((item) => item.image).slice(0, 8);
  const allTags = [...new Set((items || []).flatMap((item) => (Array.isArray(item.tags) ? item.tags : [])))].slice(0, 6);

  return {
    id: makeId(),
    kind: "generated",
    source: "uploads",
    createdAt: Date.now(),
    title_cn: "我的穿搭画报",
    title_en: "My Lookbook Zine",
    subtitle_cn: `${date.cn} · 共 ${withImages.length} 套`,
    subtitle_en: `${date.en} · ${withImages.length} looks`,
    coverImage: withImages[0]?.image || null,
    palette: [],
    avoidPalette: [],
    patternSeed: null,
    sections: withImages.length > 0
      ? [{
          heading_cn: "我的穿搭合集",
          heading_en: "My Looks",
          images: withImages.map((item) => ({
            src: item.image,
            caption_cn: (item.tags || [])[0] || "",
            caption_en: (item.tags || [])[0] || ""
          }))
        }]
      : [],
    products: [],
    tags: allTags
  };
}

/** 保存一条画报到 IndexedDB，返回最新列表 */
export async function saveLookbookItem(item) {
  const stored = await localforage.getItem(LOOKBOOK_STORAGE_KEY);
  const list = Array.isArray(stored) ? stored : [];
  const next = [item, ...list];
  await localforage.setItem(LOOKBOOK_STORAGE_KEY, next);
  return next;
}

/** 按 id 更新一条记录，返回更新后的条目（不存在则返回 null） */
export async function updateLookbookItem(id, patch) {
  const stored = await localforage.getItem(LOOKBOOK_STORAGE_KEY);
  const list = Array.isArray(stored) ? stored : [];
  let updated = null;
  const next = list.map((item) => {
    if (item.id !== id) return item;
    updated = { ...item, ...patch };
    return updated;
  });
  if (updated) await localforage.setItem(LOOKBOOK_STORAGE_KEY, next);
  return updated;
}
