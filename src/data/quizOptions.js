/** Quiz 与家庭报告共用的风格/鞋履选项，按性别（及年龄段）区分，避免男装用户看到女装专属选项 */

export const DEFAULT_STYLE_OPTIONS = [
  { value: "格雷系", label_cn: "格雷系", label_en: "Grey Core" },
  { value: "静奢风", label_cn: "静奢风", label_en: "Quiet Luxury" },
  { value: "松弛感", label_cn: "松弛感", label_en: "Effortless" },
  { value: "新中式", label_cn: "新中式", label_en: "New Chinese" },
  { value: "知识分子风", label_cn: "知识分子风", label_en: "Poetcore" },
  { value: "芭蕾甜妹", label_cn: "芭蕾甜妹", label_en: "Balletcore" },
  { value: "辣妹", label_cn: "辣妹", label_en: "Trendy" },
  { value: "复古", label_cn: "复古", label_en: "Vintage" },
  { value: "复古运动", label_cn: "复古运动", label_en: "Retro Sporty" },
  { value: "法式", label_cn: "法式", label_en: "French" }
];

export const MALE_STYLE_OPTIONS = [
  { value: "商务正装", label_cn: "商务正装", label_en: "Business Formal" },
  { value: "英伦绅士", label_cn: "英伦绅士", label_en: "British Gentleman" },
  { value: "运动休闲", label_cn: "运动休闲", label_en: "Sporty Casual" },
  { value: "极简极客", label_cn: "极简极客", label_en: "Minimal Geek" },
  { value: "潮流街头", label_cn: "潮流街头", label_en: "Streetwear" },
  { value: "暖男针织", label_cn: "暖男针织", label_en: "Cozy Knit" }
];

export const SENIOR_STYLE_OPTIONS = [
  { value: "得体大方", label_cn: "得体大方", label_en: "Polished & Refined" },
  { value: "优雅经典", label_cn: "优雅经典", label_en: "Elegant Classic" },
  { value: "舒适休闲", label_cn: "舒适休闲", label_en: "Comfort Casual" },
  { value: "简约百搭", label_cn: "简约百搭", label_en: "Simple Versatile" }
];

export const DEFAULT_SHOE_OPTIONS = [
  { value: "高跟鞋", label_cn: "高跟鞋", label_en: "Heels" },
  { value: "运动鞋", label_cn: "运动鞋", label_en: "Sneakers" },
  { value: "马丁靴", label_cn: "马丁靴", label_en: "Combat Boots" },
  { value: "玛丽珍鞋", label_cn: "玛丽珍鞋", label_en: "Mary Janes" },
  { value: "乐福鞋", label_cn: "乐福鞋", label_en: "Loafers" }
];

export const MALE_SHOE_OPTIONS = [
  { value: "皮鞋", label_cn: "皮鞋", label_en: "Dress Shoes" },
  { value: "乐福鞋", label_cn: "乐福鞋", label_en: "Loafers" },
  { value: "运动鞋", label_cn: "运动鞋", label_en: "Sneakers" },
  { value: "马丁靴", label_cn: "马丁靴", label_en: "Combat Boots" },
  { value: "板鞋", label_cn: "板鞋", label_en: "Skate Shoes" }
];

/** 风格选项：男装取男性风格，46+取中老年风格，二者都命中则合并去重 */
export function getStyleOptions(gender, age) {
  const isMale = gender === "男装";
  const isSenior = age === "46+";
  if (isMale && isSenior) {
    const merged = [...MALE_STYLE_OPTIONS];
    SENIOR_STYLE_OPTIONS.forEach((option) => {
      if (!merged.some((item) => item.value === option.value)) {
        merged.push(option);
      }
    });
    return merged;
  }
  if (isMale) return MALE_STYLE_OPTIONS;
  if (isSenior) return SENIOR_STYLE_OPTIONS;
  return DEFAULT_STYLE_OPTIONS;
}

/** 鞋履选项：男装取男性鞋款，避免出现高跟鞋/玛丽珍鞋等不适用选项 */
export function getShoeOptions(gender) {
  return gender === "男装" ? MALE_SHOE_OPTIONS : DEFAULT_SHOE_OPTIONS;
}
