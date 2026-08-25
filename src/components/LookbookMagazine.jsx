import { useApp } from "../context/AppContext";
import { getPrice, getMemberPrice } from "../utils/productFilter";
import ColorPatternIcon from "./ColorPatternIcon";
import Tag from "./Tag";

/**
 * Riso 画报视图：渲染 lookbookGenerator 生成的标准化画报对象。
 * 双语 + 地区价格跟随 AppContext。
 */
export default function LookbookMagazine({ lookbook }) {
  const { t, lang, region } = useApp();
  if (!lookbook) return null;

  const pick = (cn, en) => (lang === "zh" ? cn : en) || en || cn || "";
  const title = pick(lookbook.title_cn, lookbook.title_en);
  const subtitle = pick(lookbook.subtitle_cn, lookbook.subtitle_en);
  const palette = Array.isArray(lookbook.palette) ? lookbook.palette : [];
  const avoidPalette = Array.isArray(lookbook.avoidPalette) ? lookbook.avoidPalette : [];
  const sections = Array.isArray(lookbook.sections) ? lookbook.sections : [];
  const products = Array.isArray(lookbook.products) ? lookbook.products : [];
  const tags = Array.isArray(lookbook.tags) ? lookbook.tags : [];
  const usePattern = typeof lookbook.patternSeed === "number";

  const issueNo = String(lookbook.id || "").slice(-4).toUpperCase();
  const createdDate = new Date(lookbook.createdAt || Date.now());
  const dateStr =
    lang === "zh"
      ? `${createdDate.getFullYear()}.${createdDate.getMonth() + 1}.${createdDate.getDate()}`
      : createdDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <article className="riso-paper relative border-2 border-riso-navy shadow-[6px_6px_0_var(--color-riso-pink),12px_12px_0_var(--color-riso-blue)] overflow-hidden">
      {/* 套准十字标记 */}
      <span className="riso-regmark absolute top-3 left-3" aria-hidden="true" />
      <span className="riso-regmark absolute top-3 right-3" aria-hidden="true" />

      <div className="p-5 md:p-8 flex flex-col gap-6">
        {/* 刊头 */}
        <header className="text-center pt-4">
          <p className="text-[11px] tracking-[0.35em] text-brand font-medium uppercase">
            {t(`zine_source_${lookbook.source}`)} · Stylist
          </p>
          <h2 className="font-display riso-heading text-3xl md:text-4xl text-text-primary mt-2 leading-tight">
            {title}
          </h2>
          <p className="text-sm text-text-secondary mt-2">{subtitle}</p>
        </header>

        {/* 色版 */}
        {(palette.length > 0 || avoidPalette.length > 0) && (
          <div className="flex flex-wrap items-start justify-center gap-6 border-y border-dashed border-riso-navy/40 py-4">
            {palette.length > 0 && (
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-brand">{t("lucky_colors")}</span>
                <div className="flex gap-3">
                  {palette.map((color, i) => (
                    <span key={color.name} className="flex flex-col items-center gap-1">
                      {usePattern ? (
                        <ColorPatternIcon color={color.hex} index={lookbook.patternSeed + i} size={36} />
                      ) : (
                        <span
                          className="w-7 h-7 rounded-full border-2 border-riso-navy/70"
                          style={{ backgroundColor: color.hex }}
                        />
                      )}
                      <span className="text-[10px] text-text-secondary">{color.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {avoidPalette.length > 0 && (
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-text-secondary">{t("avoid_colors")}</span>
                <div className="flex gap-3">
                  {avoidPalette.map((color, i) => (
                    <span key={color.name} className="flex flex-col items-center gap-1">
                      <span className="relative inline-block">
                        <span className="block opacity-50 grayscale-[0.4]">
                          {usePattern ? (
                            <ColorPatternIcon color={color.hex} index={lookbook.patternSeed + i + 3} size={36} />
                          ) : (
                            <span
                              className="block w-7 h-7 rounded-full border-2 border-riso-navy/40"
                              style={{ backgroundColor: color.hex }}
                            />
                          )}
                        </span>
                        <span className="absolute inset-0 flex items-center" aria-hidden="true">
                          <span className="w-full h-[2px] bg-almanac-red/80 rotate-45" />
                        </span>
                      </span>
                      <span className="text-[10px] text-text-secondary/70">{color.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 版面区块 */}
        {sections.map((section, sIdx) => {
          const images = (section.images || []).filter((img) => img.src);
          if (images.length === 0) return null;
          const note = pick(section.note_cn, section.note_en);
          return (
            <section key={sIdx}>
              <h3 className="font-display font-semibold text-lg text-text-primary mb-1">
                <span className="text-accent mr-2" aria-hidden="true">◆</span>
                {pick(section.heading_cn, section.heading_en)}
              </h3>
              {note && <p className="text-sm text-text-secondary mb-3 leading-relaxed">{note}</p>}
              <div
                className={`grid gap-3 mt-3 ${
                  images.length === 1 ? "grid-cols-1" : images.length === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-3"
                }`}
              >
                {images.map((img, iIdx) => (
                  <figure
                    key={iIdx}
                    className={`bg-card-white border-2 border-riso-navy p-1.5 shadow-[3px_3px_0_var(--color-riso-blue)] ${
                      iIdx % 2 === 1 ? "rotate-[0.6deg]" : "rotate-[-0.6deg]"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={pick(img.caption_cn, img.caption_en)}
                      className="w-full aspect-[4/5] object-cover"
                      loading="lazy"
                    />
                    {pick(img.caption_cn, img.caption_en) && (
                      <figcaption className="text-center text-xs text-text-secondary py-1.5">
                        {pick(img.caption_cn, img.caption_en)}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          );
        })}

        {/* 推荐单品 */}
        {products.length > 0 && (
          <section>
            <h3 className="font-display font-semibold text-lg text-text-primary mb-3">
              <span className="text-accent mr-2" aria-hidden="true">◆</span>
              {t("zine_products")}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {products.map((product) => {
                const price = getPrice(product, region);
                const member = getMemberPrice(product, region);
                const hasDiscount = member.amount < price.amount;
                return (
                  <div key={product.id} className="bg-card-white border border-riso-navy/60 rounded-lg overflow-hidden">
                    <img
                      src={product.image}
                      alt={pick(product.title_cn, product.title_en)}
                      className="w-full aspect-square object-cover"
                      loading="lazy"
                    />
                    <div className="p-2">
                      <p className="text-[10px] text-text-secondary">{pick(product.brand_cn, product.brand_en)}</p>
                      <p className="text-xs font-medium line-clamp-1">{pick(product.title_cn, product.title_en)}</p>
                      <p className="text-xs mt-0.5 flex items-baseline gap-1 flex-wrap">
                        {hasDiscount && (
                          <s className="text-text-secondary">
                            {price.symbol}
                            {price.amount}
                          </s>
                        )}
                        <span className="text-brand font-semibold">
                          {member.symbol}
                          {member.amount}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 标签 */}
        {tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        )}

        {/* 版权条 */}
        <footer className="riso-colophon pt-3 flex items-center justify-between">
          <span>STYLIST · DUDU PRESS</span>
          <span>
            {dateStr} · NO.{issueNo}
          </span>
        </footer>
        <p className="text-center -mt-4">
          <span className="font-youyuan text-sm text-brand">嘟嘟</span>
          <span className="text-xs text-text-secondary"> {lang === "zh" ? "为你定格今日风格" : "framed today's style for you"}</span>
        </p>
      </div>
    </article>
  );
}
