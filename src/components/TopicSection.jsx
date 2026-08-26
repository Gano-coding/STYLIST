import { useApp } from "../context/AppContext";
import ScrollMarquee from "./ScrollMarquee";

/** 专题单张卡片：用于滚动播放条（图 + 城市/标签 + 标题） */
function TopicFeatureCard({ topic }) {
  const { lang } = useApp();
  const title = lang === "zh" ? topic.title_cn : topic.title_en;
  const tag = lang === "zh" ? topic.tag_cn : topic.tag_en;
  const city = lang === "zh" ? topic.city_cn : topic.city_en;

  return (
    <div className="w-44 rounded-xl border border-border-soft bg-card-white overflow-hidden flex flex-col">
      <div className="relative">
        <img src={topic.image} alt={title} className="w-full aspect-[3/4] object-cover object-top" loading="lazy" />
        {tag && (
          <span className="absolute top-2 left-2 bg-accent text-white text-[10px] tracking-wide px-2 py-0.5 rounded-full">
            {tag}
          </span>
        )}
      </div>
      <div className="p-2">
        {city && <p className="text-[11px] text-brand font-medium">{city}</p>}
        <p className="text-xs font-medium line-clamp-2 mt-0.5">{title}</p>
      </div>
    </div>
  );
}

/**
 * 专题页内容：采用与「男生质感通勤 clean fit」一致的 riso 卡片视觉——
 * 米色纸卡容器 + 居中深蓝标题 + 副标题 + 主图 + 标签 + 滚动播放条。
 */
export function TopicGrid({ titleKey, subtitleKey, items, speed = 26 }) {
  const { t, lang } = useApp();
  if (!Array.isArray(items) || items.length === 0) return null;

  const hero = items[0];
  const rest = items.slice(1);
  const heroTitle = lang === "zh" ? hero.title_cn : hero.title_en;
  const heroTag = lang === "zh" ? hero.tag_cn : hero.tag_en;
  const tags = Array.from(
    new Set(items.map((it) => (lang === "zh" ? it.tag_cn : it.tag_en)).filter(Boolean))
  );

  return (
    <div className="riso-card relative rounded-2xl px-5 py-8 md:px-10 md:py-10 max-w-3xl mx-auto">
      <h2 className="font-display font-semibold text-xl md:text-2xl text-riso-navy text-center">
        {t(titleKey)}
      </h2>
      {subtitleKey && <p className="text-center text-text-secondary text-sm mt-1">{t(subtitleKey)}</p>}

      <div className="mt-6 flex justify-center">
        <div className="relative w-full max-w-sm overflow-hidden rounded-xl">
          <img src={hero.image} alt={heroTitle} className="w-full aspect-[3/4] object-cover object-top" loading="lazy" />
          {heroTag && (
            <span className="absolute top-3 left-3 bg-accent text-white text-xs tracking-wide px-3 py-1 rounded-full">
              {heroTag}
            </span>
          )}
        </div>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2 py-0.5 rounded-full bg-almanac-paper/70 border border-border-soft text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4">
        <ScrollMarquee
          items={rest.length > 0 ? rest : items}
          speed={speed}
          renderItem={(topic) => <TopicFeatureCard topic={topic} />}
        />
      </div>
    </div>
  );
}