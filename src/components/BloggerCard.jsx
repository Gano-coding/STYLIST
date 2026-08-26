import { useApp } from "../context/AppContext";
import Tag from "./Tag";
import pandaAvatar from "../assets/panda-avatar.webp";

export default function BloggerCard({ blogger }) {
  const { lang } = useApp();
  const nickname = lang === "zh" ? blogger.nickname_cn : blogger.nickname_en;
  const styleTags = lang === "zh" ? blogger.style_tags_cn : blogger.style_tags_en;

  return (
    <div className="rounded-xl card-shadow card-interactive bg-card-white p-4 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <img src={blogger.avatar || pandaAvatar} alt={nickname} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-medium text-sm">{nickname}</p>
          <p className="text-xs text-text-secondary">
            {blogger.height}cm / {blogger.weight}kg
          </p>
        </div>
        {typeof blogger.score === "number" && (
          <span className="ml-auto text-brand text-sm font-semibold">{blogger.score}%</span>
        )}
      </div>
      <div className="flex flex-wrap gap-1">
        {(styleTags || []).map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
      {Array.isArray(blogger.notes) && blogger.notes.length > 0 && (
        <div className="flex gap-2">
          {blogger.notes.slice(0, 3).map((note, idx) => (
            <img
              key={idx}
              src={note.image || pandaAvatar}
              alt=""
              className="w-14 h-14 rounded-lg object-cover border border-border-soft"
            />
          ))}
        </div>
      )}
    </div>
  );
}
