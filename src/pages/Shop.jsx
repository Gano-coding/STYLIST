import { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import { filterProducts } from "../utils/productFilter";
import { fallbackProducts } from "../data/fallback";
import { withBase } from "../utils/asset";

const CATEGORIES = [
  { value: "all", labelKey: "all_category" },
  { value: "上装", labelKey: "tops" },
  { value: "下装", labelKey: "bottoms" },
  { value: "鞋包", labelKey: "shoes_bags" },
  { value: "配饰", labelKey: "accessories" }
];

export default function Shop() {
  const { t, showToast } = useApp();
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [category, setCategory] = useState("all");
  const [styleTag, setStyleTag] = useState("");

  useEffect(() => {
    fetch(withBase("/data/products.json"))
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setProducts(data);
        setLoaded(true);
      })
      .catch(() => {
        setProducts(fallbackProducts);
        setLoaded(true);
        showToast(t("load_error"));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const styleTags = useMemo(() => {
    const set = new Set();
    products.forEach((product) => {
      (product.style_tags_cn || []).forEach((tag) => set.add(tag));
    });
    return Array.from(set);
  }, [products]);

  const filtered = filterProducts(products, {
    category,
    styleTag: styleTag || undefined
  });

  if (!loaded) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">{t("loading")}</div>;
  }

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setCategory(item.value)}
            className={`text-sm rounded-full px-4 py-1.5 border transition-colors ${
              category === item.value
                ? "bg-brand text-white border-brand"
                : "border-border-soft text-text-secondary hover:border-brand"
            }`}
          >
            {t(item.labelKey)}
          </button>
        ))}
      </div>

      {styleTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-text-secondary self-center">{t("filter_style")}:</span>
          <button
            type="button"
            onClick={() => setStyleTag("")}
            className={`text-xs rounded-full px-3 py-1 border transition-colors ${
              styleTag === ""
                ? "bg-accent text-white border-accent"
                : "border-border-soft text-text-secondary hover:border-accent"
            }`}
          >
            {t("all_category")}
          </button>
          {styleTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setStyleTag(tag)}
              className={`text-xs rounded-full px-3 py-1 border transition-colors ${
                styleTag === tag
                  ? "bg-accent text-white border-accent"
                  : "border-border-soft text-text-secondary hover:border-accent"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <p className="text-center text-xs text-text-secondary mt-4">{t("affiliate_disclosure")}</p>
    </div>
  );
}
