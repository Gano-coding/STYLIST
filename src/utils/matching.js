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

export function matchCharacters(user, characters) {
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
    return { ...character, score };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}

function matchByHeightWeightStyle(user, list) {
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
    // 知识库体型：与条目体型标签一致时加分（博主数据含 body_type_cn）
    if (user?.bodyTypeCn && entry.body_type_cn === user.bodyTypeCn) {
      score += 25;
    }
    return { ...entry, score };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}

export function matchBloggers(user, bloggers) {
  return matchByHeightWeightStyle(user, bloggers);
}

export function matchStars(user, stars) {
  return matchByHeightWeightStyle(user, stars);
}
