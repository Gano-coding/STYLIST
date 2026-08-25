import { useApp } from "../context/AppContext";
import PaperweightIcon from "./PaperweightIcon";
import { getPrice, getMemberPrice, getBuyLink, sumPricePlan } from "../utils/productFilter";

/**
 * 以最相似角色为原型的全套穿搭指南：
 * 原型卡 + 穿搭公式 + 上装/下装/鞋包/配饰四槽位（点击跳商城）+ 全套原价/会员订阅价方案。
 */
export default function OutfitGuide({ character, outfitSet, formula }) {
  const { t, lang, region } = useApp();
  if (!character || !outfitSet || outfitSet.length === 0) return null;

  const name = lang === "zh" ? character.name_cn : character.name_en;
  const show = lang === "zh" ? character.show_cn : character.show_en;
  const plan = sumPricePlan(outfitSet.map((s) => s.product), region);

  return (
    <section className="relative paper-sheet dash-frame p-5 md:p-6">
      <span className="hand-note absolute -top-4 left-3 text-xl rotate-[-5deg] z-10">
        * {t("outfit_proto_note")} · {name}
      </span>
      <PaperweightIcon variant={2} className="absolute -top-5 right-8 w-16 rotate-[4deg] z-10" />

      <h3 className="font-display font-semibold text-lg text-text-primary">{t("outfit_guide_title")}</h3>

      <div className="flex items-start gap-4 mt-4">
        <img
          src={character.image}
          alt={name}
          className="w-20 h-28 md:w-24 md:h-32 object-cover rounded-lg border border-border-soft flex-shrink-0"
        />
        <div className="min-w-0">
          <p className="font-medium text-sm">
            {name}
            <span className="ml-2 text-xs text-text-secondary font-normal">{show}</span>
          </p>
          {formula && <p className="text-sm text-text-primary mt-1.5 leading-relaxed">{formula}</p>}
          <p className="text-xs text-text-secondary mt-1.5">
            {lang === "zh" ? character.description_cn : character.description_en}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
        {outfitSet.map((slot) => {
          const p = slot.product;
          const title = lang === "zh" ? p.title_cn : p.title_en;
          const brand = lang === "zh" ? p.brand_cn : p.brand_en;
          const price = getPrice(p, region);
          const member = getMemberPrice(p, region);
          return (
            <a
              key={slot.key}
              href={getBuyLink(p, region)}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-card-white border border-border-soft overflow-hidden card-interactive flex flex-col"
            >
              <div className="relative aspect-square">
                <img src={p.image} alt={title} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 bg-almanac-paper/95 text-almanac-red text-xs px-2 py-0.5 rounded-full border border-almanac-red/50">
                  {lang === "zh" ? slot.slot_cn : slot.slot_en}
                </span>
              </div>
              <div className="p-2.5 flex flex-col gap-0.5 flex-1">
                <span className="text-xs text-text-secondary">{brand}</span>
                <span className="text-xs font-medium line-clamp-2">{title}</span>
                <div className="mt-auto pt-1.5 flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-xs text-text-secondary line-through">
                    {price.symbol}
                    {price.amount}
                  </span>
                  <span className="text-sm text-brand font-semibold">
                    {member.symbol}
                    {member.amount}
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg bg-almanac-paper/70 border border-almanac-red/30 px-4 py-3">
        <span className="text-xs font-medium text-almanac-red">{t("full_set_plan")}</span>
        <span className="text-sm text-text-secondary">
          {t("original_price_label")}{" "}
          <s>
            {plan.symbol}
            {plan.original}
          </s>
        </span>
        <span className="text-base text-brand font-bold">
          {t("member_price_label")} {plan.symbol}
          {plan.member}
        </span>
        {plan.saved > 0 && (
          <span className="text-xs text-accent font-medium">
            {t("save_label")} {plan.symbol}
            {plan.saved}
          </span>
        )}
      </div>
    </section>
  );
}
