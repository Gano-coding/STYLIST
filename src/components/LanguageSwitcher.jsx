import { useApp } from "../context/AppContext";

export default function LanguageSwitcher() {
  const { lang, setLang } = useApp();

  const toggleLang = () => {
    setLang(lang === "zh" ? "en" : "zh");
  };

  return (
    <button
      type="button"
      onClick={toggleLang}
      className="text-sm font-medium text-text-primary border border-border-soft rounded-full px-3 py-1 hover:border-brand transition-colors"
    >
      {lang === "zh" ? "中/EN" : "EN/中"}
    </button>
  );
}
