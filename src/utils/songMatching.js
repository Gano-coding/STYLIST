/** 歌曲 / 曲风 → 穿搭风格匹配：根据输入的歌名、歌手或曲风关键词，映射到站内现有风格标签 */

const RULES = [
  {
    style: "新中式",
    mood_cn: "东方韵味、古典意境",
    mood_en: "Eastern & poetic",
    keys: ["中国风", "古风", "民乐", "国风", "戏腔", "京剧", "昆曲", "琵琶", "古筝", "二胡", "笛子", "箫", "enka", "评弹"]
  },
  {
    style: "知识分子风",
    mood_cn: "文艺知性、安静内敛",
    mood_en: "Literary & intellectual",
    keys: ["民谣", "folk", "文艺", "诗人", "mv小众", "毛不易", "赵雷", "朴树", "宋冬野", "陈鸿宇", "房东的猫", "麻园诗人", "木马"]
  },
  {
    style: "辣妹",
    mood_cn: "躁动街头、先锋张扬",
    mood_en: "Bold & edgy",
    keys: ["摇滚", "rock", "朋克", "punk", "金属", "metal", "核", "乐队", "新裤子", "万能青年旅店", "草东", "回春丹", "痛仰", "涅槃", "nirvana"]
  },
  {
    style: "法式",
    mood_cn: "慵懒浪漫、优雅松弛",
    mood_en: "Effortless French romance",
    keys: ["爵士", "jazz", "蓝调", "blues", "香颂", "chanson", "bossa", "巴萨诺瓦", "抒情", "情歌", "浪漫", "王菲", "陈淑桦", "norah", "诺拉琼斯"]
  },
  {
    style: "复古运动",
    mood_cn: "活力复古、动感节奏",
    mood_en: "Retro & sporty",
    keys: ["disco", "迪斯科", "funk", "放克", "city pop", "蒸汽波", "vaporwave", "复古", "怀旧", "老歌", "五月天", "周杰伦", "许嵩"]
  },
  {
    style: "芭蕾甜妹",
    mood_cn: "清新元气、甜美治愈",
    mood_en: "Sweet & playful",
    keys: ["甜", "可爱", "元气", "治愈", "idol", "偶像", "少女", "k-pop", "韩流", "夏", "晴天", "sunny", "苏打绿", "大张伟"]
  },
  {
    style: "格雷系",
    mood_cn: "冷静克制、极简氛围",
    mood_en: "Minimal & muted",
    keys: ["极简", "氛围", "后摇", "post-rock", "ambient", "冥想", "白噪音", "minimal", "坂本龙一", "sigur", "radiohead", "coldplay"]
  },
  {
    style: "松弛感",
    mood_cn: "随性自在、舒适松弛",
    mood_en: "Relaxed & effortless",
    keys: ["轻松", "治愈", "轻音乐", "lofi", "lo-fi", "loft", "咖啡", "bossa", "苏运莹", "焦迈奇", "lany", "mac demarco"]
  }
];

/**
 * 根据输入的歌曲文本匹配穿搭风格，返回 { style, mood_cn, mood_en }；无法识别时兜底“松弛感”
 */
export function matchSongStyle(text) {
  if (!text) return null;
  const normalized = String(text).trim().toLowerCase();
  if (!normalized) return null;

  const hit = RULES.find((rule) =>
    rule.keys.some((key) => normalized.includes(key.toLowerCase()))
  );

  if (hit) {
    return { style: hit.style, mood_cn: hit.mood_cn, mood_en: hit.mood_en };
  }
  return { style: "松弛感", mood_cn: "随性自然、自在舒适", mood_en: "Relaxed & natural" };
}