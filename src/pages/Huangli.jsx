import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import ColorPatternIcon from "../components/ColorPatternIcon";
import LookbookModal from "../components/LookbookModal";
import { getColorHex, getTodayHuangli, getAvoidReason } from "../utils/huangli";
import { buildHuangliLookbook, saveLookbookItem } from "../utils/lookbookGenerator";
import { fallbackHuangli, fallbackProducts } from "../data/fallback";

export default function Huangli() {
  const { t, lang, showToast } = useApp();
  const [huangliList, setHuangliList] = useState([]);
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [zine, setZine] = useState(null);
  const [zineSaved, setZineSaved] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/data/huangli.json").then((res) => (res.ok ? res.json() : Promise.reject())),
      fetch("/data/products.json").then((res) => (res.ok ? res.json() : Promise.reject()))
    ])
      .then(([huangliData, productsData]) => {
        setHuangliList(huangliData);
        setProducts(productsData);
        setLoaded(true);
      })
      .catch(() => {
        setHuangliList(fallbackHuangli);
        setProducts(fallbackProducts);
        setLoaded(true);
        showToast(t("load_error"));
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!loaded) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">{t("loading")}</div>;
  }

  const today = getTodayHuangli(huangliList);
  const futureDays = huangliList.slice(1, 7);

  // 派生黄历版式所需的日期字段（大日数 / 年月 / 星期）
  if (today) {
    const d = new Date(`${today.date}T00:00:00`);
    today.dayNum = d.getDate();
    today.yearMonth =
      lang === "zh"
        ? `${d.getFullYear()}年${d.getMonth() + 1}月`
        : d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    today.weekday =
      lang === "zh"
        ? `星期${"日一二三四五六"[d.getDay()]}`
        : d.toLocaleDateString("en-US", { weekday: "long" });
  }

  const wuxing = today ? (lang === "zh" ? today.day_wuxing : today.day_wuxing_en) : "";
  const luckyColor = today?.lucky_colors?.[0] || "";
  const advice = today
    ? lang === "zh"
      ? `今日五行属${wuxing}，宜着${luckyColor}系穿搭出行`
      : `Today's element is ${wuxing}. Try wearing ${luckyColor} tones today.`
    : "";

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-8">
      {today && (
        <div className="almanac">
          <div className="almanac-strip">
            {lang === "zh" ? "今日通勝 · 黃曆穿搭" : "DAILY ALMANAC · STYLE"}
          </div>

          <div className="p-5 md:p-7">
            <div className="flex flex-col md:flex-row gap-6">
              {/* 左：大日数 + 农历（真黄历版式） */}
              <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-1 md:w-52 flex-shrink-0">
                <p className="almanac-daynum">{today.dayNum}</p>
                <div className="md:mt-1">
                  <p className="font-display text-sm text-almanac-ink">
                    {today.yearMonth} · {today.weekday}
                  </p>
                  <p className="text-sm text-almanac-ink/80 mt-0.5">
                    {lang === "zh" ? `農曆 ${today.lunar_cn}` : today.lunar_en}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className="w-3 h-3 rounded-full border border-almanac-ink/30"
                      style={{ backgroundColor: getColorHex(today.day_wuxing) }}
                    />
                    <span className="text-sm font-medium">
                      {lang === "zh" ? `五行屬${wuxing}` : `Element: ${wuxing}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* 右：宜 / 忌（圆印章版式） */}
              <div className="flex-1 flex flex-col gap-4 md:border-l md:border-dashed md:border-almanac-red/40 md:pl-6">
                <div className="flex items-start gap-3">
                  <span className="almanac-yiji-stamp yi">{lang === "zh" ? "宜" : "✓"}</span>
                  <div className="flex flex-wrap gap-2 pt-1.5">
                    {(lang === "zh" ? today.yi_cn : today.yi_en || []).map((item) => (
                      <span
                        key={item}
                        className="text-sm px-2.5 py-1 border border-almanac-red/60 text-almanac-red font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="almanac-yiji-stamp ji">{lang === "zh" ? "忌" : "✗"}</span>
                  <div className="flex flex-wrap gap-2 pt-1.5">
                    {(lang === "zh" ? today.ji_cn : today.ji_en || []).map((item) => (
                      <span
                        key={item}
                        className="text-sm px-2.5 py-1 border border-almanac-ink/40 text-almanac-ink/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="almanac-divider mt-6 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-almanac-red mb-2">{t("lucky_colors")}</p>
                <div className="flex gap-4">
                  {(today.lucky_colors || []).map((color, i) => (
                    <div key={color} className="flex flex-col items-center gap-1">
                      <ColorPatternIcon color={getColorHex(color)} index={today.dayNum + i} size={44} />
                      <span className="text-xs text-almanac-ink/70">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-almanac-ink/60 mb-2">{t("avoid_colors")}</p>
                <div className="flex gap-4">
                  {(today.avoid_colors || []).map((color, i) => (
                    <div key={color} className="flex flex-col items-center gap-1">
                      <span className="relative inline-block group">
                        <span className="block opacity-50 grayscale-[0.4]">
                          <ColorPatternIcon color={getColorHex(color)} index={today.dayNum + i + 3} size={44} />
                        </span>
                        <span className="absolute inset-0 flex items-center" aria-hidden="true">
                          <span className="w-full h-[2px] bg-almanac-red/80 rotate-45" />
                        </span>
                        <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[220px] whitespace-normal bg-almanac-paper border border-almanac-red text-almanac-ink text-xs leading-relaxed px-2.5 py-1.5 shadow-[2px_2px_0_rgba(142,43,33,0.25)] opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-20">
                          {getAvoidReason(color, today.day_wuxing, lang)}
                        </span>
                      </span>
                      <span className="text-xs text-almanac-ink/50">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="font-display text-sm md:text-base text-almanac-ink mt-5 pr-14">{advice}</p>
          </div>

          <span className="almanac-seal" aria-hidden="true">吉</span>
        </div>
      )}

      {today && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setZine(buildHuangliLookbook({ today, products }));
              setZineSaved(false);
            }}
            className="bg-accent text-white rounded-lg px-6 py-3 font-medium transition-colors btn-press hover:bg-accent/90"
          >
            {t("generate_lookbook")}
          </button>
        </div>
      )}

      <div>
        <h3 className="font-display font-semibold text-lg text-text-primary mb-4">
          {t("view_full_guide")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:flex-none flex overflow-x-auto md:overflow-visible">
          {futureDays.map((day) => (
            <div
              key={day.date}
              className="almanac flex-shrink-0 w-40 md:w-auto p-4 flex flex-col gap-2 card-interactive"
            >
              <p className="font-display text-3xl leading-none text-almanac-red">
                {new Date(`${day.date}T00:00:00`).getDate()}
              </p>
              <p className="text-xs text-almanac-ink/70">{day.date}</p>
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: getColorHex(day.lucky_colors?.[0]) }}
                />
                <span className="text-xs text-almanac-ink/80">
                  {lang === "zh" ? day.day_wuxing : day.day_wuxing_en}
                </span>
              </div>
              <div className="flex gap-1">
                {(day.lucky_colors || []).slice(0, 4).map((color) => (
                  <span
                    key={color}
                    className="w-4 h-4 rounded-full border border-almanac-ink/30"
                    style={{ backgroundColor: getColorHex(color) }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-text-secondary">{t("reference_only")}</p>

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
