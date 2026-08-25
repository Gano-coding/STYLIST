// 静态资源路径处理：GitHub Pages 部署在 /STYLIST/ 子路径下，
// 所有以 / 开头的站内资源（/data/、/images/）都需要拼上 base 前缀。
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (p) =>
  typeof p === "string" && p.startsWith("/") ? BASE + p : p;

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
