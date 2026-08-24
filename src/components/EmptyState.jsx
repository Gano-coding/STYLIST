import { useApp } from "../context/AppContext";

export default function EmptyState() {
  const { t } = useApp();
  return (
    <div className="flex items-center justify-center py-12 text-text-secondary text-sm">
      {t("empty")}
    </div>
  );
}
