import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import LookbookMagazine from "./LookbookMagazine";

/**
 * 画报弹窗：backdrop 点击 / Esc 关闭，打开时锁定背景滚动。
 * onSave 传入时显示「保存到我的穿搭库」按钮。
 */
export default function LookbookModal({ lookbook, onClose, onSave, saved }) {
  const { t } = useApp();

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

  if (!lookbook) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("view_zine")}
        className="msg-enter w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <LookbookMagazine lookbook={lookbook} />
        <div className="sticky bottom-0 mt-3 flex gap-3 justify-center bg-bg-base/95 backdrop-blur-sm rounded-xl p-3 border border-border-soft">
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              disabled={saved}
              className="bg-brand hover:bg-brand-hover text-white rounded-lg px-6 py-2.5 text-sm font-medium transition-colors btn-press"
            >
              {saved ? t("saved_to_lookbook") : t("save_to_lookbook")}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="border border-border-soft rounded-lg px-6 py-2.5 text-sm text-text-primary hover:border-brand transition-colors"
          >
            {t("close")}
          </button>
        </div>
      </div>
    </div>
  );
}
