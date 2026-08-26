import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getStyleOptions, getShoeOptions } from "../data/quizOptions";

function getQuestions(quizAnswers) {
  return [
  {
    id: "gender",
    titleKey: "q_gender",
    type: "single",
    options: [
      { value: "女装", label_cn: "女装", label_en: "Womenswear" },
      { value: "男装", label_cn: "男装", label_en: "Menswear" },
      { value: "童装", label_cn: "童装", label_en: "Kidswear" }
    ]
  },
  {
    id: "age",
    titleKey: "q_age",
    type: "single",
    options: [
      { value: "3-12", label_cn: "3-12岁", label_en: "3-12 yrs" },
      { value: "13-17", label_cn: "13-17岁", label_en: "13-17 yrs" },
      { value: "18-25", label_cn: "18-25岁", label_en: "18-25 yrs" },
      { value: "26-35", label_cn: "26-35岁", label_en: "26-35 yrs" },
      { value: "36-45", label_cn: "36-45岁", label_en: "36-45 yrs" },
      { value: "46+", label_cn: "46岁以上", label_en: "46+ yrs" }
    ]
  },
  {
    id: "height",
    titleKey: "q1",
    type: "single",
    options: [
      { value: "150-155", label_cn: "150-155cm", label_en: "150-155cm" },
      { value: "156-160", label_cn: "156-160cm", label_en: "156-160cm" },
      { value: "161-165", label_cn: "161-165cm", label_en: "161-165cm" },
      { value: "166-170", label_cn: "166-170cm", label_en: "166-170cm" },
      { value: "171+", label_cn: "171cm以上", label_en: "171cm+" }
    ]
  },
  {
    id: "weight",
    titleKey: "q2",
    type: "single",
    options: [
      { value: "40-45", label_cn: "40-45kg", label_en: "40-45kg" },
      { value: "46-50", label_cn: "46-50kg", label_en: "46-50kg" },
      { value: "51-55", label_cn: "51-55kg", label_en: "51-55kg" },
      { value: "56-60", label_cn: "56-60kg", label_en: "56-60kg" },
      { value: "60kg+", label_cn: "60kg以上", label_en: "60kg+" }
    ]
  },
  {
    id: "styles",
    titleKey: "q3",
    type: "multi",
    options: getStyleOptions(quizAnswers.gender, quizAnswers.age)
  },
  {
    id: "scene",
    titleKey: "q4",
    type: "single",
    options: [
      { value: "职场", label_cn: "职场", label_en: "Workplace" },
      { value: "校园", label_cn: "校园", label_en: "Campus" },
      { value: "约会", label_cn: "约会", label_en: "Date" },
      { value: "户外旅行", label_cn: "户外旅行", label_en: "Outdoor Travel" },
      { value: "夜生活", label_cn: "夜生活", label_en: "Nightlife" }
    ]
  },
  {
    id: "shoe",
    titleKey: "q5",
    type: "single",
    options: getShoeOptions(quizAnswers.gender)
  },
  {
    id: "bodyType",
    titleKey: "q6",
    type: "single",
    options: [
      { value: "pear", label_cn: "梨形 · 肩窄腰细、臀腿丰满", label_en: "Pear · narrow shoulders, fuller hips" },
      { value: "apple", label_cn: "苹果型 · 四肢纤细、腰腹丰满", label_en: "Apple · slim limbs, fuller midsection" },
      { value: "hourglass", label_cn: "沙漏型 · 肩臀同宽、腰线明显", label_en: "Hourglass · balanced shoulders & hips, defined waist" },
      { value: "rectangle", label_cn: "H型 · 肩腰臀宽度接近", label_en: "Rectangle · shoulders, waist & hips aligned" },
      { value: "inverted_triangle", label_cn: "倒三角 · 肩宽臀窄", label_en: "Inverted Triangle · broad shoulders, narrow hips" }
    ]
  },
  {
    id: "colorSeason",
    titleKey: "q7",
    type: "single",
    options: [
      { value: "spring", label_cn: "春季型 · 暖皮浅发、五官明亮", label_en: "Spring · warm tone, light hair, bright features" },
      { value: "summer", label_cn: "夏季型 · 冷皮灰发、气质柔和", label_en: "Summer · cool tone, ash hair, soft features" },
      { value: "autumn", label_cn: "秋季型 · 暖皮深发、眼睛深棕", label_en: "Autumn · warm tone, dark hair, deep brown eyes" },
      { value: "winter", label_cn: "冬季型 · 冷皮深发、对比强烈", label_en: "Winter · cool tone, dark hair, high contrast" }
    ]
  },
  {
    id: "song",
    titleKey: "q_song",
    type: "text"
  }
  ];
}

export default function Quiz() {
  const { t, lang, quizAnswers, updateQuizAnswer } = useApp();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [songInput, setSongInput] = useState(quizAnswers.song || "");

  const questions = getQuestions(quizAnswers);
  const question = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;

  const goNext = () => {
    if (isLastStep) {
      navigate("/result");
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goPrev = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const handleSingleSelect = (value) => {
    updateQuizAnswer(question.id, value);
    setTimeout(() => {
      goNext();
    }, 200);
  };

  const handleMultiSelect = (value) => {
    const current = Array.isArray(quizAnswers.styles) ? quizAnswers.styles : [];
    if (current.includes(value)) {
      updateQuizAnswer("styles", current.filter((item) => item !== value));
      return;
    }
    if (current.length >= 2) {
      return;
    }
    updateQuizAnswer("styles", [...current, value]);
  };

  const isSelected = (value) => {
    if (question.type === "multi") {
      return (quizAnswers.styles || []).includes(value);
    }
    return quizAnswers[question.id] === value;
  };

  const handleSongSubmit = () => {
    updateQuizAnswer("song", songInput.trim());
    goNext();
  };

  const canGoNextMulti = question.type === "multi" && (quizAnswers.styles || []).length > 0;

  return (
    <div className="max-w-[600px] mx-auto px-4 py-10">
      <div className="w-full h-1.5 bg-border-soft rounded-full overflow-hidden mb-8">
        <div
          className="h-full bg-brand transition-all"
          style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
        />
      </div>

      <h2 className="font-display text-xl font-semibold text-text-primary mb-6 text-center">
        {t(question.titleKey)}
      </h2>

      <div className="flex flex-col gap-3">
        {(question.options || []).map((option) => {
          const label = lang === "zh" ? option.label_cn : option.label_en;
          const selected = isSelected(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                question.type === "multi" ? handleMultiSelect(option.value) : handleSingleSelect(option.value)
              }
              className={`relative text-left bg-card-white border rounded-xl px-4 py-3 transition-colors ${
                selected ? "border-brand bg-brand/5" : "border-border-soft hover:border-brand"
              }`}
            >
              {label}
              {selected && <span className="absolute top-2 right-3 text-brand">✓</span>}
            </button>
          );
        })}
      </div>

      {question.type === "text" && (
        <div className="mt-6 flex flex-col gap-3">
          <input
            type="text"
            value={songInput}
            onChange={(e) => setSongInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSongSubmit();
            }}
            placeholder={t("song_placeholder")}
            className="w-full bg-card-white border border-border-soft rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-brand transition-colors"
          />
          <button
            type="button"
            onClick={handleSongSubmit}
            className="w-full rounded-lg px-4 py-3 font-medium transition-colors bg-brand hover:bg-brand-hover text-white btn-press"
          >
            {t("view_result")}
          </button>
          <button
            type="button"
            onClick={goNext}
            className="w-full text-sm text-text-secondary hover:text-brand transition-colors"
          >
            {t("song_skip")}
          </button>
        </div>
      )}

      {question.type === "multi" && (
        <button
          type="button"
          disabled={!canGoNextMulti}
          onClick={goNext}
          className={`mt-6 w-full rounded-lg px-4 py-3 font-medium transition-colors ${
            canGoNextMulti
              ? "bg-brand hover:bg-brand-hover text-white btn-press"
              : "bg-border-soft text-text-secondary cursor-not-allowed"
          }`}
        >
          {t("next_btn")}
        </button>
      )}

      {currentStep > 0 && (
        <button
          type="button"
          onClick={goPrev}
          className="mt-4 w-full text-sm text-text-secondary hover:text-brand transition-colors"
        >
          {t("prev_btn")}
        </button>
      )}
    </div>
  );
}
