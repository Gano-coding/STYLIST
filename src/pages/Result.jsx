import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import CharacterResultCard from "../components/CharacterResultCard";
import ProductCard from "../components/ProductCard";
import Tag from "../components/Tag";
import EmptyState from "../components/EmptyState";
import { matchCharacters, matchBloggers, matchStars } from "../utils/matching";
import { recommendProducts } from "../utils/productFilter";
import { getTodayHuangli, getColorHex } from "../utils/huangli";
import {
  fallbackCharacters,
  fallbackBloggers,
  fallbackStars,
  fallbackMagazines,
  fallbackProducts,
  fallbackHuangli
} from "../data/fallback";

function parseRangeMidpoint(rangeStr) {
  if (!rangeStr) return 0;
  const cleaned = String(rangeStr).replace(/[a-zA-Z]/g, "");
  if (cleaned.includes("+")) {
    const base = parseFloat(cleaned.replace("+", ""));
    return isNaN(base) ? 0 : base + 5;
  }
  const parts = cleaned.split("-").map(Number);
  if (parts.length === 2 && !parts.some(isNaN)) {
    return (parts[0] + parts[1]) / 2;
  }
  return parseFloat(cleaned) || 0;
}

function fetchJson(url, fallbackData) {
  return fetch(url)
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error("bad response"))))
    .catch(() => fallbackData);
}

export default function Result() {
  const { t, lang, quizAnswers, resetQuizAnswers, showToast } = useApp();
  const navigate = useNavigate();

  const [characters, setCharacters] = useState([]);
  const [bloggers, setBloggers] = useState([]);
  const [stars, setStars] = useState([]);
  const [magazines, setMagazines] = useState([]);
  const [products, setProducts] = useState([]);
  const [huangliList, setHuangliList] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!quizAnswers.height) {
      navigate("/quiz");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let anyFailed = false;

    Promise.all([
      fetch("/data/characters.json").then((res) => (res.ok ? res.json() : Promise.reject())).catch(() => {
        anyFailed = true;
        return fallbackCharacters;
      }),
      fetch("/data/bloggers.json").then((res) => (res.ok ? res.json() : Promise.reject())).catch(() => {
        anyFailed = true;
        return fallbackBloggers;
      }),
      fetch("/data/stars.json").then((res) => (res.ok ? res.json() : Promise.reject())).catch(() => {
        anyFailed = true;
        return fallbackStars;
      }),
      fetch("/data/magazines.json").then((res) => (res.ok ? res.json() : Promise.reject())).catch(() => {
        anyFailed = true;
        return fallbackMagazines;
      }),
      fetch("/data/products.json").then((res) => (res.ok ? res.json() : Promise.reject())).catch(() => {
        anyFailed = true;
        return fallbackProducts;
      }),
      fetch("/data/huangli.json").then((res) => (res.ok ? res.json() : Promise.reject())).catch(() => {
        anyFailed = true;
        return fallbackHuangli;
      })
    ]).then(([charactersData, bloggersData, starsData, magazinesData, productsData, huangliData]) => {
      setCharacters(charactersData);
      setBloggers(bloggersData);
      setStars(starsData);
      setMagazines(magazinesData);
      setProducts(productsData);
      setHuangliList(huangliData);
      setLoaded(true);
      if (anyFailed) showToast(t("load_error"));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!quizAnswers.height) {
    return null;
  }

  const user = {
    height: parseRangeMidpoint(quizAnswers.height),
    weight: parseRangeMidpoint(quizAnswers.weight),
    styles: quizAnswers.styles || [],
    scene: quizAnswers.scene,
    shoe: quizAnswers.shoe
  };

  const topCharacters = matchCharacters(user, characters);
  const topBloggers = matchBloggers(user, bloggers);
  const topStars = matchStars(user, stars);
  const recommendedProducts = recommendProducts(user.styles, products, 8);
  const todayHuangli = getTodayHuangli(huangliList);
  const huangliProducts = todayHuangli
    ? products.filter((p) => (todayHuangli.recommended_products || []).includes(p.id)).slice(0, 2)
    : [];

  const findProducts = (ids) =>
    (ids || []).map((id) => products.find((p) => p.id === id)).filter(Boolean);

  if (!loaded) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">{t("loading")}</div>;
  }

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-12">
      {topCharacters.length === 0 ? (
        <EmptyState />
      ) : (
        <section>
          <CharacterResultCard character={topCharacters[0]} isMain />
          <div className="grid grid-cols-2 gap-3 mt-3">
            {topCharacters.slice(1, 3).map((character) => (
              <CharacterResultCard key={character.id} character={character} isMain={false} />
            ))}
          </div>
        </section>
      )}

      {todayHuangli && (
        <section className="bg-accent/10 rounded-xl p-6">
          <h3 className="font-display font-semibold text-lg text-text-primary mb-2">
            {t("today_huangli")}
          </h3>
          <p className="text-sm text-text-secondary mb-3">
            {(lang === "zh" ? todayHuangli.day_wuxing : todayHuangli.day_wuxing_en) +
              " · " +
              t("lucky_colors") +
              ": " +
              (todayHuangli.lucky_colors || []).join("、")}
          </p>
          <div className="flex gap-3 mb-3">
            {(todayHuangli.lucky_colors || []).map((color) => (
              <span
                key={color}
                className="w-6 h-6 rounded-full border border-border-soft"
                style={{ backgroundColor: getColorHex(color) }}
              />
            ))}
          </div>
          {huangliProducts.length > 0 && (
            <div className="flex gap-3">
              {huangliProducts.map((product) => (
                <img
                  key={product.id}
                  src={product.image}
                  alt=""
                  className="w-14 h-14 rounded-lg object-cover border border-border-soft"
                />
              ))}
            </div>
          )}
        </section>
      )}

      <section>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-4">{t("similar_bloggers")}</h3>
        {topBloggers.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topBloggers.map((blogger) => {
              const nickname = lang === "zh" ? blogger.nickname_cn : blogger.nickname_en;
              const styleTags = lang === "zh" ? blogger.style_tags_cn : blogger.style_tags_en;
              const relatedProducts = findProducts(blogger.related_products).slice(0, 2);
              return (
                <div key={blogger.id} className="rounded-xl card-shadow card-interactive bg-card-white p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <img src={blogger.avatar} alt={nickname} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-medium text-sm">{nickname}</p>
                      <p className="text-xs text-text-secondary">
                        {blogger.height}cm / {blogger.weight}kg
                      </p>
                    </div>
                    <span className="ml-auto text-brand text-sm font-semibold">{blogger.score}%</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(styleTags || []).map((tag) => (
                      <Tag key={tag} label={tag} />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {(blogger.notes || []).slice(0, 3).map((note, idx) => (
                      <img
                        key={idx}
                        src={note.image}
                        alt=""
                        className="w-14 h-14 rounded-lg object-cover border border-border-soft"
                      />
                    ))}
                  </div>
                  {relatedProducts.length > 0 && (
                    <div className="flex gap-2 mt-1">
                      {relatedProducts.map((product) => (
                        <img
                          key={product.id}
                          src={product.image}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover border border-border-soft"
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-4">{t("similar_stars")}</h3>
        {topStars.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topStars.map((star) => {
              const name = lang === "zh" ? star.name_cn : star.name_en;
              const look = (star.looks || [])[0];
              const relatedProducts = findProducts(star.related_products).slice(0, 2);
              return (
                <div key={star.id} className="rounded-xl card-shadow card-interactive bg-card-white p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <img src={star.avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
                    <p className="font-medium text-sm">{name}</p>
                    <span className="ml-auto text-brand text-sm font-semibold">{star.score}%</span>
                  </div>
                  {look && (
                    <img src={look.image} alt="" className="w-full h-32 object-cover rounded-lg" />
                  )}
                  {relatedProducts.length > 0 && (
                    <div className="flex gap-2">
                      {relatedProducts.map((product) => (
                        <img
                          key={product.id}
                          src={product.image}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover border border-border-soft"
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-4">{t("magazine_ref")}</h3>
        {magazines.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex gap-4 overflow-x-auto snap-x pb-2">
            {magazines.map((magazine) => {
              const name = lang === "zh" ? magazine.magazine_cn : magazine.magazine_en;
              const season = lang === "zh" ? magazine.season_cn : magazine.season_en;
              return (
                <a
                  key={magazine.id}
                  href={magazine.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-40 snap-start rounded-xl card-shadow card-interactive bg-card-white overflow-hidden"
                >
                  <img src={magazine.image} alt={name} className="w-full h-40 object-cover" />
                  <div className="p-2">
                    <p className="text-xs font-medium">{name}</p>
                    <p className="text-xs text-text-secondary">
                      {magazine.year} {season}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-4">{t("get_the_look")}</h3>
        {recommendedProducts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <div className="flex flex-col md:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={() => {
            resetQuizAnswers();
            navigate("/quiz");
          }}
          className="border border-border-soft rounded-lg px-6 py-3 text-text-primary hover:border-brand transition-colors"
        >
          {t("retake_quiz")}
        </button>
        <button
          type="button"
          onClick={() => navigate("/shop")}
          className="bg-brand hover:bg-brand-hover text-white rounded-lg px-6 py-3 transition-colors btn-press"
        >
          {t("go_shop")}
        </button>
      </div>
    </div>
  );
}
