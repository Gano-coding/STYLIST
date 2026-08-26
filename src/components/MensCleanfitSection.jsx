import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { withBase, fixAssetPaths } from "../utils/asset";
import { getPrice, getMemberPrice, getBuyLink } from "../utils/productFilter";
import { fallbackBloggers, fallbackProducts } from "../data/fallback";
import LookItems from "./LookItems";
import ScrollMarquee from "./ScrollMarquee";
import pandaAvatar from "../assets/panda-avatar.webp";

const BLOGGER_ID = "b010";

/** 滚动播放条里的单品卡片：图 + 标题 + 会员价，点击跳转商城 */
function CleanfitProductCard({ product }) {
  const { lang, region } = useApp();
  const title = lang === "zh" ? product.title_cn : product.title_en;
  const price = getPrice(product, region);
  const member = getMemberPrice(product, region);
  const hasDiscount = member.amount < price.amount;

  return (
    <a
      href={getBuyLink(product, region)}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      className="w-32 rounded-lg border border-border-soft bg-card-white overflow-hidden flex flex-col transition-colors hover:border-brand"
    >
      <img src={product.image} alt={title} className="w-full h-32 object-cover" loading="lazy" />
      <div className="p-1.5">
        <p className="text-[11px] line-clamp-1">{title}</p>
        <p className="text-[11px] mt-0.5">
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
        </p>
      </div>
    </a>
  );
}

/** 首页专题卡片：以小红书博主@彭高为案例引用的"男生质感通勤 clean fit"（作为轮播的一整页） */
export default function MensCleanfitCard() {
  const { t, lang, showToast } = useApp();
  const [blogger, setBlogger] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let failed = false;

    Promise.all([
      fetch(withBase("/data/bloggers.json")).then((res) => (res.ok ? res.json() : Promise.reject())),
      fetch(withBase("/data/products.json")).then((res) => (res.ok ? res.json() : Promise.reject()))
    ])
      .then(([bloggers, prods]) => {
        fixAssetPaths(bloggers);
        fixAssetPaths(prods);
        setBlogger(bloggers.find((b) => b.id === BLOGGER_ID) || null);
        setProducts(prods);
      })
      .catch(() => {
        failed = true;
        setBlogger(fallbackBloggers.find((b) => b.id === BLOGGER_ID) || null);
        setProducts(fallbackProducts);
      });

    setTimeout(() => {
      if (failed) showToast(t("load_error"));
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!blogger) return null;

  const nickname = lang === "zh" ? blogger.nickname_cn : blogger.nickname_en;
  const intro = lang === "zh" ? blogger.intro_cn : blogger.intro_en;
  const styleTags = (lang === "zh" ? blogger.style_tags_cn : blogger.style_tags_en) || [];
  const mainNote = (blogger.notes || [])[0];
  const look = mainNote
    ? {
        image: mainNote.image,
        description_cn: mainNote.title_cn,
        description_en: mainNote.title_en,
        items: mainNote.items
      }
    : null;
  const profileUrl = mainNote?.url;
  const relatedIds = blogger.related_products || [];
  const cleanfitProducts = products.filter((p) => relatedIds.includes(p.id));

  return (
    <div className="riso-card relative rounded-2xl px-5 py-8 md:px-10 md:py-10 max-w-3xl mx-auto">
      <h2 className="font-display font-semibold text-xl md:text-2xl text-riso-navy text-center">
        {t("mens_cleanfit_title")}
      </h2>
      <p className="text-center text-text-secondary text-sm mt-1">{t("mens_cleanfit_subtitle")}</p>

      <div className="flex items-center gap-3 mt-6">
        <img
          src={blogger.avatar || pandaAvatar}
          alt={nickname}
          className="w-14 h-14 rounded-full object-cover border-2 border-card-white shadow-sm"
        />
        <div className="min-w-0">
          <p className="font-medium text-sm">{nickname}</p>
          <p className="text-xs text-text-secondary line-clamp-2">{intro}</p>
        </div>
      </div>

      {styleTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {styleTags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2 py-0.5 rounded-full bg-almanac-paper/70 border border-border-soft text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <p className="text-xs text-text-secondary mt-3">{t("mens_cleanfit_desc")}</p>

      {look && (
        <div className="mt-4">
          <LookItems look={look} productsCatalog={products} />
        </div>
      )}

      {cleanfitProducts.length > 0 && (
        <div className="mt-4">
          <ScrollMarquee
            items={cleanfitProducts}
            speed={26}
            renderItem={(product) => <CleanfitProductCard product={product} />}
          />
        </div>
      )}

      {profileUrl && (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-press mt-5 inline-flex items-center justify-center rounded-full border border-brand text-brand text-sm font-medium px-5 py-2 mx-auto w-fit"
        >
          {t("mens_cleanfit_visit")}
        </a>
      )}
    </div>
  );
}
