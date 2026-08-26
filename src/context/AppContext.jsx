import { createContext, useContext, useEffect, useRef, useState } from "react";
import Toast from "../components/Toast";
import { i18n } from "../utils/i18n";

const AppContext = createContext(null);

function getInitialLang() {
  const stored = localStorage.getItem("stylelens_lang");
  if (stored === "zh" || stored === "en") return stored;
  return navigator.language && navigator.language.startsWith("zh") ? "zh" : "en";
}

function getInitialRegion(lang) {
  const stored = localStorage.getItem("stylelens_region");
  if (stored === "cn" || stored === "global") return stored;
  return lang === "zh" ? "cn" : "global";
}

const initialQuizAnswers = {
  gender: "",
  age: "",
  height: "",
  weight: "",
  styles: [],
  scene: "",
  shoe: "",
  bodyType: "",
  colorSeason: "",
  song: ""
};

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);
  const [region, setRegionState] = useState(() => getInitialRegion(getInitialLang()));
  const [quizAnswers, setQuizAnswers] = useState(initialQuizAnswers);
  const [toast, setToast] = useState({ message: "", visible: false });
  const toastTimerRef = useRef(null);

  const setLang = (value) => {
    setLangState(value);
    localStorage.setItem("stylelens_lang", value);
  };

  const setRegion = (value) => {
    setRegionState(value);
    localStorage.setItem("stylelens_region", value);
  };

  const t = (key) => i18n[lang]?.[key] || key;

  const updateQuizAnswer = (field, value) => {
    setQuizAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const resetQuizAnswers = () => {
    setQuizAnswers(initialQuizAnswers);
  };

  const showToast = (message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, visible: true });
    toastTimerRef.current = setTimeout(() => {
      setToast({ message, visible: false });
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const value = {
    lang,
    setLang,
    region,
    setRegion,
    t,
    quizAnswers,
    setQuizAnswers,
    updateQuizAnswer,
    resetQuizAnswers,
    toast,
    showToast
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      <Toast message={toast.message} visible={toast.visible} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
