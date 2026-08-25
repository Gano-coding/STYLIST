import { useApp } from "../context/AppContext";
import { getPrice, getMemberPrice, getBuyLink, sumPricePlan } from "../utils/productFilter";

/** 全套采购价格方案条：原价（划线）/ 会员订阅价 / 立省 */
export function PricePlanBar({ products }) {
  const { t, region } = useApp();
  const plan = sumPricePlan(products, region);
  if (!products || products.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-md bg-almanac-paper/70 border border-almanac-red/30 px-2.5 py-1.5">
      <span className="text-[11px] font-medium text-almanac-red">{t("full_set_plan")}</span>
      <s className="text-xs text-text-secondary">
        {plan.symbol}
        {plan.original}
      </s>
      <span className="text-sm text-brand font-bold">
        {plan.symbol}
        {plan.member}
      </span>
      {plan.saved > 0 && (
        <span className="text-[11px] text-accent font-medium">
          {t("save_label")} {plan.symbol}
          {plan.saved}
        </span>
      )}
    </div>
  );
}

/**
 * 一套 look：左边全身图，右边从图上抠出的单品（上/下/鞋），
 * 单品可点击跳转商城链接（地区感知），下方附全套原价/会员订阅价方案。
 */
export default function LookItems({ look, productsCatalog }) {
  const { lang, region } = useApp();
  if (!look) return null;

  const catalog = productsCatalog || [];
  const findProduct = (id) => catalog.find((p) => p.id === id);
  const items = (look.items || [])
    .map((item) => ({ ...item, product: findProduct(item.product_id) }))
    .filter((item) => item.product);
  const description = lang === "zh" ? look.description_cn : look.description_en;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <img
          src={look.image}
          alt={description || ""}
          className="w-1/2 h-40 object-cover rounded-lg border border-border-soft"
        />
        <div className="w-1/2 flex flex-col gap-1.5">
          {items.map((item) => {
            const p = item.product;
            const title = lang === "zh" ? p.title_cn : p.title_en;
            const price = getPrice(p, region);
            const member = getMemberPrice(p, region);
            const hasDiscount = member.amount < price.amount;
            return (
              <a
                key={item.part}
                href={getBuyLink(p, region)}
                target="_blank"
                rel="noopener noreferrer"
                title={title}
                className="flex items-center gap-1.5 rounded-lg border border-border-soft bg-card-white p-1 transition-colors hover:border-brand"
              >
                <img
                  src={item.image}
                  alt={title}
                  className="w-10 h-10 rounded-md object-cover border border-border-soft flex-shrink-0"
                />
                <span className="min-w-0 leading-tight">
                  <span className="block text-[10px] text-text-primary line-clamp-1">{title}</span>
                  <span className="block text-[10px] mt-0.5">
                    {hasDiscount && (
                      <s className="text-text-secondary mr-1">
                        {price.symbol}
                        {price.amount}
                      </s>
                    )}
                    <b className="text-brand">
                      {member.symbol}
                      {member.amount}
                    </b>
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
      {description && <p className="text-xs text-text-secondary">{description}</p>}
      {items.length > 0 && <PricePlanBar products={items.map((i) => i.product)} />}
    </div>
  );
}
