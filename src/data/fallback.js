export const fallbackBloggers = [
  {
    id: "b001",
    nickname_cn: "小柚穿搭日记", nickname_en: "YouziStyle",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
    intro_cn: "162cm通勤穿搭博主，专注职场简约风格分享。",
    intro_en: "162cm office wear blogger focused on minimalist workplace style.",
    height: 162, weight: 48,
    body_type_cn: "梨形", body_type_en: "Pear",
    style_tags_cn: ["通勤", "极简"], style_tags_en: ["Office", "Minimalist"],
    notes: [
      { title_cn: "周一开会穿搭", title_en: "Monday Meeting Look", image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400", likes: 1280, url: "https://example.com/note/1" }
    ],
    related_products: ["p001", "p006"]
  },
  {
    id: "b002",
    nickname_cn: "阿May的法式生活", nickname_en: "MayFrenchLife",
    avatar: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400",
    intro_cn: "165cm法式风格爱好者，擅长用配饰点亮日常穿搭。",
    intro_en: "165cm French style enthusiast, skilled at using accessories to elevate everyday looks.",
    height: 165, weight: 50,
    body_type_cn: "沙漏形", body_type_en: "Hourglass",
    style_tags_cn: ["法式", "甜美"], style_tags_en: ["French", "Sweet"],
    notes: [
      { title_cn: "丝巾的十种绑法", title_en: "10 Ways to Tie a Scarf", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400", likes: 2100, url: "https://example.com/note/3" }
    ],
    related_products: ["p007", "p011"]
  }
];

export const fallbackCharacters = [
  {
    id: "c001",
    name_cn: "林悦", name_en: "Lin Yue",
    show_cn: "《我的前半生》", show_en: "The First Half of My Life",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    style_tags_cn: ["通勤", "极简"], style_tags_en: ["Office", "Minimalist"],
    height_range: [160, 168],
    scenes_cn: ["职场", "商务会议"], scenes_en: ["Workplace", "Business Meeting"],
    description_cn: "干练利落的职场女性，偏好简约剪裁与中性色调，展现独立自信的一面。",
    description_en: "A sharp, capable career woman who favors clean cuts and neutral tones, radiating independence and confidence.",
    related_products: ["p001", "p006", "p010"],
    shoe_match: ["高跟鞋", "乐福鞋"]
  },
  {
    id: "c002",
    name_cn: "夏语冰", name_en: "Xia Yubing",
    show_cn: "《致我们单纯的小美好》", show_en: "A Love So Beautiful",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    style_tags_cn: ["甜美", "法式"], style_tags_en: ["Sweet", "French"],
    height_range: [155, 163],
    scenes_cn: ["校园", "约会"], scenes_en: ["Campus", "Date"],
    description_cn: "青春甜美的邻家女孩，喜欢碎花裙与蝴蝶结元素，散发少女气息。",
    description_en: "A sweet girl-next-door type who loves floral dresses and bow details, giving off youthful charm.",
    related_products: ["p007", "p008", "p011"],
    shoe_match: ["玛丽珍鞋", "高跟鞋"]
  }
];

export const fallbackStars = [
  {
    id: "s001",
    name_cn: "周雨彤", name_en: "Zhou Yutong",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
    height: 165, weight: 48,
    style_tags_cn: ["通勤", "法式"], style_tags_en: ["Office", "French"],
    looks: [
      { image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400", description_cn: "机场西装look", description_en: "Airport blazer look", style_tags_cn: ["通勤"], style_tags_en: ["Office"] }
    ],
    related_products: ["p001", "p010"]
  },
  {
    id: "s002",
    name_cn: "赵露思", name_en: "Zhao Lusi",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    height: 160, weight: 45,
    style_tags_cn: ["甜美", "辣妹"], style_tags_en: ["Sweet", "Trendy"],
    looks: [
      { image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", description_cn: "综艺甜美造型", description_en: "Variety show sweet look", style_tags_cn: ["甜美"], style_tags_en: ["Sweet"] }
    ],
    related_products: ["p008", "p012"]
  }
];

export const fallbackLocals = [
  {
    id: "l001",
    name_cn: "阿茶", name_en: "Acha",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    height: 158, weight: 52,
    style_tags_cn: ["复古", "文艺"], style_tags_en: ["Retro", "Artsy"],
    looks: [
      { image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400", description_cn: "周末旧书店穿搭", description_en: "Weekend bookstore look", style_tags_cn: ["复古"], style_tags_en: ["Retro"] }
    ],
    related_products: []
  },
  {
    id: "l002",
    name_cn: "李同", name_en: "Li Tong",
    avatar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    height: 175, weight: 68,
    style_tags_cn: ["街头", "休闲"], style_tags_en: ["Street", "Casual"],
    looks: [
      { image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400", description_cn: "滑板日穿搭", description_en: "Skate day outfit", style_tags_cn: ["街头"], style_tags_en: ["Street"] }
    ],
    related_products: []
  }
];

export const fallbackMagazines = [
  {
    id: "m001",
    magazine_cn: "时尚芭莎", magazine_en: "Harper's Bazaar",
    year: 2026, season_cn: "春季", season_en: "Spring",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400",
    style_tags_cn: ["法式", "极简"], style_tags_en: ["French", "Minimalist"],
    scenes_cn: ["都市街拍"], scenes_en: ["Urban Street"],
    source_url: "https://example.com/magazine/1"
  },
  {
    id: "m002",
    magazine_cn: "VOGUE服饰与美容", magazine_en: "Vogue China",
    year: 2026, season_cn: "夏季", season_en: "Summer",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400",
    style_tags_cn: ["辣妹", "运动"], style_tags_en: ["Trendy", "Sporty"],
    scenes_cn: ["海滨度假"], scenes_en: ["Seaside Vacation"],
    source_url: "https://example.com/magazine/2"
  }
];

export const fallbackProducts = [
  {
    id: "p001",
    brand_cn: "太平鸟", brand_en: "PEACEBIRD",
    title_cn: "羊毛混纺西装外套", title_en: "Wool Blend Blazer",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    price_cny: 599, price_usd: 85,
    category_cn: "上装", category_en: "Tops",
    style_tags_cn: ["通勤", "极简"], style_tags_en: ["Office", "Minimalist"],
    color_tags: ["黑色", "灰色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p001", global: "https://www.amazon.com/dp/p001" }
  },
  {
    id: "p002",
    brand_cn: "森马", brand_en: "Semir",
    title_cn: "纯棉圆领T恤", title_en: "Cotton Crew Neck Tee",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    price_cny: 129, price_usd: 19,
    category_cn: "上装", category_en: "Tops",
    style_tags_cn: ["美式休闲", "运动"], style_tags_en: ["American Casual", "Sporty"],
    color_tags: ["白色", "蓝色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p002", global: "https://www.amazon.com/dp/p002" }
  },
  {
    id: "p008",
    brand_cn: "安正时尚", brand_en: "Anzheng Fashion",
    title_cn: "尖头细跟高跟鞋", title_en: "Pointed Toe Stiletto Heels",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
    price_cny: 499, price_usd: 71,
    category_cn: "鞋包", category_en: "Shoes & Bags",
    style_tags_cn: ["法式", "甜美"], style_tags_en: ["French", "Sweet"],
    color_tags: ["黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p008", global: "https://www.amazon.com/dp/p008" }
  }
];

export const fallbackLookbooks = {
  character: {
    id: "lb-character",
    cover: "/lookbook/1.jpg",
    images: ["/lookbook/1.jpg"],
    index: "01",
    title_cn: "Jacques Wei 造型辑",
    title_en: "Jacques Wei Lookbook",
    caption_cn: "条纹衬衫叠巧克力棕丝绒裹裙。",
    caption_en: "Striped shirt with a chocolate velvet wrap skirt."
  },
  blogger: {
    id: "lb-blogger",
    cover: "/lookbook/2.jpg",
    images: ["/lookbook/2.jpg"],
    index: "02",
    title_cn: "质感肖像 Lookbook",
    title_en: "Texture Portrait Lookbook",
    caption_cn: "冷淡编辑风肖像，适合相似身材参考。",
    caption_en: "Editorial portrait for a similar-body reference."
  },
  star: {
    id: "lb-star",
    cover: "/lookbook/3.jpg",
    images: ["/lookbook/3.jpg"],
    index: "03",
    title_cn: "白衬衫清冷造型",
    title_en: "White Shirt Cool Look",
    caption_cn: "白衬衫与细金饰。",
    caption_en: "White shirt and delicate gold jewelry."
  },
  magazine: {
    id: "lb-magazine",
    cover: "/lookbook/4.jpg",
    images: ["/lookbook/4.jpg"],
    index: "04",
    title_cn: "秀场混搭造型参考",
    title_en: "Runway Mix Lookbook",
    caption_cn: "粉格大衣与豹纹披肩。",
    caption_en: "Pink plaid coat with a leopard stole."
  }
};

export const fallbackHuangli = [
  {
    date: "2026-08-23",
    lunar_cn: "二〇二六年七月十一",
    lunar_en: "Jul 11, Lunar Year 2026",
    day_wuxing: "木",
    day_wuxing_en: "Wood",
    lucky_colors: ["绿色", "青色", "黑色", "蓝色"],
    avoid_colors: ["白色", "金色", "黄色", "棕色"],
    yi_cn: ["购物", "会友", "签约"],
    yi_en: ["Shopping", "Meeting Friends", "Signing Contracts"],
    ji_cn: ["争吵", "远行"],
    ji_en: ["Arguing", "Long Travel"],
    recommended_products: ["p001", "p002", "p008"]
  },
  {
    date: "2026-08-24",
    lunar_cn: "二〇二六年七月十二",
    lunar_en: "Jul 12, Lunar Year 2026",
    day_wuxing: "火",
    day_wuxing_en: "Fire",
    lucky_colors: ["红色", "紫色", "橙色", "绿色"],
    avoid_colors: ["黑色", "蓝色", "白色", "金色"],
    yi_cn: ["约会", "聚会", "拍照"],
    yi_en: ["Dating", "Gatherings", "Photography"],
    ji_cn: ["熬夜", "冲动消费"],
    ji_en: ["Staying Up Late", "Impulse Spending"],
    recommended_products: ["p008", "p001", "p002"]
  }
];
