import { useApp } from "../context/AppContext";
import Tag from "./Tag";
import EmptyState from "./EmptyState";

export default function LookbookGallery({ items, onDelete }) {
  const { t } = useApp();

  if (!Array.isArray(items) || items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <div key={item.id} className="relative rounded-xl card-shadow card-interactive bg-card-white overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={() => onDelete(item.id)}
            aria-label={t("delete")}
            className="absolute top-2 right-2 z-10 w-6 h-6 flex items-center justify-center rounded-full bg-card-white/90 text-text-secondary hover:text-brand card-shadow"
          >
            ×
          </button>
          {item.image ? (
            <img src={item.image} alt="" className="w-full aspect-square object-cover" />
          ) : item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full aspect-square flex flex-col items-center justify-center gap-2 bg-bg-base px-2 text-center"
            >
              <span className="text-2xl">🔗</span>
              <span className="text-xs text-text-secondary truncate max-w-full">{item.link}</span>
            </a>
          ) : (
            <div className="w-full aspect-square flex items-center justify-center bg-bg-base text-text-secondary text-xs">
              {t("empty")}
            </div>
          )}
          {Array.isArray(item.tags) && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 p-2">
              {item.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
