import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import Tag from "../components/Tag";
import EmptyState from "../components/EmptyState";
import { PricePlanBar } from "../components/LookItems";
import {
  fetchXhsNote,
  decomposeLook,
  decomposeLocally,
  modifyLook,
  generateLookOutfits
} from "../utils/xhsAgent";
import { fallbackProducts } from "../data/fallback";
import { getPrice, getMemberPrice, getBuyLink } from "../utils/productFilter";
import { withBase } from "../utils/asset";

/**
 * 小红书同款穿搭复刻工作室：
 * 粘贴笔记链接 → 抓取 + DeepSeek 拆解 look 构成 → 批量生成相似穿搭方案 → 对话式实时修改。
 * 无后端/无密钥时自动降级为本地规则，页面不会中断。
 */
export default function XhsStudio() {
  const { t, lang, region, showToast } = useApp();
  const [url, setUrl] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState(null);
  const [look, setLook] = useState(null);
  const [outfits, setOutfits] = useState([]);
  // 对话式修改
  const [chat, setChat] = useState([{ role: "bot", text: t("xhs_chat_hint") }]);
  const [instruction, setInstruction] = useState("");
  const [modifying, setModifying] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(withBase("/data/products.json"))
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setProducts)
      .catch(() => setProducts(fallbackProducts));
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chat, modifying]);

  const catalog = useMemo(() => (products.length ? products : fallbackProducts), [products]);

  /** 抓取并拆解 */
  const handleAnalyze = async () => {
    const target = url.trim();
    if (!/^https?:\/\//i.test(target)) {
      showToast(t("xhs_invalid_url"));
      return;
    }
    setLoading(true);
    let fetchedNote = null;
    let decomposed = null;

    try {
      fetchedNote = await fetchXhsNote(target);
    } catch (err) {
      console.warn("[xhs] 抓取失败，降级本地：", err);
      showToast(`${t("xhs_fetch_fail")} · ${String(err?.message || err).slice(0, 60)}`);
      fetchedNote = { url: target, title: target, desc: "", cover: "", images: [] };
    }

    try {
      if (fetchedNote.title || fetchedNote.desc) {
        decomposed = await decomposeLook(fetchedNote, lang);
      } else {
        decomposed = decomposeLocally(fetchedNote);
      }
    } catch (err) {
      console.warn("[xhs] 拆解失败，降级本地：", err);
      decomposed = decomposeLocally(fetchedNote);
    }

    setNote(fetchedNote);
    setLook(decomposed);
    setOutfits(generateLookOutfits(decomposed, catalog, 3));
    setChat([{ role: "bot", text: t("xhs_analyzed") }]);
    setLoading(false);
  };

  /** 对话式修改 */
  const handleModify = async () => {
    const text = instruction.trim();
    if (!text || !look) return;
    setChat((prev) => [...prev, { role: "user", text }]);
    setInstruction("");
    setModifying(true);

    let result = null;
    try {
      result = await modifyLook(look, text, lang);
    } catch (err) {
      console.warn("[xhs] 修改失败，本地处理：", err);
      result = null;
    }

    if (result?.look) {
      setLook(result.look);
      setOutfits(generateLookOutfits(result.look, catalog, 3));
      setChat((prev) => [...prev, { role: "bot", text: t("xhs_modified") }]);
    } else {
      // 纯文本回复或模型不可用
      const reply = result?.text || t("xhs_modify_fallback");
      setChat((prev) => [...prev, { role: "bot", text: reply }]);
      // 无模型时按关键词有限度地调整风格标签，让「修改」不落空
      if (!result) {
        const hinted = await attemptLocalModify(text);
        if (hinted) setLook(hinted);
      }
    }
    setModifying(false);
  };

  /** 无模型时的本地微调：识别风格/颜色关键词，追加进 look 后重新生成 */
  async function attemptLocalModify(text) {
    const styleHints = [
      { tag: "通勤", test: /通勤|上班|职场|office/i },
      { tag: "法式", test: /法式|french/i },
      { tag: "新中式", test: /新中式|国风|中式/i },
      { tag: "复古", test: /复古|vintage/i },
      { tag: "甜妹", test: /甜|芭蕾|balletcore/i },
      { tag: "辣妹", test: /辣|y2k/i },
      { tag: "松弛感", test: /松弛|休闲|慵懒/i },
      { tag: "运动", test: /运动|sport/i }
    ];
    const hits = styleHints.filter((h) => h.test.test(text)).map((h) => h.tag);
    if (hits.length === 0) return null;
    const next = { ...look, style_tags: [...new Set([...hits, ...(look.style_tags || [])])].slice(0, 4) };
    setOutfits(generateLookOutfits(next, catalog, 3));
    return next;
  }

  const slotLabel = (slot) => (lang === "zh" ? slot.label : slot.label_en);

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-8">
      {/* 输入区 */}
      <section className="riso-card rounded-2xl overflow-hidden max-w-2xl mx-auto w-full">
        <div className="px-4 pt-4 pb-1 bg-card-white">
          <h2 className="font-display font-semibold text-xl text-text-primary">{t("xhs_title")}</h2>
          <p className="text-xs text-text-secondary mt-0.5">{t("xhs_subtitle")}</p>
        </div>
        <div className="p-4 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && handleAnalyze()}
            placeholder={t("xhs_url_placeholder")}
            className="flex-1 border border-border-soft rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-brand"
          />
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading || !url.trim()}
            className="bg-brand hover:bg-brand-hover text-white rounded-lg px-6 py-2.5 text-sm font-medium transition-colors btn-press disabled:opacity-50"
          >
            {loading ? t("xhs_analyzing") : t("xhs_analyze_btn")}
          </button>
        </div>
      </section>

      {/* 笔记原文 */}
      {note && (
        <section className="max-w-4xl mx-auto w-full flex gap-4 items-start bg-card-white rounded-xl border border-border-soft p-4">
          {note.cover ? (
            <img src={note.cover} alt="" className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-border-soft" />
          ) : (
            <div className="w-24 h-24 rounded-lg bg-bg-base flex items-center justify-center text-text-secondary text-xs flex-shrink-0">
              {t("xhs_no_cover")}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium line-clamp-2">{note.title || url}</p>
            {note.author && <p className="text-xs text-text-secondary mt-1">@{note.author}</p>}
            {note.desc && <p className="text-xs text-text-secondary mt-1 line-clamp-3">{note.desc}</p>}
            {note.url && (
              <a
                href={note.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand hover:underline mt-1 inline-block"
              >
                {t("xhs_view_note")} ↗
              </a>
            )}
          </div>
        </section>
      )}

      {/* Look 拆解 */}
      {look && (
        <section className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          <h3 className="font-display font-semibold text-lg text-text-primary">{t("xhs_breakdown_title")}</h3>

          <div className="bg-card-white rounded-xl border border-border-soft p-4 flex flex-col gap-3">
            {look.style_tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {look.style_tags.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 text-sm">
              {look.scene && (
                <div className="col-span-2">
                  <span className="text-text-secondary text-xs">{t("xhs_scene")}：</span>
                  <span className="text-text-primary">{look.scene}</span>
                </div>
              )}
              {look.palette.length > 0 && (
                <div className="col-span-2 flex items-center gap-1.5">
                  <span className="text-text-secondary text-xs">{t("xhs_palette")}：</span>
                  <div className="flex gap-1.5">
                    {look.palette.map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded-full bg-bg-base border border-border-soft text-xs">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {look.formula && (
                <div className="col-span-2">
                  <span className="text-text-secondary text-xs">{t("xhs_formula")}：</span>
                  <span className="text-text-primary">{look.formula}</span>
                </div>
              )}
            </div>

            {look.slots.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {look.slots.map((slot) => (
                  <div key={slot.part} className="rounded-lg border border-border-soft bg-bg-base p-2.5 flex flex-col gap-0.5">
                    <span className="text-[10px] text-text-secondary uppercase tracking-wide">{slotLabel(slot)}</span>
                    <span className="text-xs font-medium text-text-primary leading-snug">{slot.item}</span>
                    {slot.color && <span className="text-[10px] text-text-secondary">{slot.color}</span>}
                    {slot.note && <span className="text-[10px] text-text-secondary/80">{slot.note}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 批量方案 */}
      {outfits.length > 0 && (
        <section className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          <div>
            <h3 className="font-display font-semibold text-lg text-text-primary">{t("xhs_batch_title")}</h3>
            <p className="text-xs text-text-secondary">{t("xhs_batch_hint")}</p>
          </div>

          <div className="flex flex-col gap-4">
            {outfits.map((outfit, idx) => (
              <div key={idx} className="bg-card-white rounded-xl border border-border-soft p-4">
                <p className="text-xs font-medium text-text-secondary mb-3">
                  {t("xhs_outfit_label")} {idx + 1}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {outfit.map((slot) => {
                    const p = slot.product;
                    const title = lang === "zh" ? p.title_cn : p.title_en;
                    const brand = lang === "zh" ? p.brand_cn : p.brand_en;
                    const price = getPrice(p, region);
                    const member = getMemberPrice(p, region);
                    const hasDiscount = member.amount < price.amount;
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
                          <span className="text-xs text-text-secondary line-clamp-1">{brand}</span>
                          <span className="text-xs font-medium line-clamp-2">{title}</span>
                          <div className="mt-auto pt-1.5 flex items-baseline gap-1.5 flex-wrap">
                            {hasDiscount && (
                              <span className="text-xs text-text-secondary line-through">
                                {price.symbol}
                                {price.amount}
                              </span>
                            )}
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
                <div className="mt-3">
                  <PricePlanBar products={outfit.map((s) => s.product)} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 对话式修改 */}
      {look && (
        <section className="max-w-4xl mx-auto w-full">
          <div className="rounded-xl border border-border-soft bg-card-white overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-border-soft bg-riso-yellow/30">
              <h3 className="font-display font-semibold text-base text-text-primary">{t("xhs_chat_title")}</h3>
            </div>
            <div ref={scrollRef} className="overflow-y-auto px-4 py-3 flex flex-col gap-3 h-52">
              {chat.map((msg, idx) => (
                <div
                  key={idx}
                  className={`msg-enter max-w-[80%] rounded-xl text-sm px-3 py-2 ${
                    msg.role === "user"
                      ? "self-end bg-brand text-white"
                      : "self-start bg-bg-base text-text-primary border border-border-soft"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {modifying && (
                <div className="msg-enter self-start bg-bg-base border border-border-soft text-text-secondary text-sm px-3 py-2 rounded-xl flex items-center gap-2">
                  <span className="ink-dots" aria-hidden="true"><span /><span /><span /></span>
                  {t("xhs_analyzing")}
                </div>
              )}
            </div>
            <div className="px-4 py-3 border-t border-border-soft flex items-center gap-2">
              <input
                type="text"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !modifying && handleModify()}
                placeholder={t("xhs_chat_placeholder")}
                className="flex-1 border border-border-soft rounded-full px-4 py-2 text-sm focus:outline-none focus:border-brand"
              />
              <button
                type="button"
                onClick={handleModify}
                disabled={modifying || !instruction.trim()}
                className="bg-brand hover:bg-brand-hover text-white rounded-full px-4 py-2 text-sm flex-shrink-0 disabled:opacity-50"
              >
                {t("xhs_chat_send")}
              </button>
            </div>
          </div>
        </section>
      )}

      {!look && !loading && (
        <div className="max-w-2xl mx-auto w-full">
          <EmptyState />
        </div>
      )}
    </div>
  );
}