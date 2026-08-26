import { useApp } from "../context/AppContext";
import Tag from "./Tag";
import pandaAvatar from "../assets/panda-avatar.webp";

export default function StarCard({ star }) {
  const { lang } = useApp();
  const name = lang === "zh" ? star.name_cn : star.name_en;
  const styleTags = lang === "zh" ? star.style_tags_cn : star.style_tags_en;

  return (
    <div className="flex-shrink-0 w-40 snap-start rounded-xl card-shadow card-interactive bg-card-white p-3 flex flex-col items-center gap-2">
      <img src={star.avatar || pandaAvatar} alt={name} className="w-20 h-20 rounded-full object-cover" />
      <span className="font-medium text-sm text-center">{name}</span>
      <div className="flex flex-wrap gap-1 justify-center">
        {(styleTags || []).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
    </div>
  );
}
