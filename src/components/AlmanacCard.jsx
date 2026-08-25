import { useApp } from "../context/AppContext";
import ColorPatternIcon from "./ColorPatternIcon";
import { getColorHex, getAvoidReason } from "../utils/huangli";

/**
 * 真实黄历质感的「今日黄历穿搭」大卡。
 * 版式与黄历页主卡一致：红头条幅 / 大日数 / 农历 / 五行 / 宜忌圆印章 / 纹样色卡 / 吉字角印。
 * 可传 advice 覆盖底部穿搭建议文案；hideAdvice 时不渲染。
 */
export default function AlmanacCard({ today, advice, hideAdvice = false }) {
  const { t, lang } = useApp();
  if (!today) return null;

  const d = new Date(`${today.date}T00:00:00`);
  const dayNum = d.getDate();
  const yearMonth =
    lang === "zh"
      ? `${d.getFullYear()}年${d.getMonth() + 1}月`
      : d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const weekday =
    lang === "zh"
      ? `星期${"日一二三四五六"[d.getDay()]}`
      : d.toLocaleDateString("en-US", { weekday: "long" });

  const wuxing = lang === "zh" ? today.day_wuxing : today.day_wuxing_en;
  const luckyColor = today?.lucky_colors?.[0] || "";
  const adviceText =
    advice ??
    (lang === "zh"
      ? `今日五行属${wuxing}，宜着${luckyColor}系穿搭出行`
      : `Today's element is ${wuxing}. Try wearing ${luckyColor} tones today.`);

  return (
    <div className="almanac">
      <div className="almanac-strip">
        {lang === "zh" ? "今日通勝 · 黃曆穿搭" : "DAILY ALMANAC · STYLE"}
      </div>

      <div className="p-5 md:p-7">
        <div className="flex flex-col md:flex-row gap-6">
          {/* 左：大日数 + 农历（真黄历版式） */}
          <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-1 md:w-52 flex-shrink-0">
            <p className="almanac-daynum">{dayNum}</p>
            <div className="md:mt-1">
              <p className="font-display text-sm text-almanac-ink">
                {yearMonth} · {weekday}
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
                  <ColorPatternIcon color={getColorHex(color)} index={dayNum + i} size={44} />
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
                      <ColorPatternIcon color={getColorHex(color)} index={dayNum + i + 3} size={44} />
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

        {!hideAdvice && (
          <p className="font-display text-sm md:text-base text-almanac-ink mt-5 pr-14">{adviceText}</p>
        )}
      </div>

      <span className="almanac-seal" aria-hidden="true">吉</span>
    </div>
  );
}
