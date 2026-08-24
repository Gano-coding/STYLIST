import { useApp } from "../context/AppContext";
import Tag from "./Tag";
import EmptyState from "./EmptyState";

function GeneratedCover({ item, onDelete, onView }) {
  const { t, lang } = useApp();
  const title = (lang === "zh" ? item.title_cn : item.title_en) || item.title_en || item.title_cn || "";
  const subtitle = (lang === "zh" ? item.subtitle_cn : item.subtitle_en) || "";

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onView(item);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onView(item)}
      onKeyDown={handleKeyDown}
      aria-label={`${t("view_zine")}: ${title}`}
      className="relative rounded-xl card-shadow card-interactive bg-card-white overflow-hidden flex flex-col cursor-pointer"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(item.id);
        }}
        aria-label={t("delete")}
        className="absolute top-2 right-2 z-10 w-6 h-6 flex items-center justify-center rounded-full bg-card-white/90 text-text-secondary hover:text-brand card-shadow"
      >
        ×
      </button>
      <span className="absolute top-2 left-2 z-10 bg-accent text-white text-[10px] tracking-widest px-2 py-0.5 rounded-full">
        {t("zine_badge")}
      </span>
      {item.coverImage ? (
        <img src={item.coverImage} alt={title} className="w-full aspect-square object-cover" />
      ) : (
        <div className="w-full aspect-square flex items-center justify-center bg-riso-paper font-display text-4xl text-brand">
          {title.slice(0, 1)}
        </div>
      )}
      <div className="p-2.5 border-t-2 border-riso-navy/80">
        <p className="text-xs font-medium line-clamp-1">{title}</p>
        {subtitle && <p className="text-[10px] text-text-secondary line-clamp-1 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

export default function LookbookGallery({ items, onDelete, onView }) {
  const { t } = useApp();

  if (!Array.isArray(items) || items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) =>
        item.kind === "generated" ? (
          <GeneratedCover key={item.id} item={item} onDelete={onDelete} onView={onView} />
        ) : (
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
        )
      )}
    </div>
  );
}
