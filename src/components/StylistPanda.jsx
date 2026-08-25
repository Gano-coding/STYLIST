import { useState } from "react";
import { useApp } from "../context/AppContext";
import StylistChat from "./StylistChat";
import pandaStylist from "../assets/panda-avatar.webp";

export default function StylistPanda() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <section className="container-max px-4 py-12 flex flex-col items-center text-center">
      <div className="riso-card relative rounded-2xl px-6 py-8 md:px-12 md:py-10 flex flex-col items-center max-w-2xl w-full">
        <div className="relative">
          <img
            src={pandaStylist}
            alt={t("stylist_name")}
            className="w-44 h-44 md:w-64 md:h-64 object-cover rounded-full border-4 border-riso-pink drop-shadow-[8px_8px_0_rgba(43,75,215,0.55)]"
          />
          <span className="absolute top-0 right-0 md:-right-6 bg-riso-pink text-white text-xs font-mono font-bold px-3 py-1 border-2 border-riso-navy rotate-6">
            AI Stylist
          </span>
        </div>

        <h2 className="font-youyuan text-4xl md:text-5xl text-riso-navy riso-shadow-text mt-5">
          {t("stylist_name")}
        </h2>
        <p className="text-text-secondary text-sm mt-1">{t("stylist_title")}</p>
        <p className="text-text-primary text-sm md:text-base mt-3 max-w-md">{t("stylist_greeting")}</p>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-press btn-riso mt-6 bg-brand hover:bg-brand-hover text-white rounded-full px-7 py-3 font-semibold"
        >
          {t("stylist_cta")}
        </button>
      </div>

      <StylistChat open={open} onClose={() => setOpen(false)} />
    </section>
  );
}