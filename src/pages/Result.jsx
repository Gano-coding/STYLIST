import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import CharacterResultCard from "../components/CharacterResultCard";
import ProductCard from "../components/ProductCard";
import PaperweightIcon from "../components/PaperweightIcon";
import Tag from "../components/Tag";
import EmptyState from "../components/EmptyState";
import { matchCharacters, matchBloggers, matchStars } from "../utils/matching";
import { matchSongStyle } from "../utils/songMatching";
import { recommendProducts, filterProductsByDemo, buildOutfitSet } from "../utils/productFilter";
import { getTodayHuangli } from "../utils/huangli";
import AlmanacCard from "../components/AlmanacCard";
import OutfitGuide from "../components/OutfitGuide";
import LookItems from "../components/LookItems";
import {
  pick,
  getBodyTypeAdvice,
  getSeasonAdvice,
  getSceneAdvice,
  getStyleAdvices,
  getBodyTypeCn,
  buildProductKnowledgeCtx
} from "../utils/knowledge";
import { buildQuizLookbook, saveLookbookItem } from "../utils/lookbookGenerator";
import LookbookModal from "../components/LookbookModal";
import FamilyReportModal from "../components/FamilyReportModal";
import {
  fallbackCharacters,
  fallbackBloggers,
  fallbackStars,
  fallbackMagazines,
  fallbackProducts,
  fallbackHuangli,
  fallbackKnowledge
} from "../data/fallback";
import { withBase, fixAssetPaths } from "../utils/asset";
import pandaAvatar from "../assets/panda-avatar.webp";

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

/** 洒金宣纸金箔纹理（与 index.css 中的底纸一致，导出时贴上） */
const XUAN_FLECKS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260' viewBox='0 0 260 260'%3E%3Cg fill='%23C9A227' fill-opacity='.5'%3E%3Cellipse cx='32' cy='48' rx='3.6' ry='1.2' transform='rotate(24 32 48)'/%3E%3Cellipse cx='118' cy='26' rx='2.6' ry='1' transform='rotate(-32 118 26)'/%3E%3Cellipse cx='206' cy='58' rx='3.2' ry='1.1' transform='rotate(48 206 58)'/%3E%3Ccircle cx='76' cy='96' r='1.2'/%3E%3Cellipse cx='160' cy='110' rx='3.8' ry='1.3' transform='rotate(14 160 110)'/%3E%3Cellipse cx='236' cy='140' rx='2.4' ry='.9' transform='rotate(-20 236 140)'/%3E%3Ccircle cx='46' cy='162' r='1'/%3E%3Cellipse cx='104' cy='180' rx='3' ry='1.1' transform='rotate(60 104 180)'/%3E%3Cellipse cx='188' cy='204' rx='3.4' ry='1.2' transform='rotate(-40 188 204)'/%3E%3Ccircle cx='140' cy='238' r='1.1'/%3E%3C/g%3E%3Cg fill='%23A98A2E' fill-opacity='.4'%3E%3Cellipse cx='64' cy='222' rx='2.8' ry='1' transform='rotate(30 64 222)'/%3E%3Cellipse cx='222' cy='98' rx='2.2' ry='.8' transform='rotate(70 222 98)'/%3E%3Ccircle cx='176' cy='66' r='.9'/%3E%3Cellipse cx='18' cy='120' rx='2.6' ry='.9' transform='rotate(-55 18 120)'/%3E%3Cellipse cx='88' cy='146' rx='2' ry='.8' transform='rotate(10 88 146)'/%3E%3Ccircle cx='248' cy='236' r='1'/%3E%3Cellipse cx='132' cy='150' rx='2.4' ry='.9' transform='rotate(-15 132 150)'/%3E%3C/g%3E%3C/svg%3E\")";

export default function Result() {
  const { t, lang, quizAnswers, resetQuizAnswers, showToast } = useApp();
  const navigate = useNavigate();

  const [characters, setCharacters] = useState([]);
  const [bloggers, setBloggers] = useState([]);
  const [stars, setStars] = useState([]);
  const [magazines, setMagazines] = useState([]);
  const [products, setProducts] = useState([]);
  const [huangliList, setHuangliList] = useState([]);
  const [knowledge, setKnowledge] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [zine, setZine] = useState(null);
  const [zineSaved, setZineSaved] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [showFamilyReport, setShowFamilyReport] = useState(false);
  const boardRef = useRef(null);

  const exportMoodboard = async () => {
    if (exporting || !boardRef.current) return;
    setExporting(true);
    try {
      // snapdom 基于 SVG foreignObject，支持 oklch，跨源字体/图片失败时自动降级
      const { snapdom } = await import("@zumer/snapdom");
      const capture = await snapdom(boardRef.current, {
        scale: 2,
        backgroundColor: "#F5EEDA",
        style: { backgroundImage: XUAN_FLECKS },
        filter: (node) => !(node.dataset && node.dataset.html2canvasIgnore !== undefined)
      });
      const dataUrl = await capture.toPng();
      const link = document.createElement("a");
      link.download = `stylist-moodboard-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = dataUrl;
      link.click();
      showToast(t("export_done"));
    } catch {
      showToast(t("load_error"));
    } finally {
      setExporting(false);
    }
  };

  useEffect(() => {
    if (!quizAnswers.height) {
      navigate("/quiz");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let anyFailed = false;

    Promise.all([
      fetch(withBase("/data/characters.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackCharacters;
      }),
      fetch(withBase("/data/bloggers.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackBloggers;
      }),
      fetch(withBase("/data/stars.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackStars;
      }),
      fetch(withBase("/data/magazines.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackMagazines;
      }),
      fetch(withBase("/data/products.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackProducts;
      }),
      fetch(withBase("/data/huangli.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackHuangli;
      }),
      fetch(withBase("/data/knowledge.json")).then((res) => (res.ok ? res.json() : Promise.reject())).then(fixAssetPaths).catch(() => {
        anyFailed = true;
        return fallbackKnowledge;
      })
    ]).then(([charactersData, bloggersData, starsData, magazinesData, productsData, huangliData, knowledgeData]) => {
      setCharacters(charactersData);
      setBloggers(bloggersData);
      setStars(starsData);
      setMagazines(magazinesData);
      setProducts(productsData);
      setHuangliList(huangliData);
      setKnowledge(knowledgeData);
      setLoaded(true);
      if (anyFailed) showToast(t("load_error"));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!quizAnswers.height) {
    return null;
  }

  // 歌曲 → 风格匹配，并合入用户风格（去重），影响角色 / 博主 / 明星 / 商品推荐
  const songMatch = matchSongStyle(quizAnswers.song);
  const effectiveStyles = [...new Set([...(quizAnswers.styles || []), ...(songMatch?.style ? [songMatch.style] : [])])];

  const user = {
    height: parseRangeMidpoint(quizAnswers.height),
    weight: parseRangeMidpoint(quizAnswers.weight),
    gender: quizAnswers.gender,
    age: parseRangeMidpoint(quizAnswers.age),
    styles: effectiveStyles,
    scene: quizAnswers.scene,
    shoe: quizAnswers.shoe,
    bodyTypeCn: getBodyTypeCn(quizAnswers.bodyType)
  };

  // 知识库诊断：体型 / 季型 / 场景 / 风格公式
  const bodyAdvice = getBodyTypeAdvice(knowledge, quizAnswers.bodyType);
  const seasonAdvice = getSeasonAdvice(knowledge, quizAnswers.colorSeason);
  const sceneAdvice = getSceneAdvice(knowledge, quizAnswers.scene);
  const styleAdvices = getStyleAdvices(knowledge, effectiveStyles);
  const kbCtx = buildProductKnowledgeCtx({ bodyAdvice, seasonAdvice, styleAdvices });

  const topCharacters = matchCharacters(user, characters);
  const topBloggers = matchBloggers(user, bloggers);
  const topStars = matchStars(user, stars);
  // 按性别/年龄段过滤商品；未打标的通用款始终可见，不足 8 个时用全量补齐
  const demoProducts = filterProductsByDemo(products, { gender: user.gender, ageGroup: quizAnswers.age });
  const recommendedProducts = recommendProducts(user.styles, demoProducts, 8, kbCtx);
  if (recommendedProducts.length < 8) {
    const pickedIds = new Set(recommendedProducts.map((p) => p.id));
    const restPool = products.filter((p) => !pickedIds.has(p.id));
    recommendedProducts.push(...recommendProducts(user.styles, restPool, 8 - recommendedProducts.length, kbCtx));
  }
  // 人群命中的商品优先，其余作为兜底池（用于套装补齐空位）
  const demoIds = new Set(demoProducts.map((p) => p.id));
  const demoFirstPool = [...demoProducts, ...products.filter((p) => !demoIds.has(p.id))];
  const todayHuangli = getTodayHuangli(huangliList);

  // 以最相似角色为原型的全套穿搭（上装/下装/鞋包/配饰）
  const outfitSet = buildOutfitSet(topCharacters[0], recommendedProducts, demoFirstPool);
  const outfitFormula =
    (styleAdvices.length > 0 && pick(styleAdvices[0], "formula", lang)) ||
    (sceneAdvice && pick(sceneAdvice, "formula", lang)) ||
    "";

  const findProducts = (ids) =>
    (ids || []).map((id) => products.find((p) => p.id === id)).filter(Boolean);

  if (!loaded) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">{t("loading")}</div>;
  }

  return (
    <div ref={boardRef} data-moodboard className="container-max px-4 py-10 flex flex-col gap-12">
      {songMatch && (
        <section className="relative paper-sheet dash-frame p-4 md:p-5">
          <p className="text-sm text-text-primary">
            {lang === "zh" ? "最近在听" : "Loving"}
            <span className="mx-1">「{quizAnswers.song}」</span>
            {lang === "zh" ? "为你匹配到" : "matched you with"}
            <span className="mx-1 font-semibold text-brand">{songMatch.style}</span>
            <span className="text-text-secondary">
              {lang === "zh" ? "风格 · " : " · "}
              {lang === "zh" ? songMatch.mood_cn : songMatch.mood_en}
            </span>
          </p>
        </section>
      )}

      {topCharacters.length === 0 ? (
        <EmptyState />
      ) : (
        <section>
          {/* 主角色：层叠白纸 + 红虚线框 + 镇纸压角 + 红笔批注 */}
          <div className="relative paper-sheet dash-frame p-3 md:p-5">
            <span className="hand-note absolute -top-4 left-3 text-xl rotate-[-6deg] z-10">* LOOK 01</span>
            <PaperweightIcon variant={0} className="absolute -top-5 left-1/2 -translate-x-1/2 w-20 rotate-[-3deg] z-10" />
            <CharacterResultCard character={topCharacters[0]} isMain />
          </div>
          <div className="grid grid-cols-2 gap-5 mt-6">
            {topCharacters.slice(1, 3).map((character, i) => (
              <div key={character.id} className={`relative paper-sheet p-2.5 ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`}>
                <PaperweightIcon variant={i + 1} className="absolute -top-4 left-1/2 -translate-x-1/2 w-14 rotate-[2deg] z-10" />
                <CharacterResultCard character={character} isMain={false} />
              </div>
            ))}
          </div>
        </section>
      )}

      {topCharacters.length > 0 && (
        <OutfitGuide character={topCharacters[0]} outfitSet={outfitSet} formula={outfitFormula} />
      )}

      {todayHuangli && (
        <section>
          <AlmanacCard today={todayHuangli} />
        </section>
      )}

      {(bodyAdvice || seasonAdvice || sceneAdvice || styleAdvices.length > 0) && (
        <section className="relative paper-sheet dash-frame p-5 md:p-6 mt-4">
          <span className="hand-note absolute -top-4 left-3 text-xl rotate-[-4deg] z-10">{t("kb_note")}</span>
          <h3 className="font-display font-semibold text-lg text-text-primary">{t("kb_title")}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
            {bodyAdvice && (
              <div className="flex flex-col gap-2">
                <p className="text-xs text-text-secondary">{t("kb_body")}</p>
                <p className="font-medium text-sm">
                  {pick(bodyAdvice, "name", lang)}
                  <span className="ml-2 text-xs text-text-secondary font-normal">
                    {pick(bodyAdvice, "characteristics", lang)}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-xs text-text-secondary mr-1">{t("kb_recommend")}</span>
                  {(pick(bodyAdvice, "recommend_items", lang) || []).map((item) => (
                    <Tag key={item} label={item} />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-xs text-text-secondary mr-1">{t("kb_avoid")}</span>
                  {(pick(bodyAdvice, "avoid_items", lang) || []).map((item) => (
                    <span
                      key={item}
                      className="inline-block bg-border-soft/50 text-text-secondary text-xs px-2 py-1 rounded-full line-through"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-text-primary">
                  <span className="text-text-secondary">{t("kb_formula")}：</span>
                  {pick(bodyAdvice, "formula", lang)}
                </p>
              </div>
            )}
            {seasonAdvice && (
              <div className="flex flex-col gap-2">
                <p className="text-xs text-text-secondary">{t("kb_season")}</p>
                <p className="font-medium text-sm">
                  {pick(seasonAdvice, "name", lang)}
                  <span className="ml-2 text-xs text-text-secondary font-normal">
                    {pick(seasonAdvice, "characteristics", lang)}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-xs text-text-secondary mr-1">{t("kb_suitable")}</span>
                  {(pick(seasonAdvice, "suitable", lang) || []).map((color) => (
                    <Tag key={color} label={color} />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-xs text-text-secondary mr-1">{t("kb_avoid_colors")}</span>
                  {(pick(seasonAdvice, "avoid", lang) || []).map((color) => (
                    <span
                      key={color}
                      className="inline-block bg-border-soft/50 text-text-secondary text-xs px-2 py-1 rounded-full line-through"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {styleAdvices.map((styleAdvice) => (
              <div key={pick(styleAdvice, "name", "zh")} className="flex flex-col gap-2">
                <p className="text-xs text-text-secondary">{t("kb_style")}</p>
                <p className="font-medium text-sm">
                  {pick(styleAdvice, "name", lang)}
                  <span className="ml-2 text-xs text-text-secondary font-normal">
                    {(pick(styleAdvice, "keywords", lang) || []).join(" · ")}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-xs text-text-secondary mr-1">{t("kb_core_items")}</span>
                  {(pick(styleAdvice, "core_items", lang) || []).map((item) => (
                    <Tag key={item} label={item} />
                  ))}
                </div>
                <p className="text-xs text-text-primary">
                  <span className="text-text-secondary">{t("kb_formula")}：</span>
                  {pick(styleAdvice, "formula", lang)}
                </p>
              </div>
            ))}
            {sceneAdvice && (
              <div className="flex flex-col gap-2">
                <p className="text-xs text-text-secondary">{t("kb_scene")}</p>
                <p className="font-medium text-sm">
                  {pick(sceneAdvice, "name", lang)}
                  <span className="ml-2 text-xs text-text-secondary font-normal">
                    {pick(sceneAdvice, "requirements", lang)}
                  </span>
                </p>
                <p className="text-xs text-text-primary">
                  <span className="text-text-secondary">{t("kb_formula")}：</span>
                  {pick(sceneAdvice, "formula", lang)}
                </p>
                <p className="text-xs text-text-secondary">{pick(sceneAdvice, "tips", lang)}</p>
              </div>
            )}
          </div>
        </section>
      )}

      <section>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
          {t("similar_bloggers")}
          <span className="hand-note text-base ml-3 rotate-[-3deg] inline-block">* 身材接近的 TA</span>
        </h3>
        {topBloggers.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topBloggers.map((blogger, i) => {
              const nickname = lang === "zh" ? blogger.nickname_cn : blogger.nickname_en;
              const styleTags = lang === "zh" ? blogger.style_tags_cn : blogger.style_tags_en;
              const mainNote = (blogger.notes || [])[0];
              const mainLook = mainNote
                ? {
                    image: mainNote.image || pandaAvatar,
                    description_cn: mainNote.title_cn,
                    description_en: mainNote.title_en,
                    items: mainNote.items
                  }
                : null;
              const otherNotes = (blogger.notes || []).slice(1, 3);
              return (
                <div
                  key={blogger.id}
                  className={`relative paper-sheet card-interactive p-4 pt-7 flex flex-col gap-2 ${
                    i % 3 === 0 ? "tilt-l" : i % 3 === 2 ? "tilt-r" : ""
                  }`}
                >
                  <PaperweightIcon variant={i} className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 rotate-[-2deg] z-10" />
                  <div className="flex items-center gap-3">
                    <img src={blogger.avatar || pandaAvatar} alt={nickname} className="w-12 h-12 rounded-full object-cover" />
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
                  {mainLook && <LookItems look={mainLook} productsCatalog={products} />}
                  {otherNotes.length > 0 && (
                    <div className="flex gap-2">
                      {otherNotes.map((note, idx) => (
                        <img
                          key={idx}
                          src={note.image || pandaAvatar}
                          alt=""
                          className="w-14 h-14 rounded-lg object-cover border border-border-soft"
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
        <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
          {t("similar_stars")}
          <span className="hand-note text-base ml-3 rotate-[2deg] inline-block">* {t("look_price_note")}</span>
        </h3>
        {topStars.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topStars.map((star, i) => {
              const name = lang === "zh" ? star.name_cn : star.name_en;
              const look = (star.looks || [])[0];
              return (
                <div
                  key={star.id}
                  className={`relative paper-sheet card-interactive p-4 pt-7 flex flex-col gap-2 ${
                    i % 3 === 1 ? "tilt-l" : i % 3 === 2 ? "tilt-r" : ""
                  }`}
                >
                  <PaperweightIcon variant={i + 1} className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 rotate-[3deg] z-10" />
                  <div className="flex items-center gap-3">
                    <img src={star.avatar || pandaAvatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
                    <p className="font-medium text-sm">{name}</p>
                    <span className="ml-auto text-brand text-sm font-semibold">{star.score}%</span>
                  </div>
                  {look && <LookItems look={look} productsCatalog={products} />}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
          {t("magazine_ref")}
          <span className="hand-note text-base ml-3 rotate-[-2deg] inline-block">* 灵感剪报</span>
        </h3>
        {magazines.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex gap-6 overflow-x-auto snap-x pb-4 pt-4">
            {magazines.map((magazine, i) => {
              const name = lang === "zh" ? magazine.magazine_cn : magazine.magazine_en;
              const season = lang === "zh" ? magazine.season_cn : magazine.season_en;
              return (
                <a
                  key={magazine.id}
                  href={magazine.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative flex-shrink-0 w-40 snap-start paper-sheet card-interactive p-2 pt-5 ${
                    i % 2 === 0 ? "tilt-l" : "tilt-r"
                  }`}
                >
                  <PaperweightIcon variant={i} className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-12 rotate-[-2deg] z-10" />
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
        <h3 className="font-display font-semibold text-lg text-text-primary mb-6">
          {t("get_the_look")}
          <span className="hand-note text-base ml-3 rotate-[3deg] inline-block">* 嘟嘟甄选</span>
        </h3>
        {recommendedProducts.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendedProducts.map((product, i) => (
              <div key={product.id} className={i % 2 === 0 ? "rotate-[-0.7deg]" : "rotate-[0.7deg]"}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="flex flex-col md:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={() => {
            setZine(
              buildQuizLookbook({
                character: topCharacters[0],
                bloggers: topBloggers,
                products: recommendedProducts,
                huangli: todayHuangli,
                styles: quizAnswers.styles,
                outfit: outfitSet
              })
            );
            setZineSaved(false);
          }}
          className="bg-accent text-white rounded-lg px-6 py-3 font-medium transition-colors btn-press hover:bg-accent/90"
        >
          {t("generate_lookbook")}
        </button>
        <button
          type="button"
          onClick={exportMoodboard}
          disabled={exporting}
          className="border-2 border-dashed border-almanac-red text-almanac-red rounded-lg px-6 py-3 font-medium transition-colors btn-press hover:bg-almanac-red hover:text-white disabled:opacity-50"
          data-html2canvas-ignore="true"
        >
          {exporting ? t("exporting") : t("save_moodboard")}
        </button>
        <button
          type="button"
          onClick={() => {
            resetQuizAnswers();
            navigate("/quiz");
          }}
          className="border border-border-soft rounded-lg px-6 py-3 text-text-primary hover:border-brand transition-colors"
          data-html2canvas-ignore="true"
        >
          {t("retake_quiz")}
        </button>
        <button
          type="button"
          onClick={() => navigate("/shop")}
          className="bg-brand hover:bg-brand-hover text-white rounded-lg px-6 py-3 transition-colors btn-press"
          data-html2canvas-ignore="true"
        >
          {t("go_shop")}
        </button>
        <button
          type="button"
          onClick={() => setShowFamilyReport(true)}
          className="border-2 border-dashed border-brand text-brand rounded-lg px-6 py-3 font-medium transition-colors btn-press hover:bg-brand hover:text-white"
          data-html2canvas-ignore="true"
        >
          {t("generate_family_report")}
        </button>
      </div>

      {showFamilyReport && (
        <FamilyReportModal products={products} onClose={() => setShowFamilyReport(false)} />
      )}

      {zine && (
        <LookbookModal
          lookbook={zine}
          saved={zineSaved}
          onClose={() => setZine(null)}
          onSave={async () => {
            await saveLookbookItem(zine);
            setZineSaved(true);
            showToast(t("saved_to_lookbook"));
          }}
        />
      )}
    </div>
  );
}
