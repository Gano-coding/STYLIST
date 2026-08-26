import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { usePandaDrop, useLetterStagger } from "../hooks/usePandaDrop";
import TodayHuangliCard from "../components/TodayHuangliCard";
import StylistPanda from "../components/StylistPanda";
import MensCleanfitCard from "../components/MensCleanfitSection";
import { TopicGrid } from "../components/TopicSection";
import TopicCarousel from "../components/TopicCarousel";
import { getTodayHuangli } from "../utils/huangli";
import {
  fallbackHuangli,
  fallbackFashionWeekTopics,
  fallbackDesireCityTopics,
  fallbackConcertLookTopics,
  fallbackSilverHairTopics
} from "../data/fallback";
import { withBase } from "../utils/asset";
import pandaAvatar from "../assets/panda-avatar.webp";

export default function Home() {
  const { t, showToast } = useApp();
  const pandaDrop = usePandaDrop();
  const letterStagger = useLetterStagger();
  const navigate = useNavigate();
  const [huangliList, setHuangliList] = useState([]);

  useEffect(() => {
    let failed = false;

    fetch(withBase("/data/huangli.json"))
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setHuangliList)
      .catch(() => {
        failed = true;
        setHuangliList(fallbackHuangli);
      });

    setTimeout(() => {
      if (failed) showToast(t("load_error"));
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const todayHuangli = getTodayHuangli(huangliList);

  return (
    <div className="riso-paper">
      <section className="relative overflow-hidden min-h-[84vh] flex items-center justify-center px-4 py-16">
        {/* halftone texture */}
        <div className="absolute inset-0 riso-halftone opacity-40" aria-hidden="true" />

        {/* print registration marks */}
        <div aria-hidden="true" className="riso-regmark absolute left-4 top-4 md:left-8 md:top-8" />
        <div aria-hidden="true" className="riso-regmark absolute right-4 top-4 md:right-8 md:top-8" />
        <div aria-hidden="true" className="riso-regmark absolute left-4 bottom-4 md:left-8 md:bottom-8" />
        <div aria-hidden="true" className="riso-regmark absolute right-4 bottom-4 md:right-8 md:bottom-8" />

        {/* offset ink discs */}
        <div aria-hidden="true" className="absolute -left-16 top-16 w-52 h-52 md:w-72 md:h-72 rounded-full bg-riso-pink opacity-80" />
        <div aria-hidden="true" className="absolute -left-4 top-24 w-52 h-52 md:w-72 md:h-72 rounded-full bg-riso-yellow opacity-60" />
        <div aria-hidden="true" className="absolute -right-14 bottom-14 w-56 h-56 md:w-80 md:h-80 rounded-full bg-riso-blue opacity-70" />
        <div aria-hidden="true" className="absolute right-0 bottom-8 w-56 h-56 md:w-80 md:h-80 rounded-full bg-riso-teal opacity-70" />

        <div className="relative z-10 max-w-3xl flex flex-col items-center gap-6 text-center">
          {/* brand lockup: panda lying on the wordmark — orchestrated load sequence */}
          <div className="relative inline-block pt-20 md:pt-28">
            <motion.img
              src={pandaAvatar}
              alt="Stylist 小熊猫嘟嘟"
              initial={pandaDrop.initial}
              animate={pandaDrop.animate}
              transition={pandaDrop.transition}
              className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-2 w-24 md:w-36 rounded-full object-cover aspect-square border-4 border-card-white shadow-[4px_6px_0_rgba(34,30,70,0.25)] z-10"
            />
            <h1
              aria-label="Stylist"
              className="font-display text-7xl md:text-9xl font-black leading-none text-riso-navy riso-heading tracking-tight flex"
            >
              {"Stylist".split("").map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  initial={letterStagger.getInitial(i)}
                  animate={letterStagger.animate}
                  transition={letterStagger.getTransition(i)}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </h1>
          </div>

          <p className="text-base md:text-lg max-w-xl text-text-secondary">
            {t("hero_subtitle")}
          </p>

          <button
            type="button"
            onClick={() => navigate("/quiz")}
            className="btn-press btn-riso bg-brand hover:bg-brand-hover text-white font-semibold rounded-full px-8 py-4 text-base md:text-lg"
          >
            {t("start_btn")}
          </button>
        </div>
      </section>

      <div className="-mt-8 md:-mt-12 relative z-10 px-4">
        <TodayHuangliCard huangli={todayHuangli} />
      </div>

      <StylistPanda />

      <TopicCarousel
        interval={5000}
        slides={[
          <TopicGrid
            key="fashion_week"
            titleKey="fashion_week_title"
            subtitleKey="fashion_week_subtitle"
            items={fallbackFashionWeekTopics}
          />,
          <TopicGrid
            key="desire_city"
            titleKey="desire_city_title"
            subtitleKey="desire_city_subtitle"
            items={fallbackDesireCityTopics}
          />,
          <TopicGrid
            key="concert_look"
            titleKey="concert_look_title"
            subtitleKey="concert_look_subtitle"
            items={fallbackConcertLookTopics}
          />,
          <TopicGrid
            key="silver_hair"
            titleKey="silver_hair_title"
            subtitleKey="silver_hair_subtitle"
            items={fallbackSilverHairTopics}
          />,
          <MensCleanfitCard key="cleanfit" />
        ]}
      />

      {/* print colophon — zine imprint */}
      <div className="container-max px-4 pb-10">
        <div className="riso-colophon pt-3 flex flex-wrap items-center justify-between gap-2">
          <span>STYLIST PRESS · 孔版双色 RISOGRAPH 2C</span>
          <span>INK: FLUOR PINK / BLUE · PAPER: CREAM 120G</span>
          <span>EDITION №001 — 2026</span>
        </div>
      </div>
    </div>
  );
}
