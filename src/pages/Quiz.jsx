import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const questions = [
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
    options: [
      { value: "通勤", label_cn: "通勤", label_en: "Office" },
      { value: "法式", label_cn: "法式", label_en: "French" },
      { value: "美式休闲", label_cn: "美式休闲", label_en: "American Casual" },
      { value: "复古", label_cn: "复古", label_en: "Vintage" },
      { value: "极简", label_cn: "极简", label_en: "Minimalist" },
      { value: "甜美", label_cn: "甜美", label_en: "Sweet" },
      { value: "辣妹", label_cn: "辣妹", label_en: "Trendy" },
      { value: "运动", label_cn: "运动", label_en: "Sporty" }
    ]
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
    options: [
      { value: "高跟鞋", label_cn: "高跟鞋", label_en: "Heels" },
      { value: "运动鞋", label_cn: "运动鞋", label_en: "Sneakers" },
      { value: "马丁靴", label_cn: "马丁靴", label_en: "Combat Boots" },
      { value: "玛丽珍鞋", label_cn: "玛丽珍鞋", label_en: "Mary Janes" },
      { value: "乐福鞋", label_cn: "乐福鞋", label_en: "Loafers" }
    ]
  }
];

export default function Quiz() {
  const { t, lang, quizAnswers, updateQuizAnswer } = useApp();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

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
        {question.options.map((option) => {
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
