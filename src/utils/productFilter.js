function countStyleOverlap(userStyles, product) {
  const cn = Array.isArray(product.style_tags_cn) ? product.style_tags_cn : [];
  const en = Array.isArray(product.style_tags_en) ? product.style_tags_en : [];
  return userStyles.reduce((count, style) => {
    return cn.includes(style) || en.includes(style) ? count + 1 : count;
  }, 0);
}

export function recommendProducts(userStyles, products, limit = 5) {
  if (!Array.isArray(products) || products.length === 0) return [];
  const styles = Array.isArray(userStyles) ? userStyles : [];
  const scored = products.map((product) => {
    let score = countStyleOverlap(styles, product) * 20;
    if (product.is_domestic) score += 10;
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
