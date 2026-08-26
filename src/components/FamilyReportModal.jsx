import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { filterProductsByDemo, recommendProducts } from "../utils/productFilter";
import { getStyleOptions } from "../data/quizOptions";
import ProductCard from "./ProductCard";
import Tag from "./Tag";

const ROLE_PRESETS = [
  { key: "dad", labelKey: "role_dad", gender: "男装", defaultAge: "46+" },
  { key: "mom", labelKey: "role_mom", gender: "女装", defaultAge: "46+" },
  { key: "bestie", labelKey: "role_bestie", gender: "女装", defaultAge: "18-25" },
  { key: "boyfriend", labelKey: "role_boyfriend", gender: "男装", defaultAge: "18-25" }
];

const AGE_OPTIONS = [
  { value: "3-12", label_cn: "3-12岁", label_en: "3-12 yrs" },
  { value: "13-17", label_cn: "13-17岁", label_en: "13-17 yrs" },
  { value: "18-25", label_cn: "18-25岁", label_en: "18-25 yrs" },
  { value: "26-35", label_cn: "26-35岁", label_en: "26-35 yrs" },
  { value: "36-45", label_cn: "36-45岁", label_en: "36-45 yrs" },
  { value: "46+", label_cn: "46岁以上", label_en: "46+ yrs" }
];

let memberSeq = 0;
const makeMemberId = () => `member_${Date.now().toString(36)}_${memberSeq++}`;

function getMemberProducts(member, products) {
  const demoProducts = filterProductsByDemo(products, { gender: member.gender, ageGroup: member.age });
  let recs = recommendProducts([member.style], demoProducts, 4);
  if (recs.length < 4) {
    const pickedIds = new Set(recs.map((p) => p.id));
    const restPool = products.filter((p) => !pickedIds.has(p.id));
    recs = [...recs, ...recommendProducts([member.style], restPool, 4 - recs.length)];
  }
  return recs;
}

/**
 * 家庭穿搭报告弹窗：快速添加家庭成员（角色预设性别），
 * 每人填年龄 + 风格偏好（简化版 2 问），生成各自的推荐单品报告。
 */
export default function FamilyReportModal({ products, onClose }) {
  const { t, lang } = useApp();
  const [members, setMembers] = useState([]);
  const [report, setReport] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const addMember = (preset) => {
    setMembers((prev) => [
      ...prev,
      {
        id: makeMemberId(),
        presetKey: preset.key,
        labelKey: preset.labelKey,
        gender: preset.gender,
        age: preset.defaultAge,
        style: ""
      }
    ]);
    setReport(null);
  };

  const removeMember = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setReport(null);
  };

  const updateMember = (id, field, value) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
    setReport(null);
  };

  const canGenerate = members.length > 0 && members.every((m) => m.age && m.style);

  const generateReport = () => {
    if (!canGenerate) return;
    setReport(
      members.map((member) => ({
        ...member,
        products: getMemberProducts(member, products)
      }))
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("family_report_title")}
        className="msg-enter w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-card-white p-5 md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display font-semibold text-xl text-text-primary mb-1">
          {t("family_report_title")}
        </h2>
        <p className="text-xs text-text-secondary mb-4">{t("family_report_hint")}</p>

        <p className="text-sm font-medium text-text-primary mb-2">{t("family_quick_add")}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {ROLE_PRESETS.map((preset) => (
            <button
              key={preset.key}
              type="button"
              onClick={() => addMember(preset)}
              className="border border-border-soft rounded-full px-4 py-1.5 text-sm text-text-primary hover:border-brand hover:text-brand transition-colors btn-press"
            >
              + {t(preset.labelKey)}
            </button>
          ))}
        </div>

        {members.length === 0 ? (
          <p className="text-sm text-text-secondary text-center py-6">{t("family_empty")}</p>
        ) : (
          <div className="flex flex-col gap-4 mb-5">
            {members.map((member) => (
              <div key={member.id} className="relative border border-border-soft rounded-lg p-4">
                <button
                  type="button"
                  onClick={() => removeMember(member.id)}
                  aria-label={t("delete")}
                  className="absolute top-2 right-2 text-text-secondary hover:text-almanac-red transition-colors text-sm"
                >
                  ✕
                </button>
                <p className="font-medium text-sm text-text-primary mb-3">{t(member.labelKey)}</p>

                <p className="text-xs text-text-secondary mb-1.5">{t("family_q_age")}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {AGE_OPTIONS.map((opt) => {
                    const label = lang === "zh" ? opt.label_cn : opt.label_en;
                    const selected = member.age === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateMember(member.id, "age", opt.value)}
                        className={`text-xs rounded-full px-3 py-1 border transition-colors ${
                          selected ? "border-brand bg-brand/5 text-brand" : "border-border-soft text-text-secondary hover:border-brand"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-text-secondary mb-1.5">{t("family_q_style")}</p>
                <div className="flex flex-wrap gap-2">
                  {getStyleOptions(member.gender, member.age).map((opt) => {
                    const label = lang === "zh" ? opt.label_cn : opt.label_en;
                    const selected = member.style === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateMember(member.id, "style", opt.value)}
                        className={`text-xs rounded-full px-3 py-1 border transition-colors ${
                          selected ? "border-brand bg-brand/5 text-brand" : "border-border-soft text-text-secondary hover:border-brand"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3 justify-center mb-6">
          <button
            type="button"
            onClick={generateReport}
            disabled={!canGenerate}
            className={`rounded-lg px-6 py-2.5 text-sm font-medium transition-colors btn-press ${
              canGenerate
                ? "bg-brand hover:bg-brand-hover text-white"
                : "bg-border-soft text-text-secondary cursor-not-allowed"
            }`}
          >
            {t("family_generate_btn")}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="border border-border-soft rounded-lg px-6 py-2.5 text-sm text-text-primary hover:border-brand transition-colors"
          >
            {t("close")}
          </button>
        </div>

        {report && (
          <div className="flex flex-col gap-6 border-t border-border-soft pt-5">
            {report.map((member) => (
              <div key={member.id}>
                <h3 className="font-display font-semibold text-base text-text-primary mb-3">
                  {t(member.labelKey)}
                  <span className="ml-2 text-xs text-text-secondary font-normal">
                    {(lang === "zh"
                      ? AGE_OPTIONS.find((o) => o.value === member.age)?.label_cn
                      : AGE_OPTIONS.find((o) => o.value === member.age)?.label_en) || member.age}
                  </span>
                  <span className="ml-2"><Tag label={member.style} /></span>
                </h3>
                {member.products.length === 0 ? (
                  <p className="text-xs text-text-secondary">{t("empty")}</p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {member.products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
