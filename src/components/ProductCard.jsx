import { useApp } from "../context/AppContext";
import { getPrice, getBuyLink } from "../utils/productFilter";

export default function ProductCard({ product }) {
  const { lang, region, t } = useApp();
  const title = lang === "zh" ? product.title_cn : product.title_en;
  const brand = lang === "zh" ? product.brand_cn : product.brand_en;
  const price = getPrice(product, region);
  const buyLink = getBuyLink(product, region);

  return (
    <div className="rounded-xl card-shadow card-interactive bg-card-white overflow-hidden flex flex-col">
      <div className="relative aspect-square">
        <img src={product.image} alt={title} className="w-full h-full object-cover" />
        {product.is_domestic && (
          <span className="absolute top-2 left-2 bg-accent text-white text-xs px-2 py-0.5 rounded-full">
            {t("domestic_badge")}
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <span className="text-xs text-text-secondary">{brand}</span>
        <span className="text-sm font-medium line-clamp-2">{title}</span>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-brand font-semibold">
            {price.symbol}
            {price.amount}
          </span>
          <a
            href={buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-brand hover:bg-brand-hover text-white rounded-full px-3 py-1 transition-colors btn-press"
          >
            {t("buy_btn")}
          </a>
        </div>
      </div>
    </div>
  );
}
