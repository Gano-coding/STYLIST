// 静态资源路径处理：GitHub Pages 部署在 /STYLIST/ 子路径下，
// 所有以 / 开头的站内资源（/data/、/images/）都需要拼上 base 前缀。
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (p) =>
  typeof p === "string" && p.startsWith("/") ? BASE + p : p;

// AI 生图占位：站内暂无真实素材图的专题卡片，用统一的文生图接口生成配图
const AI_IMAGE_ENDPOINT = "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image";

export function aiImage(prompt, size = "portrait_4_3") {
  const framed = `${prompt}, full body, head and face fully visible within frame, no cropping`;
  return `${AI_IMAGE_ENDPOINT}?prompt=${encodeURIComponent(framed)}&image_size=${size}`;
}

// 递归遍历数据，将 "/images/..." 字符串改为带 base 前缀（原地修改并返回）
export function fixAssetPaths(data) {
  if (Array.isArray(data)) {
    data.forEach(fixAssetPaths);
  } else if (data && typeof data === "object") {
    for (const key of Object.keys(data)) {
      const value = data[key];
      if (typeof value === "string" && value.startsWith("/images/")) {
        data[key] = BASE + value;
      } else {
        fixAssetPaths(value);
      }
    }
  }
  return data;
}
