import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import StarCard from "./StarCard";
import BloggerCard from "./BloggerCard";
import CharacterResultCard from "./CharacterResultCard";
import EmptyState from "./EmptyState";
import {
  fallbackStars,
  fallbackBloggers,
  fallbackCharacters,
  fallbackLocals,
} from "../data/fallback";
import { withBase, fixAssetPaths } from "../utils/asset";

const TABS = [
  { key: "star", i18n: "tab_star" },
  { key: "blogger", i18n: "tab_blogger" },
  { key: "local", i18n: "tab_local" },
  { key: "character", i18n: "tab_character" },
];

const SOURCES = {
  star: { url: "/data/stars.json", fallback: fallbackStars },
  blogger: { url: "/data/bloggers.json", fallback: fallbackBloggers },
  local: { url: "/data/locals.json", fallback: fallbackLocals },
  character: { url: "/data/characters.json", fallback: fallbackCharacters },
};

function fetchWithFallback(url, fallback) {
  return fetch(withBase(url))
    .then((res) => (res.ok ? res.json() : Promise.reject()))
    .then(fixAssetPaths)
    .catch(() => fallback);
}

export default function SimilarTaSection({ compact = false }) {
  const { t, showToast } = useApp();
  const [activeTab, setActiveTab] = useState("star");
  const [data, setData] = useState({ star: [], blogger: [], local: [], character: [] });

  useEffect(() => {
    let failed = false;
    const entries = Object.entries(SOURCES);

    Promise.all(
      entries.map(([key, { url, fallback }]) =>
        fetchWithFallback(url, fallback).then((list) => {
          if (list === fallback) failed = true;
          return [key, list];
        })
      )
    ).then((pairs) => setData(Object.fromEntries(pairs)));

    setTimeout(() => {
      if (failed) showToast(t("load_error"));
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderContent = () => {
    const list = data[activeTab];
    if (!list || list.length === 0) return <EmptyState />;

    if (activeTab === "blogger") {
      return (
        <div className="flex gap-4 overflow-x-auto snap-x pb-2">
          {list.map((blogger) => (
            <div key={blogger.id} className="flex-shrink-0 w-72 snap-start">
              <BloggerCard blogger={blogger} />
            </div>
          ))}
        </div>
      );
    }

    if (activeTab === "character") {
      return (
        <div className="flex gap-4 overflow-x-auto snap-x pb-2">
          {list.map((character) => (
            <div key={character.id} className="flex-shrink-0 w-64 snap-start">
              <CharacterResultCard character={character} />
            </div>
          ))}
        </div>
      );
    }

    // 明星 / 素人（同一卡片版式）
    return (
      <div className="flex gap-4 overflow-x-auto snap-x pb-2">
        {list.map((person) => (
          <StarCard key={person.id} star={person} />
        ))}
      </div>
    );
  };

  return (
    <section className={compact ? "" : "container-max px-4 py-12"}>
      {!compact && (
        <h2 className="font-display text-2xl font-bold text-riso-navy riso-shadow-text mb-6 inline-block">
          {t("similar_ta_title")}
        </h2>
      )}

      <div className={`flex gap-2 flex-wrap ${compact ? "mb-4" : "mb-6"}`} role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`btn-press px-4 py-2 rounded-full text-sm font-medium border-2 transition-colors ${
              activeTab === tab.key
                ? "bg-riso-navy text-card-white border-riso-navy"
                : "bg-card-white text-text-secondary border-border-soft hover:border-riso-navy/40"
            }`}
          >
            {t(tab.i18n)}
          </button>
        ))}
      </div>

      {renderContent()}
    </section>
  );
}
