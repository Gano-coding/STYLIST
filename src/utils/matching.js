function hasStyleTag(entryTagsCn, entryTagsEn, style) {
  const cn = Array.isArray(entryTagsCn) ? entryTagsCn : [];
  const en = Array.isArray(entryTagsEn) ? entryTagsEn : [];
  return cn.includes(style) || en.includes(style);
}

function scoreHeightRange(height, range) {
  if (!Array.isArray(range) || range.length !== 2 || typeof height !== "number") return 0;
  const [min, max] = range;
  if (height >= min && height <= max) return 25;
  const mid = (min + max) / 2;
  const diff = Math.abs(height - mid);
  if (diff <= 5) return 15;
  if (diff <= 10) return 10;
  return 0;
}

function scoreDiffThreshold(diff) {
  if (diff <= 3) return 30;
  if (diff <= 5) return 20;
  if (diff <= 8) return 10;
  return 0;
}

function toPercent(score, max) {
  if (!max) return 0;
  return Math.min(99, Math.max(0, Math.round((Math.max(0, score) / max) * 100)));
}

export function matchCharacters(user, characters, limit = 3) {
  if (!Array.isArray(characters) || characters.length === 0) return [];
  const styles = Array.isArray(user?.styles) ? user.styles : [];
  const scored = characters.map((character) => {
    let score = 0;
    score += scoreHeightRange(user?.height, character.height_range);
    styles.forEach((style) => {
      if (hasStyleTag(character.style_tags_cn, character.style_tags_en, style)) {
        score += 20;
      }
    });
    if (user?.scene && hasStyleTag(character.scenes_cn, character.scenes_en, user.scene)) {
      score += 15;
    }
    if (user?.shoe && Array.isArray(character.shoe_match) && character.shoe_match.includes(user.shoe)) {
      score += 10;
    }
    const max = 25 + styles.length * 20 + 15 + 10;
    return { ...character, rawScore: score, score: toPercent(score, max) };
  });
  return scored.sort((a, b) => b.rawScore - a.rawScore || b.score - a.score).slice(0, limit);
}

function matchByHeightWeightStyle(user, list, limit = 3) {
  if (!Array.isArray(list) || list.length === 0) return [];
  const styles = Array.isArray(user?.styles) ? user.styles : [];
  const scored = list.map((entry) => {
    let score = 0;
    if (typeof user?.height === "number" && typeof entry.height === "number") {
      score += scoreDiffThreshold(Math.abs(user.height - entry.height));
    }
    if (typeof user?.weight === "number" && typeof entry.weight === "number") {
      score += scoreDiffThreshold(Math.abs(user.weight - entry.weight));
    }
    styles.forEach((style) => {
      if (hasStyleTag(entry.style_tags_cn, entry.style_tags_en, style)) {
        score += 15;
      }
    });
    const max = 30 + 30 + styles.length * 15;
    return { ...entry, rawScore: score, score: toPercent(score, max) };
  });
  return scored.sort((a, b) => b.rawScore - a.rawScore || b.score - a.score).slice(0, limit);
}

export function matchBloggers(user, bloggers, limit = 3) {
  return matchByHeightWeightStyle(user, bloggers, limit);
}

export function matchStars(user, stars, limit = 3) {
  if (!Array.isArray(stars) || stars.length === 0) return [];
  const styles = Array.isArray(user?.styles) ? user.styles : [];
  const scored = stars.map((entry) => {
    let score = 0;
    styles.forEach((style) => {
      if (hasStyleTag(entry.style_tags_cn, entry.style_tags_en, style)) {
        score += 30;
      }
    });
    if (typeof user?.height === "number" && typeof entry.height === "number") {
      score += Math.round(scoreDiffThreshold(Math.abs(user.height - entry.height)) * 0.5);
    }
    const max = styles.length * 30 + 15;
    return { ...entry, rawScore: score, score: toPercent(score, max || 30) };
  });
  return scored.sort((a, b) => b.rawScore - a.rawScore || b.score - a.score).slice(0, limit);
}

export function matchMagazines(user, magazines, limit = 3) {
  if (!Array.isArray(magazines) || magazines.length === 0) return [];
  const styles = Array.isArray(user?.styles) ? user.styles : [];
  const scored = magazines.map((magazine) => {
    let score = 0;
    styles.forEach((style) => {
      if (hasStyleTag(magazine.style_tags_cn, magazine.style_tags_en, style)) {
        score += 25;
      }
    });
    if (user?.scene && hasStyleTag(magazine.scenes_cn, magazine.scenes_en, user.scene)) {
      score += 20;
    }
    const max = styles.length * 25 + 20;
    return { ...magazine, rawScore: score, score: toPercent(score, max || 20) };
  });
  return scored.sort((a, b) => b.rawScore - a.rawScore || b.score - a.score).slice(0, limit);
}

export function mergeBodyReferences(bloggers, locals) {
  const fromBloggers = Array.isArray(bloggers)
    ? bloggers.map((item) => ({ ...item, type: item.type || "blogger" }))
    : [];
  const fromLocals = Array.isArray(locals)
    ? locals.map((item) => ({
        ...item,
        type: "local",
        nickname_cn: item.nickname_cn || item.name_cn,
        nickname_en: item.nickname_en || item.name_en
      }))
    : [];
  return [...fromBloggers, ...fromLocals];
}

export function compactCatalog({ characters, bodyRefs, stars, magazines, products }) {
  return {
    characters: (characters || []).map((item) => ({
      id: item.id,
      name_cn: item.name_cn,
      name_en: item.name_en,
      show_cn: item.show_cn,
      style_tags_cn: item.style_tags_cn,
      height_range: item.height_range,
      scenes_cn: item.scenes_cn,
      shoe_match: item.shoe_match
    })),
    body_refs: (bodyRefs || []).map((item) => ({
      id: item.id,
      type: item.type || "blogger",
      nickname_cn: item.nickname_cn || item.name_cn,
      height: item.height,
      weight: item.weight,
      style_tags_cn: item.style_tags_cn,
      intro_cn: item.intro_cn
    })),
    stars: (stars || []).map((item) => ({
      id: item.id,
      name_cn: item.name_cn,
      name_en: item.name_en,
      height: item.height,
      style_tags_cn: item.style_tags_cn
    })),
    magazines: (magazines || []).map((item) => ({
      id: item.id,
      magazine_cn: item.magazine_cn,
      title_cn: item.title_cn,
      style_tags_cn: item.style_tags_cn,
      scenes_cn: item.scenes_cn,
      year: item.year
    })),
    products: (products || []).map((item) => ({
      id: item.id,
      title_cn: item.title_cn,
      brand_cn: item.brand_cn,
      style_tags_cn: item.style_tags_cn,
      category_cn: item.category_cn
    }))
  };
}

function findById(list, id) {
  if (!id || !Array.isArray(list)) return null;
  const needle = String(id).trim();
  return list.find((item) => item.id === needle) || null;
}

function withAiMeta(item, score, reason) {
  if (!item) return null;
  const numeric = Number(score);
  return {
    ...item,
    score: Number.isFinite(numeric) ? Math.min(99, Math.max(1, Math.round(numeric))) : item.score,
    reason: reason || ""
  };
}

export function hydrateAiPicks(parsed, { characters, bodyRefs, stars, magazines, products }) {
  const productIds = Array.isArray(parsed?.product_ids) ? parsed.product_ids : [];
  return {
    analysis: parsed?.analysis || "",
    character: withAiMeta(findById(characters, parsed?.character_id), parsed?.character_score, parsed?.character_reason),
    body: withAiMeta(findById(bodyRefs, parsed?.body_id), parsed?.body_score, parsed?.body_reason),
    star: withAiMeta(findById(stars, parsed?.star_id), parsed?.star_score, parsed?.star_reason),
    magazine: withAiMeta(findById(magazines, parsed?.magazine_id), parsed?.magazine_score, parsed?.magazine_reason),
    products: productIds.map((id) => findById(products, id)).filter(Boolean)
  };
}
