import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import AlmanacCard from "../components/AlmanacCard";
import LookbookModal from "../components/LookbookModal";
import { getColorHex, getTodayHuangli } from "../utils/huangli";
import { buildHuangliLookbook, saveLookbookItem } from "../utils/lookbookGenerator";
import { fallbackHuangli, fallbackProducts } from "../data/fallback";
import { withBase } from "../utils/asset";

export default function Huangli() {
  const { t, lang, showToast } = useApp();
  const [huangliList, setHuangliList] = useState([]);
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [zine, setZine] = useState(null);
  const [zineSaved, setZineSaved] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(withBase("/data/huangli.json")).then((res) => (res.ok ? res.json() : Promise.reject())),
      fetch(withBase("/data/products.json")).then((res) => (res.ok ? res.json() : Promise.reject()))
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

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-8">
      {today && <AlmanacCard today={today} />}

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
