import { useApp } from "../context/AppContext";

export default function MagazineCard({ magazine }) {
  const { lang } = useApp();
  const name = lang === "zh" ? magazine.magazine_cn : magazine.magazine_en;
  const season = lang === "zh" ? magazine.season_cn : magazine.season_en;

  return (
    <a
      href={magazine.source_url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0 w-40 rounded-xl card-shadow card-interactive overflow-hidden bg-card-white block"
    >
      <img src={magazine.image} alt={name} className="w-full h-40 object-cover" />
      <div className="p-2">
        <p className="text-xs font-medium">{name}</p>
        <p className="text-xs text-text-secondary">
          {magazine.year} {season}
        </p>
      </div>
    </a>
  );
}
