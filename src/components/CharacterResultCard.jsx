import { useApp } from "../context/AppContext";

function renderStars(score) {
  const filledCount = score >= 80 ? 5 : score >= 60 ? 4 : score >= 40 ? 3 : score >= 20 ? 2 : 1;
  return "★★★★★".slice(0, filledCount) + "☆☆☆☆☆".slice(0, 5 - filledCount);
}

export default function CharacterResultCard({ character, isMain }) {
  const { lang, t } = useApp();
  const name = lang === "zh" ? character.name_cn : character.name_en;
  const show = lang === "zh" ? character.show_cn : character.show_en;
  const description = lang === "zh" ? character.description_cn : character.description_en;
  const humor = lang === "zh" ? character.humor_cn : character.humor_en;

  if (isMain) {
    return (
      <div className="rounded-xl card-shadow card-interactive bg-card-white overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/3 aspect-[3/4]">
          <img src={character.image} alt={name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 p-6 flex flex-col gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-text-primary">{name}</h2>
            <p className="text-text-secondary text-sm">{show}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-brand font-semibold">
              {t("match_rate")} {character.score}%
            </span>
            <span className="text-accent">{renderStars(character.score)}</span>
          </div>
          <p className="text-text-primary text-sm leading-relaxed">{description}</p>
          {humor && (
            <p className="text-xs text-accent bg-accent/10 rounded-lg px-3 py-2 inline-flex items-start gap-1 w-fit">
              <span>😂</span>
              <span>{humor}</span>
            </p>
          )}
          <button
            type="button"
            onClick={() => console.log("share result", character.id)}
            className="self-start bg-brand hover:bg-brand-hover text-white rounded-lg px-4 py-2 text-sm transition-colors btn-press"
          >
            {t("share_result")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl card-shadow card-interactive bg-card-white p-3 flex items-center gap-3">
      <img src={character.image} alt={name} className="w-16 h-20 object-cover rounded-lg" />
      <div className="flex flex-col">
        <span className="font-medium text-sm">{name}</span>
        <span className="text-xs text-text-secondary">{show}</span>
      </div>
    </div>
  );
}
