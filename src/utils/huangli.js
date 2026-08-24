export const WUXING_COLOR_MAP = {
  木: { lucky: ["绿色", "青色", "黑色", "蓝色"], avoid: ["白色", "金色", "黄色", "棕色"] },
  火: { lucky: ["红色", "紫色", "橙色", "绿色"], avoid: ["黑色", "蓝色", "白色", "金色"] },
  土: { lucky: ["黄色", "棕色", "红色", "紫色"], avoid: ["绿色", "青色", "黑色", "蓝色"] },
  金: { lucky: ["白色", "金色", "黄色", "棕色"], avoid: ["红色", "紫色", "绿色", "青色"] },
  水: { lucky: ["黑色", "蓝色", "白色", "金色"], avoid: ["黄色", "棕色", "红色", "紫色"] }
};

export const COLOR_HEX_MAP = {
  红色: "#F44336",
  紫色: "#9C27B0",
  橙色: "#FF9800",
  绿色: "#4CAF50",
  青色: "#00BCD4",
  黑色: "#212121",
  蓝色: "#2196F3",
  灰色: "#9E9E9E",
  白色: "#FFFFFF",
  黄色: "#FFC107",
  棕色: "#795548",
  金色: "#FFD700"
};

export function getColorHex(colorName) {
  return COLOR_HEX_MAP[colorName] || "#9E9E9E";
}

export function getTodayHuangli(huangliList) {
  if (!Array.isArray(huangliList) || huangliList.length === 0) return null;
  const today = new Date().toISOString().slice(0, 10);
  return huangliList.find((item) => item.date === today) || huangliList[0];
}

const COLOR_ELEMENT_MAP = {
  白色: "金", 金色: "金",
  绿色: "木", 青色: "木",
  黑色: "水", 蓝色: "水", 灰色: "水",
  红色: "火", 紫色: "火", 橙色: "火",
  黄色: "土", 棕色: "土"
};

/** 五行相克：key 克 value */
const KE_MAP = { 金: "木", 木: "土", 土: "水", 水: "火", 火: "金" };

const ELEMENT_EN = { 金: "Metal", 木: "Wood", 水: "Water", 火: "Fire", 土: "Earth" };

/**
 * 生成忌穿色的忌讳说明（基于五行相克）。
 * @param {string} color     颜色中文名（如「白色」）
 * @param {string} dayWuxing 当日五行（如「木」）
 * @param {string} lang      "zh" | "en"
 */
export function getAvoidReason(color, dayWuxing, lang) {
  const el = COLOR_ELEMENT_MAP[color];
  if (!el || !dayWuxing) {
    return lang === "zh" ? `「${color}」与今日气场不合，宜避之` : `${color} clashes with today's energy.`;
  }
  if (KE_MAP[el] === dayWuxing) {
    return lang === "zh"
      ? `「${color}」属${el}，${el}克${dayWuxing}，今日五行属${dayWuxing}，不宜上身`
      : `${color} is ${ELEMENT_EN[el]}, which overcomes ${ELEMENT_EN[dayWuxing]} — today's element. Best avoided.`;
  }
  if (KE_MAP[dayWuxing] === el) {
    return lang === "zh"
      ? `「${color}」属${el}，受今日${dayWuxing}气所克，穿了易泄运`
      : `${color} is ${ELEMENT_EN[el]}, weakened by today's ${ELEMENT_EN[dayWuxing]} energy.`;
  }
  return lang === "zh"
    ? `「${color}」属${el}，与今日${dayWuxing}气相冲，宜避之`
    : `${color} (${ELEMENT_EN[el]}) clashes with today's ${ELEMENT_EN[dayWuxing]} energy.`;
}
