import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getColorHex, getAvoidReason } from "../utils/huangli";
import ColorPatternIcon from "./ColorPatternIcon";

export default function TodayHuangliCard({ huangli, products }) {
  const { lang, t } = useApp();
  if (!huangli) return null;

  const lunar = lang === "zh" ? huangli.lunar_cn : huangli.lunar_en;
  const wuxing = lang === "zh" ? huangli.day_wuxing : huangli.day_wuxing_en;
  const d = new Date(`${huangli.date}T00:00:00`);
  const dayNum = d.getDate();

  return (
    <div className="almanac container-max">
      <div className="almanac-strip">
        {lang === "zh" ? "今日通勝 · 黃曆穿搭" : "DAILY ALMANAC · STYLE"}
      </div>

      <div className="p-5 md:p-6">
        <div className="flex items-center gap-5 flex-wrap">
          <p className="almanac-daynum">{dayNum}</p>
          <div className="flex-1 min-w-[180px]">
            <h3 className="font-display font-semibold text-lg text-almanac-ink">{t("today_huangli")}</h3>
            <p className="text-almanac-ink/80 text-sm">
              {lang === "zh" ? `農曆 ${lunar}` : lunar}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <span
                className="w-3 h-3 rounded-full border border-almanac-ink/30"
                style={{ backgroundColor: getColorHex(huangli.day_wuxing) }}
              />
              <span className="text-sm font-medium">
                {lang === "zh" ? `五行屬${wuxing}` : `Element: ${wuxing}`}
              </span>
            </div>
          </div>
          <span className="almanac-yiji-stamp yi" aria-hidden="true">
            {lang === "zh" ? "宜" : "✓"}
          </span>
        </div>

        <div className="almanac-divider mt-4 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-almanac-red mb-2">{t("lucky_colors")}</p>
            <div className="flex gap-4">
              {(huangli.lucky_colors || []).map((color, i) => (
                <div key={color} className="flex flex-col items-center gap-1">
                  <ColorPatternIcon color={getColorHex(color)} index={dayNum + i} size={36} />
                  <span className="text-xs text-almanac-ink/70">{color}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-almanac-ink/60 mb-2">{t("avoid_colors")}</p>
            <div className="flex gap-4">
              {(huangli.avoid_colors || []).map((color, i) => (
                <div key={color} className="flex flex-col items-center gap-1">
                  <span className="relative inline-block group">
                    <span className="block opacity-50 grayscale-[0.4]">
                      <ColorPatternIcon color={getColorHex(color)} index={dayNum + i + 3} size={36} />
                    </span>
                    <span className="absolute inset-0 flex items-center" aria-hidden="true">
                      <span className="w-full h-[2px] bg-almanac-red/80 rotate-45" />
                    </span>
                    <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] whitespace-normal bg-almanac-paper border border-almanac-red text-almanac-ink text-xs leading-relaxed px-2.5 py-1.5 shadow-[2px_2px_0_rgba(142,43,33,0.25)] opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-20">
                      {getAvoidReason(color, huangli.day_wuxing, lang)}
                    </span>
                  </span>
                  <span className="text-xs text-almanac-ink/50">{color}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Link to="/huangli" className="inline-block mt-4 text-sm text-almanac-red hover:text-almanac-red-deep underline font-medium">
          {t("view_full_guide")}
        </Link>
      </div>
    </div>
  );
}
