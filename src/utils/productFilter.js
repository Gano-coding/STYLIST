function countStyleOverlap(userStyles, product) {
  const cn = Array.isArray(product.style_tags_cn) ? product.style_tags_cn : [];
  const en = Array.isArray(product.style_tags_en) ? product.style_tags_en : [];
  return userStyles.reduce((count, style) => {
    return cn.includes(style) || en.includes(style) ? count + 1 : count;
  }, 0);
}

function countKeywordHits(text, keywords) {
  if (!text || !Array.isArray(keywords)) return 0;
  return keywords.reduce((count, keyword) => (keyword && text.includes(keyword) ? count + 1 : count), 0);
}

function countColorOverlap(colorTags, colors) {
  if (!Array.isArray(colorTags) || !Array.isArray(colors)) return 0;
  return colorTags.reduce((count, color) => (colors.includes(color) ? count + 1 : count), 0);
}

/**
 * 商品推荐：风格标签为基础分，知识库上下文（体型/季型/风格核心单品）做加减分。
 * kbCtx 来自 buildProductKnowledgeCtx，字段均为中文词表，与 title_cn / color_tags 匹配。
 */
export function recommendProducts(userStyles, products, limit = 5, kbCtx = null) {
  if (!Array.isArray(products) || products.length === 0) return [];
  const styles = Array.isArray(userStyles) ? userStyles : [];
  const scored = products.map((product) => {
    let score = countStyleOverlap(styles, product) * 20;
    if (product.is_domestic) score += 10;
    if (kbCtx) {
      score += countKeywordHits(product.title_cn, kbCtx.recommendItems) * 10;
      score += countKeywordHits(product.title_cn, kbCtx.coreItems) * 8;
      score -= countKeywordHits(product.title_cn, kbCtx.avoidItems) * 20;
      score += countColorOverlap(product.color_tags, kbCtx.suitableColors) * 10;
      score -= countColorOverlap(product.color_tags, kbCtx.avoidColors) * 15;
    }
    return { ...product, score };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function filterProducts(products, { category, styleTag } = {}) {
  if (!Array.isArray(products)) return [];
  return products.filter((product) => {
    if (category && category !== "all") {
      if (product.category_cn !== category && product.category_en !== category) {
        return false;
      }
    }
    if (styleTag) {
      const cn = Array.isArray(product.style_tags_cn) ? product.style_tags_cn : [];
      const en = Array.isArray(product.style_tags_en) ? product.style_tags_en : [];
      if (!cn.includes(styleTag) && !en.includes(styleTag)) {
        return false;
      }
    }
    return true;
  });
}

/**
 * 按人群（性别/年龄段）过滤商品：未打标的商品视为通用款，全部放行。
 */
export function filterProductsByDemo(products, { gender, ageGroup } = {}) {
  if (!Array.isArray(products)) return [];
  return products.filter((product) => {
    if (gender && product.gender && product.gender !== gender) return false;
    if (ageGroup && Array.isArray(product.age_groups) && product.age_groups.length > 0) {
      if (!product.age_groups.includes(ageGroup)) return false;
    }
    return true;
  });
}

export function getPrice(product, region) {
  if (region === "cn") {
    return { symbol: "¥", amount: product.price_cny };
  }
  return { symbol: "$", amount: product.price_usd };
}

/** 会员订阅价；无会员价字段时回退原价 */
export function getMemberPrice(product, region) {
  if (region === "cn") {
    return { symbol: "¥", amount: product.member_price_cny ?? product.price_cny };
  }
  return { symbol: "$", amount: product.member_price_usd ?? product.price_usd };
}

/** 一组商品的原价/会员价合计（region 感知） */
export function sumPricePlan(products, region) {
  const list = (products || []).filter(Boolean);
  const symbol = region === "cn" ? "¥" : "$";
  const original = list.reduce((sum, p) => sum + (region === "cn" ? p.price_cny : p.price_usd || 0), 0);
  const member = list.reduce(
    (sum, p) => sum + (region === "cn" ? p.member_price_cny ?? p.price_cny : (p.member_price_usd ?? p.price_usd) || 0),
    0
  );
  return { symbol, original, member, saved: original - member };
}

export function getBuyLink(product, region) {
  if (!product?.links) return "#";
  return region === "cn" ? product.links.cn : product.links.global;
}

const OUTFIT_SLOTS = [
  { key: "top", slot_cn: "上装", slot_en: "Top", category_cn: "上装" },
  { key: "bottom", slot_cn: "下装", slot_en: "Bottom", category_cn: "下装" },
  { key: "shoes", slot_cn: "鞋包", slot_en: "Shoes & Bag", category_cn: "鞋包" },
  { key: "accessory", slot_cn: "配饰", slot_en: "Accessory", category_cn: "配饰" }
];

/**
 * 以角色为原型拼一整套穿搭：上装 / 下装 / 鞋包 / 配饰 各选一件。
 * 优先级：角色 related_products → 推荐商品（已按风格/知识库打分）→ 全量商品兜底。
 */
export function buildOutfitSet(character, recommendedProducts = [], products = []) {
  const related = (character?.related_products || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const pool = [...related, ...(recommendedProducts || []), ...(products || [])];
  const used = new Set();
  const set = [];
  for (const slot of OUTFIT_SLOTS) {
    const found = pool.find((p) => !used.has(p.id) && p.category_cn === slot.category_cn);
    if (found) {
      used.add(found.id);
      set.push({ ...slot, product: found });
    }
  }
  return set;
}
