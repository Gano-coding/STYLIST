/** 穿搭知识库（/data/knowledge.json）与 Quiz 答案的桥接层 */

/** Quiz 场景选项 → 知识库场景 key */
const SCENE_MAP = {
  职场: "office",
  约会: "date",
  户外旅行: "vacation",
  校园: "daily",
  夜生活: "daily"
};

/** Quiz 潮流关键词 → 知识库风格 key */
const STYLE_MAP = {
  法式: "french",
  辣妹: "bold",
  复古: "retro",
  复古运动: "retro",
  格雷系: "minimalist",
  静奢风: "minimalist",
  松弛感: "minimalist",
  知识分子风: "minimalist",
  芭蕾甜妹: "sweet",
  新中式: "retro"
};

/** 知识库体型 key → 博主数据里的 body_type_cn */
const BODY_TYPE_CN_MAP = {
  pear: "梨形",
  apple: "苹果形",
  hourglass: "沙漏形",
  rectangle: "长方形",
  inverted_triangle: "倒三角"
};

/** 按语言取字段：pick(obj, "name", "zh") → obj.name_cn */
export function pick(obj, base, lang) {
  if (!obj) return "";
  const value = obj[`${base}_${lang === "zh" ? "cn" : "en"}`];
  return value ?? obj[`${base}_cn`] ?? "";
}

export function getBodyTypeAdvice(knowledge, bodyType) {
  return knowledge?.body_types?.[bodyType] || null;
}

export function getSeasonAdvice(knowledge, colorSeason) {
  return knowledge?.color_seasons?.[colorSeason] || null;
}

export function getSceneAdvice(knowledge, sceneValue) {
  const key = SCENE_MAP[sceneValue];
  return key ? knowledge?.scenes?.[key] || null : null;
}

/** 用户选的潮流关键词 → 知识库风格条目（去重，保持选择顺序） */
export function getStyleAdvices(knowledge, styles) {
  if (!knowledge?.styles || !Array.isArray(styles)) return [];
  const seen = new Set();
  return styles
    .map((style) => STYLE_MAP[style])
    .filter((key) => {
      if (!key || seen.has(key) || !knowledge.styles[key]) return false;
      seen.add(key);
      return true;
    })
    .map((key) => knowledge.styles[key]);
}

/** 体型 key → 博主数据体型标签（用于匹配加分） */
export function getBodyTypeCn(bodyType) {
  return BODY_TYPE_CN_MAP[bodyType] || "";
}

/**
 * 汇总知识库上下文，用于商品推荐加分。
 * 统一使用中文值与商品 title_cn / color_tags 做匹配。
 */
export function buildProductKnowledgeCtx({ bodyAdvice, seasonAdvice, styleAdvices }) {
  const coreItems = (styleAdvices || []).flatMap((s) => s.core_items_cn || []);
  return {
    recommendItems: bodyAdvice?.recommend_items_cn || [],
    avoidItems: bodyAdvice?.avoid_items_cn || [],
    suitableColors: seasonAdvice?.suitable_cn || [],
    avoidColors: seasonAdvice?.avoid_cn || [],
    coreItems
  };
}
