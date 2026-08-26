import { fixAssetPaths, aiImage } from "../utils/asset";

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
  },
  {
    id: "b009",
    nickname_cn: "深夜徐老师", nickname_en: "MidnightXu",
    avatar: "",
    intro_cn: "娱乐圈人脉博主，分享明星互动、穿搭造型与好物种草内容。",
    intro_en: "Lifestyle creator sharing celebrity encounters, styling looks, and product picks.",
    style_tags_cn: ["穿搭", "美妆好物"], style_tags_en: ["Fashion Styling", "Beauty Picks"],
    notes: [
      {
        title_cn: "审美提升课 ｜ 欧阳娜娜神级造型师来啦！#穿搭 #如果会穿搭是一种天赋#抖音时尚设计师大赛",
        title_en: "Style Class | Ouyang Nana's Top Stylist Joins In! #OOTD",
        image: "", likes: 27000, url: "https://www.douyin.com/video/7662356906674497769"
      },
      {
        title_cn: "徐如蓝衣帽间roomtour，此女衣品极高！#徐如蓝 #穿搭#roomtour #第二代多维面膜",
        title_en: "Xu Rulan's Closet Room Tour, Impeccable Taste! #OOTD",
        image: "", likes: 142000, url: "https://www.douyin.com/video/7670467528725277878"
      }
    ],
    related_products: []
  },
  {
    id: "b010",
    nickname_cn: "彭高", nickname_en: "Peng Gao",
    avatar: "/images/bloggers/b010-avatar.jpg",
    intro_cn: "生活方式博主，喜欢用一台DV记录海边与城市，穿衣偏爱干净利落的通勤质感。",
    intro_en: "Lifestyle creator who films the sea and city on a handheld camcorder, with a clean and refined take on everyday commute style.",
    style_tags_cn: ["简约通勤", "clean fit", "格雷系"], style_tags_en: ["Clean Commute", "Clean Fit", "Grey Core"],
    notes: [
      {
        title_cn: "咖啡店前的 clean fit｜深蓝衬衫叠白T+黑西裤", title_en: "Clean Fit Before Café | Navy Layered Shirt + Black Trousers",
        image: "/images/bloggers/b010-note1.jpg", likes: 8600, url: "https://www.xiaohongshu.com/user/profile/6155d8fc0000000002022554",
        items: [
          { part: "top", image: "/images/bloggers/b010-note1-top.jpg", product_id: "pm013" },
          { part: "bottom", image: "/images/bloggers/b010-note1-bottom.jpg", product_id: "pm014" },
          { part: "feet", image: "/images/products/pm015-shoes.jpg", product_id: "pm015" },
          { part: "belt", image: "/images/products/pm016-belt.jpg", product_id: "pm016" }
        ]
      },
      { title_cn: "盐系通勤感", title_en: "Salt-Style Commute Vibe", image: "/images/bloggers/b010-note2.jpg", likes: 5300, url: "https://www.xiaohongshu.com/user/profile/6155d8fc0000000002022554" }
    ],
    related_products: ["pm013", "pm014", "pm015", "pm016"]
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
  },
  {
    id: "c009",
    name_cn: "托尼·史塔克", name_en: "Tony Stark",
    show_cn: "《钢铁侠》", show_en: "Iron Man",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    gender: "男装",
    age_range: [30, 50],
    style_tags_cn: ["西装", "精致", "商务", "商务正装"], style_tags_en: ["Suit", "Refined", "Business", "Business Formal"],
    description_cn: "精致西装与自信气场，你就是行走的高级感。",
    description_en: "Sharp suits and confident presence, you are walking luxury.",
    humor_cn: "你的西装比你的存款还多。",
    humor_en: "You own more suits than savings.",
    height_range: [170, 185],
    scenes_cn: ["上班", "宴会", "职场"], scenes_en: ["Office", "Banquet", "Workplace"],
    shoe_match_cn: ["乐福鞋"], shoe_match_en: ["Loafers"],
    related_products: ["p024", "p025"]
  },
  {
    id: "c010",
    name_cn: "詹姆斯·邦德", name_en: "James Bond",
    show_cn: "《007系列》", show_en: "007 Series",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    gender: "男装",
    age_range: [35, 55],
    style_tags_cn: ["正装", "优雅", "绅士", "英伦绅士"], style_tags_en: ["Formal", "Elegant", "Gentleman", "British Gentleman"],
    description_cn: "永远合身的正装，细节决定品味。",
    description_en: "Always well-fitted formal wear, details define taste.",
    humor_cn: "你的衬衫永远熨得一丝不苟。",
    humor_en: "Your shirts are always perfectly pressed.",
    height_range: [175, 190],
    scenes_cn: ["宴会", "约会"], scenes_en: ["Banquet", "Date"],
    shoe_match_cn: ["乐福鞋"], shoe_match_en: ["Loafers"],
    related_products: ["p024", "p027"]
  },
  {
    id: "c011",
    name_cn: "史蒂夫·乔布斯", name_en: "Steve Jobs",
    show_cn: "《传记片》", show_en: "Biography",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600",
    gender: "男装",
    age_range: [35, 60],
    style_tags_cn: ["极简", "黑色高领", "极客", "极简极客"], style_tags_en: ["Minimalist", "Black Turtleneck", "Geek", "Minimal Geek"],
    description_cn: "黑色高领衫 + 牛仔裤，极简就是你的哲学。",
    description_en: "Black turtleneck + jeans, minimalism is your philosophy.",
    humor_cn: "你的衣橱里全是黑色高领衫，你追求的是一键穿衣。",
    humor_en: "Your closet is all black turtlenecks. One-click dressing is your goal.",
    height_range: [175, 190],
    scenes_cn: ["上班", "日常", "职场"], scenes_en: ["Office", "Daily", "Workplace"],
    shoe_match_cn: ["运动鞋"], shoe_match_en: ["Sneakers"],
    related_products: ["p028", "p029"]
  },
  {
    id: "c012",
    name_cn: "钱德勒·宾", name_en: "Chandler Bing",
    show_cn: "《老友记》", show_en: "Friends",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
    gender: "男装",
    age_range: [25, 40],
    style_tags_cn: ["90年代", "休闲", "针织衫", "暖男针织"], style_tags_en: ["90s", "Casual", "Knitwear", "Cozy Knit"],
    description_cn: "90年代休闲风，针织衫配卡其裤，轻松又讨喜。",
    description_en: "90s casual, knitwear with khakis, relaxed and charming.",
    humor_cn: "你的幽默感和你的穿搭一样，轻松不刻意。",
    humor_en: "Your humor is as effortless as your style.",
    height_range: [170, 185],
    scenes_cn: ["日常", "约会"], scenes_en: ["Daily", "Date"],
    shoe_match_cn: ["乐福鞋", "运动鞋"], shoe_match_en: ["Loafers", "Sneakers"],
    related_products: ["p030", "p031"]
  },
  {
    id: "c013",
    name_cn: "夏洛克·福尔摩斯", name_en: "Sherlock Holmes",
    show_cn: "《神探夏洛克》", show_en: "Sherlock",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600",
    gender: "男装",
    age_range: [28, 45],
    style_tags_cn: ["英伦", "大衣", "围巾", "英伦绅士"], style_tags_en: ["British", "Coat", "Scarf", "British Gentleman"],
    description_cn: "长款大衣配围巾，英伦文艺气质拉满。",
    description_en: "Long coat with scarf, full British literary vibe.",
    humor_cn: "你的观察力可能比你的穿搭更犀利。",
    humor_en: "Your observation skills might be sharper than your style.",
    height_range: [175, 190],
    scenes_cn: ["日常", "上班", "职场"], scenes_en: ["Daily", "Office", "Workplace"],
    shoe_match_cn: ["乐福鞋"], shoe_match_en: ["Loafers"],
    related_products: ["p032", "p027"]
  },
  {
    id: "c014",
    name_cn: "泰德·拉索", name_en: "Ted Lasso",
    show_cn: "《足球教练》", show_en: "Ted Lasso",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=600",
    gender: "男装",
    age_range: [30, 50],
    style_tags_cn: ["运动", "休闲", "亲和", "运动休闲"], style_tags_en: ["Sporty", "Casual", "Friendly", "Sporty Casual"],
    description_cn: "运动外套配休闲裤，亲和力就是你的魅力。",
    description_en: "Track jacket with casual pants, friendliness is your charm.",
    humor_cn: "你的衣柜里运动服比正装多。",
    humor_en: "You have more sportswear than formal wear.",
    height_range: [170, 185],
    scenes_cn: ["日常", "运动", "户外旅行"], scenes_en: ["Daily", "Sports", "Outdoor Travel"],
    shoe_match_cn: ["运动鞋"], shoe_match_en: ["Sneakers"],
    related_products: ["p034", "p035"]
  },
  {
    id: "c015",
    name_cn: "陈道明（康熙）", name_en: "Chen Daoming (Kangxi)",
    show_cn: "《康熙王朝》", show_en: "Kangxi Dynasty",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600",
    gender: "男装",
    age_range: [45, 65],
    style_tags_cn: ["中式", "大气", "稳重", "得体大方"], style_tags_en: ["Chinese Style", "Dignified", "Stable", "Polished & Refined"],
    description_cn: "中式正装，大气沉稳，不怒自威。",
    description_en: "Chinese formal wear, dignified and composed.",
    humor_cn: "你有一种'我不说话也有人听'的气场。",
    humor_en: "You have a presence that commands attention without speaking.",
    height_range: [168, 180],
    scenes_cn: ["宴会", "上班", "职场"], scenes_en: ["Banquet", "Office", "Workplace"],
    shoe_match_cn: ["乐福鞋"], shoe_match_en: ["Loafers"],
    related_products: ["p036", "p026"]
  },
  {
    id: "c016",
    name_cn: "高启强", name_en: "Gao Qiqiang",
    show_cn: "《狂飙》", show_en: "The Knockout",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600",
    gender: "男装",
    age_range: [40, 60],
    style_tags_cn: ["商界", "深色系", "大佬", "商务正装"], style_tags_en: ["Business", "Dark Tones", "Boss", "Business Formal"],
    description_cn: "深色系商务穿搭，低调但有分量。",
    description_en: "Dark-toned business attire, understated but weighty.",
    humor_cn: "你的深色衣服可以开一家店了。",
    humor_en: "You could open a store with your dark clothes.",
    height_range: [170, 182],
    scenes_cn: ["宴会", "上班", "职场"], scenes_en: ["Banquet", "Office", "Workplace"],
    shoe_match_cn: ["乐福鞋"], shoe_match_en: ["Loafers"],
    related_products: ["p036", "p033"]
  },
  {
    id: "char_e001",
    name_cn: "米兰达·普里斯特利", name_en: "Miranda Priestly",
    show_cn: "穿普拉达的女王", show_en: "The Devil Wears Prada",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600",
    gender: "女装",
    age_range: [45, 65],
    style_tags_cn: ["优雅", "高级", "成熟"], style_tags_en: ["Elegant", "High-end", "Mature"],
    description_cn: "银发配简洁剪裁，成熟女性的优雅范本。",
    description_en: "Silver hair with clean cuts, the epitome of mature elegance.",
    height_range: [160, 175],
    scenes_cn: ["上班", "宴会"], scenes_en: ["Office", "Banquet"],
    humor_cn: "你的气场让整个房间安静下来。",
    humor_en: "Your presence silences the room.",
    related_products: ["pf001", "pf002"]
  },
  {
    id: "char_e002",
    name_cn: "白素贞（赵雅芝版）", name_en: "Bai Suzhen (Angie Chiu)",
    show_cn: "新白娘子传奇", show_en: "The Legend of White Snake",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600",
    gender: "女装",
    age_range: [45, 70],
    style_tags_cn: ["古典", "优雅", "温婉"], style_tags_en: ["Classical", "Elegant", "Graceful"],
    description_cn: "岁月沉淀的优雅，温柔而有力量。",
    description_en: "Elegance refined by time, gentle yet powerful.",
    height_range: [158, 170],
    scenes_cn: ["日常", "宴会"], scenes_en: ["Daily", "Banquet"],
    humor_cn: "你的优雅，是时间沉淀出来的。",
    humor_en: "Your elegance is refined by time.",
    related_products: ["pf003", "pf004"]
  },
  {
    id: "char_e003",
    name_cn: "时尚奶奶团", name_en: "Fashion Grannies",
    show_cn: "时尚奶奶团", show_en: "Fashion Grannies",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600",
    gender: "女装",
    age_range: [55, 75],
    style_tags_cn: ["精致", "大胆", "活力"], style_tags_en: ["Refined", "Bold", "Energetic"],
    description_cn: "年龄不是限制，精致到老就是态度。",
    description_en: "Age is no limit, being refined till old age is an attitude.",
    height_range: [155, 168],
    scenes_cn: ["日常", "聚会"], scenes_en: ["Daily", "Party"],
    humor_cn: "你的穿搭让年轻人都自愧不如。",
    humor_en: "Your style puts young people to shame.",
    related_products: ["pf005", "pf006"]
  },
  {
    id: "char_e004",
    name_cn: "纪晓岚（张国立版）", name_en: "Ji Xiaolan (Zhang Guoli)",
    show_cn: "铁齿铜牙纪晓岚", show_en: "The Bronze Teeth",
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=600",
    gender: "男装",
    age_range: [50, 70],
    style_tags_cn: ["中式", "儒雅", "舒适"], style_tags_en: ["Chinese Style", "Refined", "Comfortable"],
    description_cn: "中式便装，儒雅随和，智慧藏在细节里。",
    description_en: "Chinese casual wear, refined and amiable, wisdom in details.",
    height_range: [165, 178],
    scenes_cn: ["日常", "会友"], scenes_en: ["Daily", "Friends"],
    humor_cn: "你的穿搭和你的谈吐一样，让人舒服。",
    humor_en: "Your style is as comfortable as your conversation.",
    related_products: ["pm011", "pm012"]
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

/** 专题：2026中国时装周灵感 —— 各城市时装周秀场造型速览卡片 */
export const fallbackFashionWeekTopics = [
  {
    id: "fw001",
    city_cn: "上海", city_en: "Shanghai",
    title_cn: "廓形西装 × 解构剪裁", title_en: "Oversized Blazer × Deconstructed Cut",
    image: aiImage("Chinese fashion week runway model wearing oversized deconstructed blazer, editorial photography, studio lighting"),
    tag_cn: "秀场直击", tag_en: "Runway"
  },
  {
    id: "fw002",
    city_cn: "北京", city_en: "Beijing",
    title_cn: "新中式立领长风衣", title_en: "New Chinese Stand-Collar Trench",
    image: aiImage("fashion week model wearing new Chinese style stand collar long trench coat, runway photography, minimal background"),
    tag_cn: "国风新解", tag_en: "New Chinese Style"
  },
  {
    id: "fw003",
    city_cn: "广州", city_en: "Guangzhou",
    title_cn: "透视薄纱叠穿", title_en: "Sheer Layering",
    image: aiImage("fashion week runway model wearing sheer layered dress, avant-garde styling, editorial photography"),
    tag_cn: "先锋造型", tag_en: "Avant-garde"
  },
  {
    id: "fw004",
    city_cn: "成都", city_en: "Chengdu",
    title_cn: "机能风工装叠搭", title_en: "Techwear Utility Layers",
    image: aiImage("fashion week model wearing techwear utility jacket layered outfit, streetwear runway photography"),
    tag_cn: "机能街头", tag_en: "Techwear"
  },
  {
    id: "fw005",
    city_cn: "深圳", city_en: "Shenzhen",
    title_cn: "金属光泽晚装", title_en: "Metallic Sheen Evening Look",
    image: aiImage("fashion week runway model wearing metallic sheen evening gown, glossy fabric, studio runway lighting"),
    tag_cn: "秀场高定", tag_en: "Haute Couture"
  },
  {
    id: "fw006",
    city_cn: "杭州", city_en: "Hangzhou",
    title_cn: "丝绸印花套装", title_en: "Silk Print Co-ord Set",
    image: aiImage("fashion week model wearing silk printed co-ord set, elegant runway photography, soft lighting"),
    tag_cn: "东方丝语", tag_en: "Silk Story"
  }
];

/** 专题：欲望都市 —— 都市女性精致造型灵感卡片 */
export const fallbackDesireCityTopics = [
  {
    id: "sc001",
    title_cn: "露肩晚宴裙 + 高跟鞋", title_en: "Off-Shoulder Evening Dress + Heels",
    image: aiImage("stylish woman in Manhattan wearing off-shoulder cocktail dress and stiletto heels, urban street style photography"),
    tag_cn: "都市晚宴", tag_en: "City Soirée"
  },
  {
    id: "sc002",
    title_cn: "豹纹大衣 + 墨镜", title_en: "Leopard Print Coat + Sunglasses",
    image: aiImage("confident woman walking in New York city wearing leopard print coat and oversized sunglasses, street style photography"),
    tag_cn: "个性张扬", tag_en: "Bold Statement"
  },
  {
    id: "sc003",
    title_cn: "芭蕾粉西装套裙", title_en: "Ballet Pink Power Suit",
    image: aiImage("elegant woman wearing pink power suit skirt set in downtown city, fashion street photography"),
    tag_cn: "职场魅力", tag_en: "Career Glam"
  },
  {
    id: "sc004",
    title_cn: "羽毛披肩 + 珠饰手包", title_en: "Feather Wrap + Beaded Clutch",
    image: aiImage("glamorous woman wearing feather wrap shawl holding beaded clutch bag, city nightlife fashion photography"),
    tag_cn: "夜生活风尚", tag_en: "Nightlife Chic"
  },
  {
    id: "sc005",
    title_cn: "印花连衣裙 + 贝雷帽", title_en: "Printed Dress + Beret",
    image: aiImage("stylish woman wearing printed midi dress and beret walking on city street, editorial fashion photography"),
    tag_cn: "浪漫都市", tag_en: "Urban Romance"
  },
  {
    id: "sc006",
    title_cn: "复古珍珠项链叠搭", title_en: "Layered Vintage Pearl Necklaces",
    image: aiImage("fashionable woman wearing layered vintage pearl necklaces and little black dress, city fashion photography"),
    tag_cn: "复古摩登", tag_en: "Retro Modern"
  }
];

/** 专题：2026各大演唱会出圈造型灵感盘点 —— 舞台/机场时尚造型卡片 */
export const fallbackConcertLookTopics = [
  {
    id: "cl001",
    title_cn: "亮片战袍 + 铆钉靴", title_en: "Sequin Stage Outfit + Studded Boots",
    image: aiImage("pop star performing on concert stage wearing sequin outfit and studded boots, dramatic stage lighting photography"),
    tag_cn: "舞台造型", tag_en: "Stage Look"
  },
  {
    id: "cl002",
    title_cn: "机场私服 oversized 卫衣", title_en: "Airport Fit Oversized Hoodie",
    image: aiImage("celebrity airport fashion wearing oversized hoodie and cargo pants, paparazzi street style photography"),
    tag_cn: "机场私服", tag_en: "Airport Style"
  },
  {
    id: "cl003",
    title_cn: "朋克铆钉皮衣", title_en: "Punk Studded Leather Jacket",
    image: aiImage("rock singer on stage wearing punk studded leather jacket, concert lighting photography"),
    tag_cn: "摇滚朋克", tag_en: "Rock Punk"
  },
  {
    id: "cl004",
    title_cn: "荧光渐变演出服", title_en: "Neon Gradient Performance Outfit",
    image: aiImage("performer on concert stage wearing neon gradient outfit under colorful stage lights, dynamic photography"),
    tag_cn: "荧光美学", tag_en: "Neon Aesthetic"
  },
  {
    id: "cl005",
    title_cn: "解构西装战袍", title_en: "Deconstructed Suit Stage Wear",
    image: aiImage("singer performing wearing deconstructed asymmetric suit on concert stage, dramatic spotlight photography"),
    tag_cn: "解构美学", tag_en: "Deconstructed"
  },
  {
    id: "cl006",
    title_cn: "银色金属未来感造型", title_en: "Silver Metallic Futuristic Look",
    image: aiImage("performer wearing silver metallic futuristic outfit on concert stage, laser light show photography"),
    tag_cn: "未来科幻", tag_en: "Futuristic"
  }
];

/** 专题：银发时尚（面向中老年人）—— 真实银发造型案例卡片，图片均为真人照片（≤200KB） */
export const fallbackSilverHairTopics = [
  {
    id: "sh001",
    title_cn: "飘逸阔袖连衣裙", title_en: "Flowy Wide-Sleeve Dress",
    image: "/images/silverhair/sh001.jpg",
    tag_cn: "优雅日常", tag_en: "Elegant Daily"
  },
  {
    id: "sh002",
    title_cn: "廓形大衣 × 极简黑白", title_en: "Oversized Coat × B&W Minimal",
    image: "/images/silverhair/sh002.jpg",
    tag_cn: "高级质感", tag_en: "Refined Look"
  },
  {
    id: "sh003",
    title_cn: "新中式汉服大片", title_en: "New Chinese Hanfu",
    image: "/images/silverhair/sh003.jpg",
    tag_cn: "国风优雅", tag_en: "New Chinese"
  },
  {
    id: "sh004",
    title_cn: "康爷爷风休闲叠搭", title_en: "Casual Layered Look",
    image: "/images/silverhair/sh004.jpg",
    tag_cn: "街头潮搭", tag_en: "Street Cool"
  },
  {
    id: "sh005",
    title_cn: "棕色大衣日系通勤", title_en: "Brown Coat Commute",
    image: "/images/silverhair/sh005.jpg",
    tag_cn: "日系知性", tag_en: "Smart Chic"
  },
  {
    id: "sh006",
    title_cn: "淡紫国风汉服写真", title_en: "Lilac Hanfu Portrait",
    image: "/images/silverhair/sh006.jpg",
    tag_cn: "国风大片", tag_en: "Hanfu Portrait"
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
  },
  {
    id: "pf001",
    brand_cn: "歌力思", brand_en: "Ellassay",
    title_cn: "真丝立领衬衫", title_en: "Silk Stand Collar Blouse",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400",
    price_cny: 899, price_usd: 128,
    member_price_cny: 719, member_price_usd: 102,
    category_cn: "上装", category_en: "Tops",
    gender: "女装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["优雅", "高级"], style_tags_en: ["Elegant", "High-end"],
    color_tags: ["银色", "黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pf001", global: "https://www.amazon.com/dp/pf001" }
  },
  {
    id: "pf002",
    brand_cn: "潮宏基", brand_en: "CHJ",
    title_cn: "巴洛克珍珠项链", title_en: "Baroque Pearl Necklace",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400",
    price_cny: 399, price_usd: 57,
    member_price_cny: 319, member_price_usd: 46,
    category_cn: "配饰", category_en: "Accessories",
    gender: "女装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["优雅", "成熟"], style_tags_en: ["Elegant", "Mature"],
    color_tags: ["银色", "白色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pf002", global: "https://www.amazon.com/dp/pf002" }
  },
  {
    id: "pf003",
    brand_cn: "盖娅传说", brand_en: "Heaven Gaia",
    title_cn: "新中式立领刺绣上衣", title_en: "New Chinese Embroidered Stand Collar Top",
    image: "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=400",
    price_cny: 699, price_usd: 99,
    member_price_cny: 559, member_price_usd: 79,
    category_cn: "上装", category_en: "Tops",
    gender: "女装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["古典", "优雅"], style_tags_en: ["Classical", "Elegant"],
    color_tags: ["白色", "浅蓝"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pf003", global: "https://www.amazon.com/dp/pf003" }
  },
  {
    id: "pf004",
    brand_cn: "内联升", brand_en: "Neiliansheng",
    title_cn: "绣花布鞋", title_en: "Embroidered Cloth Shoes",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400",
    price_cny: 359, price_usd: 51,
    member_price_cny: 287, member_price_usd: 41,
    category_cn: "鞋包", category_en: "Shoes & Bags",
    gender: "女装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["古典", "温婉"], style_tags_en: ["Classical", "Graceful"],
    color_tags: ["白色", "蓝色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pf004", global: "https://www.amazon.com/dp/pf004" }
  },
  {
    id: "pf005",
    brand_cn: "生活在左", brand_en: "Zuo",
    title_cn: "大胆印花丝绒衬衫", title_en: "Bold Print Velvet Blouse",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    price_cny: 559, price_usd: 79,
    member_price_cny: 447, member_price_usd: 63,
    category_cn: "上装", category_en: "Tops",
    gender: "女装",
    age_groups: ["46+"],
    style_tags_cn: ["精致", "大胆"], style_tags_en: ["Refined", "Bold"],
    color_tags: ["红色", "豹纹"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pf005", global: "https://www.amazon.com/dp/pf005" }
  },
  {
    id: "pf006",
    brand_cn: "之禾", brand_en: "ICICLE",
    title_cn: "高腰阔腿花色长裤", title_en: "High Waist Wide Leg Print Trousers",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
    price_cny: 699, price_usd: 99,
    member_price_cny: 559, member_price_usd: 79,
    category_cn: "下装", category_en: "Bottoms",
    gender: "女装",
    age_groups: ["46+"],
    style_tags_cn: ["活力", "精致"], style_tags_en: ["Energetic", "Refined"],
    color_tags: ["绿色", "黄色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pf006", global: "https://www.amazon.com/dp/pf006" }
  },
  {
    id: "pm011",
    brand_cn: "江南布衣", brand_en: "JNBY",
    title_cn: "中式立领棉麻衬衫", title_en: "Chinese-Style Stand Collar Linen Shirt",
    image: "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=400",
    price_cny: 459, price_usd: 65,
    member_price_cny: 367, member_price_usd: 52,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["中式", "舒适"], style_tags_en: ["Chinese Style", "Comfortable"],
    color_tags: ["藏青", "灰色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pm011", global: "https://www.amazon.com/dp/pm011" }
  },
  {
    id: "pm012",
    brand_cn: "内联升", brand_en: "Neiliansheng",
    title_cn: "千层底布鞋", title_en: "Traditional Layered-Sole Cloth Shoes",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400",
    price_cny: 319, price_usd: 45,
    member_price_cny: 255, member_price_usd: 36,
    category_cn: "鞋包", category_en: "Shoes & Bags",
    gender: "男装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["中式", "舒适"], style_tags_en: ["Chinese Style", "Comfortable"],
    color_tags: ["黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pm012", global: "https://www.amazon.com/dp/pm012" }
  },
  {
    id: "pm013",
    brand_cn: "海澜之家", brand_en: "HLA",
    title_cn: "深蓝色宽松叠穿衬衫", title_en: "Navy Relaxed Layered Overshirt",
    image: "/images/products/pm013-shirt.jpg",
    price_cny: 399, price_usd: 57,
    member_price_cny: 319, member_price_usd: 45,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["通勤", "叠穿", "clean fit"], style_tags_en: ["Commute", "Layered", "Clean Fit"],
    color_tags: ["深蓝", "白色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pm013", global: "https://www.amazon.com/dp/pm013" }
  },
  {
    id: "pm014",
    brand_cn: "太平鸟男装", brand_en: "PEACEBIRD MEN",
    title_cn: "藏青修身西裤", title_en: "Navy Slim Fit Trousers",
    image: "/images/products/pm014-trousers.jpg",
    price_cny: 359, price_usd: 51,
    member_price_cny: 287, member_price_usd: 41,
    category_cn: "下装", category_en: "Bottoms",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["通勤", "质感", "clean fit"], style_tags_en: ["Commute", "Refined", "Clean Fit"],
    color_tags: ["藏青"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pm014", global: "https://www.amazon.com/dp/pm014" }
  },
  {
    id: "pm015",
    brand_cn: "才子", brand_en: "TRIES",
    title_cn: "棕色系带牛津皮鞋", title_en: "Brown Lace-Up Oxford Shoes",
    image: "/images/products/pm015-shoes.jpg",
    price_cny: 459, price_usd: 65,
    member_price_cny: 367, member_price_usd: 52,
    category_cn: "鞋包", category_en: "Shoes & Bags",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["通勤", "质感", "clean fit"], style_tags_en: ["Commute", "Refined", "Clean Fit"],
    color_tags: ["棕色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pm015", global: "https://www.amazon.com/dp/pm015" }
  },
  {
    id: "pm016",
    brand_cn: "才子", brand_en: "TRIES",
    title_cn: "棕色牛皮腰带", title_en: "Brown Leather Belt",
    image: "/images/products/pm016-belt.jpg",
    price_cny: 199, price_usd: 28,
    member_price_cny: 159, member_price_usd: 22,
    category_cn: "配饰", category_en: "Accessories",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["通勤", "质感", "clean fit"], style_tags_en: ["Commute", "Refined", "Clean Fit"],
    color_tags: ["棕色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=pm016", global: "https://www.amazon.com/dp/pm016" }
  },
  {
    id: "p024",
    brand_cn: "太平鸟", brand_en: "PEACEBIRD",
    title_cn: "修身商务西装外套", title_en: "Slim Fit Business Blazer",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
    price_cny: 899, price_usd: 128,
    member_price_cny: 719, member_price_usd: 102,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["26-35", "36-45", "46+"],
    style_tags_cn: ["西装", "商务", "精致"], style_tags_en: ["Suit", "Business", "Refined"],
    color_tags: ["黑色", "藏青"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p024", global: "https://www.amazon.com/dp/p024" }
  },
  {
    id: "p025",
    brand_cn: "报喜鸟", brand_en: "Firs",
    title_cn: "真丝提花领带", title_en: "Silk Jacquard Tie",
    image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=400",
    price_cny: 299, price_usd: 42,
    member_price_cny: 239, member_price_usd: 34,
    category_cn: "配饰", category_en: "Accessories",
    gender: "男装",
    age_groups: ["26-35", "36-45", "46+"],
    style_tags_cn: ["精致", "商务"], style_tags_en: ["Refined", "Business"],
    color_tags: ["酒红", "藏青"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p025", global: "https://www.amazon.com/dp/p025" }
  },
  {
    id: "p026",
    brand_cn: "瑞蚨祥", brand_en: "Ruifuxiang",
    title_cn: "中式立领唐装外套", title_en: "Chinese Tang Suit Jacket",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400",
    price_cny: 699, price_usd: 99,
    member_price_cny: 559, member_price_usd: 79,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["46+"],
    style_tags_cn: ["中式", "大气", "稳重"], style_tags_en: ["Chinese Style", "Dignified", "Stable"],
    color_tags: ["深红", "藏青"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p026", global: "https://www.amazon.com/dp/p026" }
  },
  {
    id: "p027",
    brand_cn: "才子", brand_en: "TRIES",
    title_cn: "牛津商务皮鞋", title_en: "Oxford Business Shoes",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400",
    price_cny: 599, price_usd: 85,
    member_price_cny: 479, member_price_usd: 68,
    category_cn: "鞋包", category_en: "Shoes & Bags",
    gender: "男装",
    age_groups: ["26-35", "36-45", "46+"],
    style_tags_cn: ["正装", "绅士", "英伦"], style_tags_en: ["Formal", "Gentleman", "British"],
    color_tags: ["黑色", "棕色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p027", global: "https://www.amazon.com/dp/p027" }
  },
  {
    id: "p028",
    brand_cn: "优衣库", brand_en: "UNIQLO",
    title_cn: "美丽诺羊毛高领打底衫", title_en: "Merino Wool Turtleneck",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400",
    price_cny: 299, price_usd: 42,
    member_price_cny: 239, member_price_usd: 34,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["26-35", "36-45"],
    style_tags_cn: ["极简", "黑色高领", "极客"], style_tags_en: ["Minimalist", "Black Turtleneck", "Geek"],
    color_tags: ["黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p028", global: "https://www.amazon.com/dp/p028" }
  },
  {
    id: "p029",
    brand_cn: "李维斯", brand_en: "Levi's",
    title_cn: "511修身牛仔裤", title_en: "511 Slim Fit Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    price_cny: 499, price_usd: 71,
    member_price_cny: 399, member_price_usd: 57,
    category_cn: "下装", category_en: "Bottoms",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["极简", "百搭"], style_tags_en: ["Minimalist", "Versatile"],
    color_tags: ["深蓝", "黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p029", global: "https://www.amazon.com/dp/p029" }
  },
  {
    id: "p030",
    brand_cn: "GXG", brand_en: "GXG",
    title_cn: "复古提花针织开衫", title_en: "Retro Jacquard Knit Cardigan",
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=400",
    price_cny: 459, price_usd: 65,
    member_price_cny: 367, member_price_usd: 52,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["90年代", "休闲", "针织衫"], style_tags_en: ["90s", "Casual", "Knitwear"],
    color_tags: ["棕色", "米色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p030", global: "https://www.amazon.com/dp/p030" }
  },
  {
    id: "p031",
    brand_cn: "太平鸟男装", brand_en: "PEACEBIRD MEN",
    title_cn: "卡其休闲直筒裤", title_en: "Khaki Casual Straight Pants",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
    price_cny: 359, price_usd: 51,
    member_price_cny: 287, member_price_usd: 41,
    category_cn: "下装", category_en: "Bottoms",
    gender: "男装",
    age_groups: ["18-25", "26-35", "36-45"],
    style_tags_cn: ["休闲", "百搭"], style_tags_en: ["Casual", "Versatile"],
    color_tags: ["卡其色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p031", global: "https://www.amazon.com/dp/p031" }
  },
  {
    id: "p032",
    brand_cn: "雅戈尔", brand_en: "Youngor",
    title_cn: "英伦风长款大衣", title_en: "British Style Long Coat",
    image: "https://images.unsplash.com/photo-1544966503-7ad532c5f9c9?w=400",
    price_cny: 1299, price_usd: 184,
    member_price_cny: 1039, member_price_usd: 147,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["26-35", "36-45"],
    style_tags_cn: ["英伦", "大衣", "绅士"], style_tags_en: ["British", "Coat", "Gentleman"],
    color_tags: ["驼色", "黑色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p032", global: "https://www.amazon.com/dp/p032" }
  },
  {
    id: "p033",
    brand_cn: "卡宾", brand_en: "CABBEEN",
    title_cn: "深色系修身西装夹克", title_en: "Dark Tone Slim Business Jacket",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=400",
    price_cny: 799, price_usd: 113,
    member_price_cny: 639, member_price_usd: 90,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["商务", "深色系", "大佬"], style_tags_en: ["Business", "Dark Tones", "Boss"],
    color_tags: ["黑色", "深灰"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p033", global: "https://www.amazon.com/dp/p033" }
  },
  {
    id: "p034",
    brand_cn: "安踏", brand_en: "ANTA",
    title_cn: "运动训练夹克", title_en: "Sports Training Jacket",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400",
    price_cny: 399, price_usd: 57,
    member_price_cny: 319, member_price_usd: 46,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["26-35", "36-45", "46+"],
    style_tags_cn: ["运动", "休闲", "亲和"], style_tags_en: ["Sporty", "Casual", "Friendly"],
    color_tags: ["红色", "藏青"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p034", global: "https://www.amazon.com/dp/p034" }
  },
  {
    id: "p035",
    brand_cn: "李宁", brand_en: "LI-NING",
    title_cn: "运动休闲长裤", title_en: "Sports Casual Pants",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400",
    price_cny: 329, price_usd: 47,
    member_price_cny: 263, member_price_usd: 37,
    category_cn: "下装", category_en: "Bottoms",
    gender: "男装",
    age_groups: ["26-35", "36-45", "46+"],
    style_tags_cn: ["运动", "舒适"], style_tags_en: ["Sporty", "Comfortable"],
    color_tags: ["黑色", "灰色"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p035", global: "https://www.amazon.com/dp/p035" }
  },
  {
    id: "p036",
    brand_cn: "雅戈尔", brand_en: "Youngor",
    title_cn: "男士羊毛长款大衣", title_en: "Men's Long Wool Overcoat",
    image: "https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=400",
    price_cny: 1599, price_usd: 227,
    member_price_cny: 1279, member_price_usd: 181,
    category_cn: "上装", category_en: "Tops",
    gender: "男装",
    age_groups: ["36-45", "46+"],
    style_tags_cn: ["稳重", "大气", "商务"], style_tags_en: ["Stable", "Dignified", "Business"],
    color_tags: ["黑色", "深灰"],
    is_domestic: true,
    links: { cn: "https://item.taobao.com/item.htm?id=p036", global: "https://www.amazon.com/dp/p036" }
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
