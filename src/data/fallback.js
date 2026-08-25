import { fixAssetPaths } from "../utils/asset";

export const fallbackBloggers = [
  {
    id: "b001",
    nickname_cn: "小柚穿搭日记", nickname_en: "YouziStyle",
    avatar: "/images/bloggers/b001-avatar.jpg",
    intro_cn: "162cm通勤穿搭博主，专注职场简约风格分享。",
    intro_en: "162cm office wear blogger focused on minimalist workplace style.",
    height: 162, weight: 48,
    body_type_cn: "梨形", body_type_en: "Pear",
    style_tags_cn: ["静奢风", "格雷系"], style_tags_en: ["Quiet Luxury", "Grey Core"],
    notes: [
      {
        title_cn: "印花裙出街look", title_en: "Printed Dress Street Look",
        image: "/images/bloggers/b001-note1.jpg", likes: 1280, url: "https://example.com/note/1",
        items: [
          { part: "top", image: "/images/bloggers/b001-note1-top.jpg", product_id: "p014" },
          { part: "bottom", image: "/images/bloggers/b001-note1-bottom.jpg", product_id: "p007" },
          { part: "feet", image: "/images/bloggers/b001-note1-feet.jpg", product_id: "p009" }
        ]
      },
      { title_cn: "香芋紫针织衫", title_en: "Lavender Knit at Cafe", image: "/images/bloggers/b001-note2.jpg", likes: 980, url: "https://example.com/note/2" }
    ],
    related_products: ["p001", "p006"]
  },
  {
    id: "b002",
    nickname_cn: "阿May的法式生活", nickname_en: "MayFrenchLife",
    avatar: "/images/bloggers/b002-avatar.jpg",
    intro_cn: "165cm法式风格爱好者，擅长用配饰点亮日常穿搭。",
    intro_en: "165cm French style enthusiast, skilled at using accessories to elevate everyday looks.",
    height: 165, weight: 50,
    body_type_cn: "沙漏形", body_type_en: "Hourglass",
    style_tags_cn: ["法式", "芭蕾甜妹"], style_tags_en: ["French", "Balletcore"],
    notes: [
      {
        title_cn: "奶茶裙配粉开衫", title_en: "Beige Dress with Pink Cardigan",
        image: "/images/bloggers/b002-note1.jpg", likes: 2100, url: "https://example.com/note/3",
        items: [
          { part: "top", image: "/images/bloggers/b002-note1-top.jpg", product_id: "p014" },
          { part: "bottom", image: "/images/bloggers/b002-note1-bottom.jpg", product_id: "p007" },
          { part: "feet", image: "/images/bloggers/b002-note1-feet.jpg", product_id: "p008" }
        ]
      },
      { title_cn: "焦糖吊带裙", title_en: "Caramel Slip Dress", image: "/images/bloggers/b002-note2.jpg", likes: 1560, url: "https://example.com/note/4" }
    ],
    related_products: ["p007", "p011"]
  }
];

export const fallbackCharacters = [
  {
    id: "c001",
    name_cn: "唐晶", name_en: "Tang Jing",
    show_cn: "《我的前半生》", show_en: "The First Half of My Life",
    image: "/images/characters/c001-tangjing.jpg",
    gender: "女装",
    age_range: [26, 40],
    style_tags_cn: ["静奢风", "格雷系"], style_tags_en: ["Quiet Luxury", "Grey Core"],
    description_cn: "干练利落的职场精英，西装与衬衫信手拈来，气场全开",
    description_en: "A sharp and capable career elite who owns every blazer and shirt she wears",
    height_range: [160, 168],
    scenes_cn: ["职场", "商务会议"], scenes_en: ["Workplace", "Business meetings"],
    shoe_match_cn: ["高跟鞋", "乐福鞋"], shoe_match_en: ["Heels", "Loafers"],
    related_products: ["p001", "p006", "p010"]
  },
  {
    id: "c002",
    name_cn: "陈小希", name_en: "Chen Xiaoxi",
    show_cn: "《致我们单纯的小美好》", show_en: "A Love So Beautiful",
    image: "/images/characters/c002-chenxiaoxi.jpg",
    gender: "女装",
    age_range: [13, 22],
    style_tags_cn: ["芭蕾甜妹", "松弛感"], style_tags_en: ["Balletcore", "Effortless"],
    description_cn: "青春甜美的邻家女孩，清新自然，笑容治愈一切",
    description_en: "A sweet girl-next-door whose fresh, natural style heals everything",
    height_range: [155, 163],
    scenes_cn: ["校园", "约会"], scenes_en: ["Campus", "Dates"],
    shoe_match_cn: ["玛丽珍鞋", "运动鞋"], shoe_match_en: ["Mary Janes", "Sneakers"],
    related_products: ["p002", "p007", "p013"]
  },
  {
    id: "c003",
    name_cn: "顾曼桢", name_en: "Gu Manzhen",
    show_cn: "《半生缘》", show_en: "Half a Lifelong Romance",
    image: "/images/characters/c003-gumanzhen.jpg",
    gender: "女装",
    age_range: [20, 35],
    style_tags_cn: ["新中式", "复古"], style_tags_en: ["New Chinese", "Vintage"],
    description_cn: "温婉知性的民国女子，旗袍加身自有一段风流态度",
    description_en: "A gentle, intellectual woman of the Republic era, effortlessly elegant in qipao",
    height_range: [160, 168],
    scenes_cn: ["约会", "文化活动"], scenes_en: ["Dates", "Cultural events"],
    shoe_match_cn: ["低跟鞋", "绣花鞋"], shoe_match_en: ["Low heels", "Embroidered shoes"],
    related_products: ["p010", "p006"]
  },
  {
    id: "c004",
    name_cn: "戚百草", name_en: "Qi Baicao",
    show_cn: "《旋风少女》", show_en: "The Whirlwind Girl",
    image: "/images/characters/c004-qibaicao.jpg",
    gender: "女装",
    age_range: [13, 24],
    style_tags_cn: ["复古运动", "松弛感"], style_tags_en: ["Retro Sporty", "Effortless"],
    description_cn: "坚韧元气的跆拳道少女，简约舒适的穿搭透着满满活力",
    description_en: "A resilient, energetic taekwondo girl whose simple comfy outfits radiate vitality",
    height_range: [155, 165],
    scenes_cn: ["运动", "户外"], scenes_en: ["Sports", "Outdoor"],
    shoe_match_cn: ["运动鞋", "帆布鞋"], shoe_match_en: ["Sneakers", "Canvas shoes"],
    related_products: ["p013", "p004", "p002"]
  },
  {
    id: "c005",
    name_cn: "魏璎珞", name_en: "Wei Yingluo",
    show_cn: "《延禧攻略》", show_en: "Story of Yanxi Palace",
    image: "/images/characters/c005-weiyingluo.jpg",
    gender: "女装",
    age_range: [16, 35],
    style_tags_cn: ["新中式", "知识分子风"], style_tags_en: ["New Chinese", "Poetcore"],
    description_cn: "沉稳聪慧的古典美人，素雅刺绣衬出骨子里的坚韧",
    description_en: "A composed and clever classical beauty whose quiet embroidery reveals inner strength",
    height_range: [158, 166],
    scenes_cn: ["古风摄影", "文化展览"], scenes_en: ["Traditional photoshoots", "Cultural exhibitions"],
    shoe_match_cn: ["绣花鞋", "低跟鞋"], shoe_match_en: ["Embroidered shoes", "Low heels"],
    related_products: ["p010", "p014"]
  },
  {
    id: "c006",
    name_cn: "顾佳", name_en: "Gu Jia",
    show_cn: "《三十而已》", show_en: "Nothing But Thirty",
    image: "/images/characters/c006-gujia.jpg",
    gender: "女装",
    age_range: [28, 42],
    style_tags_cn: ["静奢风", "法式"], style_tags_en: ["Quiet Luxury", "French"],
    description_cn: "精致从容的都市精英，优雅得体，品味无可挑剔",
    description_en: "A poised urban elite with impeccable taste and effortless elegance",
    height_range: [160, 170],
    scenes_cn: ["职场", "社交"], scenes_en: ["Workplace", "Social events"],
    shoe_match_cn: ["高跟鞋", "短靴"], shoe_match_en: ["Heels", "Ankle boots"],
    related_products: ["p001", "p011", "p005"]
  },
  {
    id: "c007",
    name_cn: "曲筱绡", name_en: "Qu Xiaoxiao",
    show_cn: "《欢乐颂》", show_en: "Ode to Joy",
    image: "/images/characters/c007-quxiaoxiao.jpg",
    gender: "女装",
    age_range: [22, 35],
    style_tags_cn: ["辣妹", "复古"], style_tags_en: ["Trendy", "Vintage"],
    description_cn: "古灵精怪的富家女孩，混搭大胆前卫，从不按常理出牌",
    description_en: "A quirky rich girl who mixes bold pieces and never plays by the rules",
    height_range: [152, 162],
    scenes_cn: ["都市社交", "夜生活"], scenes_en: ["City social", "Nightlife"],
    shoe_match_cn: ["高跟鞋", "短靴"], shoe_match_en: ["Heels", "Ankle boots"],
    related_products: ["p012", "p008"]
  },
  {
    id: "c008",
    name_cn: "余周周", name_en: "Yu Zhouzhou",
    show_cn: "《你好，旧时光》", show_en: "My Huckleberry Friends",
    image: "/images/characters/c008-yuzhouzhou.jpg",
    gender: "女装",
    age_range: [13, 24],
    style_tags_cn: ["松弛感", "格雷系"], style_tags_en: ["Effortless", "Grey Core"],
    description_cn: "随性舒适的文艺少女，宽松自然，像旧时光一样温柔",
    description_en: "A laid-back literary girl whose loose, natural style is as gentle as old times",
    height_range: [155, 165],
    scenes_cn: ["校园", "日常"], scenes_en: ["Campus", "Daily life"],
    shoe_match_cn: ["帆布鞋", "运动鞋"], shoe_match_en: ["Canvas shoes", "Sneakers"],
    related_products: ["p003", "p007", "p004"]
  }
];

export const fallbackStars = [
  {
    id: "s001",
    name_cn: "周雨彤", name_en: "Zhou Yutong",
    avatar: "/images/stars/s001-zhouyutong-avatar.jpg",
    height: 165, weight: 48,
    style_tags_cn: ["静奢风", "法式"], style_tags_en: ["Quiet Luxury", "French"],
    looks: [
      {
        image: "/images/stars/s001-zhouyutong-look1.jpg", description_cn: "活动金色礼服造型", description_en: "Gold gown event look", style_tags_cn: ["法式"], style_tags_en: ["French"],
        items: [
          { part: "top", image: "/images/stars/s001-zhouyutong-look1-top.jpg", product_id: "p014" },
          { part: "bottom", image: "/images/stars/s001-zhouyutong-look1-bottom.jpg", product_id: "p007" },
          { part: "feet", image: "/images/stars/s001-zhouyutong-look1-feet.jpg", product_id: "p008" }
        ]
      }
    ],
    related_products: ["p001", "p010"]
  },
  {
    id: "s002",
    name_cn: "赵露思", name_en: "Zhao Lusi",
    avatar: "/images/stars/s002-zhaolusi-avatar.jpg",
    height: 160, weight: 45,
    style_tags_cn: ["芭蕾甜妹", "辣妹"], style_tags_en: ["Balletcore", "Trendy"],
    looks: [
      {
        image: "/images/stars/s002-zhaolusi-look2.jpg", description_cn: "户外蝴蝶结造型", description_en: "Outdoor bow look", style_tags_cn: ["芭蕾甜妹"], style_tags_en: ["Balletcore"],
        items: [
          { part: "top", image: "/images/stars/s002-zhaolusi-look2-top.jpg", product_id: "p002" },
          { part: "bottom", image: "/images/stars/s002-zhaolusi-look2-bottom.jpg", product_id: "p007" },
          { part: "feet", image: "/images/stars/s002-zhaolusi-look2-feet.jpg", product_id: "p013" }
        ]
      }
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
    style_tags_cn: ["复古", "知识分子风"], style_tags_en: ["Vintage", "Poetcore"],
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
    style_tags_cn: ["松弛感", "复古"], style_tags_en: ["Effortless", "Vintage"],
    looks: [
      { image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400", description_cn: "滑板日穿搭", description_en: "Skate day outfit", style_tags_cn: ["松弛感"], style_tags_en: ["Effortless"] }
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
    style_tags_cn: ["法式", "格雷系"], style_tags_en: ["French", "Grey Core"],
    scenes_cn: ["都市街拍"], scenes_en: ["Urban Street"],
    source_url: "https://example.com/magazine/1"
  },
  {
    id: "m002",
    magazine_cn: "VOGUE服饰与美容", magazine_en: "Vogue China",
    year: 2026, season_cn: "夏季", season_en: "Summer",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400",
    style_tags_cn: ["辣妹", "复古运动"], style_tags_en: ["Trendy", "Retro Sporty"],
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
    member_price_cny: 479, member_price_usd: 68,
    category_cn: "上装", category_en: "Tops",
    gender: "女装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["静奢风", "格雷系"], style_tags_en: ["Quiet Luxury", "Grey Core"],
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
    member_price_cny: 103, member_price_usd: 15,
    category_cn: "上装", category_en: "Tops",
    style_tags_cn: ["松弛感", "复古运动"], style_tags_en: ["Effortless", "Retro Sporty"],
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
    member_price_cny: 399, member_price_usd: 57,
    category_cn: "鞋包", category_en: "Shoes & Bags",
    gender: "女装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["法式", "芭蕾甜妹"], style_tags_en: ["French", "Balletcore"],
    color_tags: ["黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p008", global: "https://www.amazon.com/dp/p008" }
  }
];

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

export const fallbackKnowledge = {
  body_types: {
    pear: {
      name_cn: "梨形身材", name_en: "Pear Shape",
      characteristics_cn: "肩窄、腰细、臀腿丰满", characteristics_en: "Narrow shoulders, small waist, fuller hips and thighs",
      recommend_items_cn: ["A字裙", "阔腿裤", "V领上衣"], recommend_items_en: ["A-line skirt", "Wide-leg pants", "V-neck top"],
      avoid_items_cn: ["紧身铅笔裙", "低腰裤"], avoid_items_en: ["Tight pencil skirt", "Low-rise pants"],
      formula_cn: "上浅下深、上繁下简；突出腰线", formula_en: "Light top, dark bottom; emphasize waist"
    },
    apple: {
      name_cn: "苹果型身材", name_en: "Apple Shape",
      characteristics_cn: "四肢纤细，脂肪集中在腰腹", characteristics_en: "Slim limbs, weight concentrated around midsection",
      recommend_items_cn: ["高腰线连衣裙", "V领上衣", "A字型外套"], recommend_items_en: ["Empire waist dress", "V-neck top", "A-line coat"],
      avoid_items_cn: ["紧身腰带", "低腰裤"], avoid_items_en: ["Tight belt", "Low-rise pants"],
      formula_cn: "强调胸线和腿部，弱化腰部", formula_en: "Emphasize bust and legs, downplay waist"
    },
    hourglass: {
      name_cn: "沙漏型身材", name_en: "Hourglass Shape",
      characteristics_cn: "肩宽与臀宽接近，腰线明显", characteristics_en: "Shoulders and hips similar width, defined waist",
      recommend_items_cn: ["收腰连衣裙", "高腰裤", "裹身裙"], recommend_items_en: ["Fitted dress", "High-waisted pants", "Wrap dress"],
      avoid_items_cn: ["过于宽松的衣服"], avoid_items_en: ["Oversized clothing"],
      formula_cn: "突出腰线是核心", formula_en: "Emphasize the waist"
    },
    rectangle: {
      name_cn: "H型/矩形身材", name_en: "Rectangle Shape",
      characteristics_cn: "肩、腰、臀宽度接近", characteristics_en: "Shoulders, waist and hips similar width",
      recommend_items_cn: ["荷叶边上衣", "A字裙", "腰带"], recommend_items_en: ["Ruffle top", "A-line skirt", "Belt"],
      avoid_items_cn: ["直筒连衣裙（无腰线）"], avoid_items_en: ["Straight dress without waist"],
      formula_cn: "制造腰线或制造曲线", formula_en: "Create waist or curves"
    },
    inverted_triangle: {
      name_cn: "倒三角身材", name_en: "Inverted Triangle",
      characteristics_cn: "肩部较宽，臀部较窄", characteristics_en: "Broad shoulders, narrow hips",
      recommend_items_cn: ["V领上衣", "A字裙", "阔腿裤"], recommend_items_en: ["V-neck top", "A-line skirt", "Wide-leg pants"],
      avoid_items_cn: ["垫肩", "泡泡袖", "横条纹上衣"], avoid_items_en: ["Shoulder pads", "Puff sleeves", "Horizontal stripes"],
      formula_cn: "弱化肩部，增加下半身体积感", formula_en: "Minimize shoulders, add volume below"
    }
  },
  color_seasons: {
    spring: {
      name_cn: "春季型", name_en: "Spring",
      characteristics_cn: "暖肤色、浅发色、眼睛明亮", characteristics_en: "Warm skin tone, light hair, bright eyes",
      suitable_cn: ["珊瑚粉", "杏色", "草绿", "天蓝", "米白"], suitable_en: ["Coral Pink", "Apricot", "Grass Green", "Sky Blue", "Ivory"],
      avoid_cn: ["黑色", "深灰", "纯白"], avoid_en: ["Black", "Dark Gray", "Pure White"]
    },
    summer: {
      name_cn: "夏季型", name_en: "Summer",
      characteristics_cn: "冷肤色、发色偏灰、眼睛柔和", characteristics_en: "Cool skin tone, ash-toned hair, soft eyes",
      suitable_cn: ["薰衣草紫", "玫瑰粉", "灰蓝", "浅灰"], suitable_en: ["Lavender", "Rose Pink", "Dusty Blue", "Light Gray"],
      avoid_cn: ["橙色", "金黄", "纯黑"], avoid_en: ["Orange", "Golden Yellow", "Pure Black"]
    },
    autumn: {
      name_cn: "秋季型", name_en: "Autumn",
      characteristics_cn: "暖肤色、深发色、眼睛深棕", characteristics_en: "Warm skin tone, dark hair, deep brown eyes",
      suitable_cn: ["橄榄绿", "芥末黄", "铁锈红", "棕色", "驼色"], suitable_en: ["Olive Green", "Mustard", "Rust Red", "Brown", "Camel"],
      avoid_cn: ["粉色", "纯蓝", "纯白"], avoid_en: ["Pink", "Pure Blue", "Pure White"]
    },
    winter: {
      name_cn: "冬季型", name_en: "Winter",
      characteristics_cn: "冷肤色、深发色、对比强", characteristics_en: "Cool skin tone, dark hair, high contrast",
      suitable_cn: ["正红", "宝蓝", "翠绿", "黑白对比", "冰粉"], suitable_en: ["True Red", "Royal Blue", "Emerald", "Black-White Contrast", "Icy Pink"],
      avoid_cn: ["橙色", "米色", "大地色"], avoid_en: ["Orange", "Beige", "Earth Tones"]
    }
  },
  styles: {
    office: {
      name_cn: "通勤风格", name_en: "Office",
      keywords_cn: ["干练", "利落", "专业"], keywords_en: ["Sharp", "Clean", "Professional"],
      core_items_cn: ["白衬衫", "西装外套", "直筒西裤", "乐福鞋"], core_items_en: ["White Shirt", "Blazer", "Straight Trousers", "Loafers"],
      formula_cn: "西装外套 + 衬衫 + 直筒裤 + 低跟鞋", formula_en: "Blazer + shirt + straight pants + low heels",
      colors_cn: ["黑色", "白色", "灰色", "藏蓝"], colors_en: ["Black", "White", "Gray", "Navy"]
    },
    french: {
      name_cn: "法式风格", name_en: "French",
      keywords_cn: ["慵懒", "优雅", "复古"], keywords_en: ["Laid-back", "Elegant", "Vintage"],
      core_items_cn: ["条纹衫", "贝雷帽", "碎花裙", "玛丽珍鞋"], core_items_en: ["Striped Tee", "Beret", "Floral Dress", "Mary Janes"],
      formula_cn: "条纹衫 + 高腰直筒牛仔裤 + 玛丽珍鞋", formula_en: "Striped tee + high-waist straight jeans + Mary Janes",
      colors_cn: ["红色", "白色", "蓝色", "米色"], colors_en: ["Red", "White", "Blue", "Beige"]
    },
    minimalist: {
      name_cn: "极简风格", name_en: "Minimalist",
      keywords_cn: ["简单", "质感", "高级"], keywords_en: ["Simple", "Quality", "Refined"],
      core_items_cn: ["纯色T恤", "廓形西装", "直筒裤", "小白鞋"], core_items_en: ["Plain Tee", "Oversized Blazer", "Straight Pants", "White Sneakers"],
      formula_cn: "同色系叠穿，注重面料质感", formula_en: "Tonal layering with a focus on fabric quality",
      colors_cn: ["黑色", "白色", "灰色", "驼色"], colors_en: ["Black", "White", "Gray", "Camel"]
    },
    bold: {
      name_cn: "辣妹风格", name_en: "Bold",
      keywords_cn: ["大胆", "性感", "修身"], keywords_en: ["Daring", "Sexy", "Body-hugging"],
      core_items_cn: ["紧身连衣裙", "短上衣", "高腰裤", "皮衣"], core_items_en: ["Bodycon Dress", "Crop Top", "High-waist Pants", "Leather Jacket"],
      formula_cn: "短上衣 + 高腰裤/裙", formula_en: "Crop top + high-waist pants/skirt",
      colors_cn: ["黑色", "红色", "豹纹"], colors_en: ["Black", "Red", "Leopard"]
    },
    sweet: {
      name_cn: "甜美风格", name_en: "Sweet",
      keywords_cn: ["可爱", "柔和", "减龄"], keywords_en: ["Cute", "Soft", "Youthful"],
      core_items_cn: ["蝴蝶结衬衫", "百褶裙", "碎花裙", "玛丽珍鞋"], core_items_en: ["Bow Blouse", "Pleated Skirt", "Floral Dress", "Mary Janes"],
      formula_cn: "雪纺上衣 + 百褶裙 + 玛丽珍鞋", formula_en: "Chiffon top + pleated skirt + Mary Janes",
      colors_cn: ["粉色", "白色", "浅紫"], colors_en: ["Pink", "White", "Light Purple"]
    },
    retro: {
      name_cn: "复古风格", name_en: "Retro",
      keywords_cn: ["年代感", "经典", "优雅"], keywords_en: ["Nostalgic", "Classic", "Elegant"],
      core_items_cn: ["波点裙", "高腰裤", "收腰连衣裙", "牛津鞋"], core_items_en: ["Polka Dot Dress", "High-waist Pants", "Cinched Dress", "Oxford Shoes"],
      formula_cn: "收腰连衣裙 + 复古发带 + 小方包", formula_en: "Cinched dress + retro headband + mini bag",
      colors_cn: ["酒红", "墨绿", "姜黄", "棕色"], colors_en: ["Wine Red", "Dark Green", "Mustard", "Brown"]
    }
  },
  scenes: {
    office: {
      name_cn: "职场", name_en: "Workplace",
      requirements_cn: "得体、专业、舒适", requirements_en: "Appropriate, professional, comfortable",
      formula_cn: "西装外套 + 衬衫 + 直筒西裤/半裙", formula_en: "Blazer + shirt + straight trousers/skirt",
      tips_cn: "避免过于暴露，鞋子低跟或平底", tips_en: "Avoid overly revealing pieces; low heels or flats"
    },
    date: {
      name_cn: "约会", name_en: "Date",
      requirements_cn: "展现个人魅力，突出女性化", requirements_en: "Show your charm, emphasize femininity",
      formula_cn: "碎花连衣裙 + 高跟鞋", formula_en: "Floral dress + heels",
      tips_cn: "可适当增加露肤度，柔美面料", tips_en: "A bit more skin is fine; soft, flowing fabrics"
    },
    vacation: {
      name_cn: "度假", name_en: "Vacation",
      requirements_cn: "舒适、上镜、易搭配", requirements_en: "Comfortable, photogenic, easy to mix and match",
      formula_cn: "连衣裙 + 草帽 + 凉鞋", formula_en: "Dress + straw hat + sandals",
      tips_cn: "颜色可明亮，面料轻薄透气", tips_en: "Brighter colors; light, breathable fabrics"
    },
    daily: {
      name_cn: "日常", name_en: "Daily",
      requirements_cn: "轻松、舒适、有个人风格", requirements_en: "Relaxed, comfortable, with personal style",
      formula_cn: "T恤 + 牛仔裤 + 运动鞋", formula_en: "Tee + jeans + sneakers",
      tips_cn: "可叠穿增加层次，配饰点亮", tips_en: "Layer for depth; use accessories as accents"
    }
  }
};

// 为所有 fallback 数据中的 "/images/..." 路径拼接部署 base 前缀
[
  fallbackBloggers,
  fallbackCharacters,
  fallbackStars,
  fallbackLocals,
  fallbackMagazines,
  fallbackProducts,
  fallbackHuangli,
  fallbackKnowledge
].forEach(fixAssetPaths);
