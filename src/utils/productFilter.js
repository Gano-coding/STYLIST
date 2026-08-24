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

export function getPrice(product, region) {
  if (region === "cn") {
    return { symbol: "¥", amount: product.price_cny };
  }
  return { symbol: "$", amount: product.price_usd };
}

export function getBuyLink(product, region) {
  if (!product?.links) return "#";
  return region === "cn" ? product.links.cn : product.links.global;
}
