import { useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import Tag from "./Tag";

const STYLE_OPTIONS = [
  { value: "通勤", label_cn: "通勤", label_en: "Office" },
  { value: "法式", label_cn: "法式", label_en: "French" },
  { value: "美式休闲", label_cn: "美式休闲", label_en: "American Casual" },
  { value: "复古", label_cn: "复古", label_en: "Vintage" },
  { value: "极简", label_cn: "极简", label_en: "Minimalist" },
  { value: "甜美", label_cn: "甜美", label_en: "Sweet" },
  { value: "辣妹", label_cn: "辣妹", label_en: "Trendy" },
  { value: "运动", label_cn: "运动", label_en: "Sporty" }
];

const MAX_DIMENSION = 1000;
const MAX_SIZE_BYTES = 500 * 1024;

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("image load failed"));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width >= height) {
            height = Math.round((height / width) * MAX_DIMENSION);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width / height) * MAX_DIMENSION);
            height = MAX_DIMENSION;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.8;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);
        while (dataUrl.length * 0.75 > MAX_SIZE_BYTES && quality > 0.3) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function UploadLookbook({ onSave }) {
  const { t, lang } = useApp();
  const fileInputRef = useRef(null);
  const [imageDataUrl, setImageDataUrl] = useState(null);
  const [link, setLink] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImage(file);
      setImageDataUrl(dataUrl);
    } catch {
      setImageDataUrl(null);
    }
  };

  const addTag = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (tags.includes(trimmed)) return;
    setTags((prev) => [...prev, trimmed]);
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const parts = tagInput.split(",").map((s) => s.trim()).filter(Boolean);
      parts.forEach((part) => addTag(part));
      setTagInput("");
    }
  };

  const removeTag = (value) => {
    setTags((prev) => prev.filter((tag) => tag !== value));
  };

  const handleSave = () => {
    if (!imageDataUrl && !link.trim() && tags.length === 0) return;
    onSave({
      image: imageDataUrl || null,
      link: link.trim() || null,
      tags
    });
    setImageDataUrl(null);
    setLink("");
    setTags([]);
    setTagInput("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="border-2 border-dashed border-border-soft rounded-xl p-6 bg-card-white">
      <h3 className="font-display font-semibold text-lg text-text-primary mb-1">{t("upload_title")}</h3>
      <p className="text-xs text-text-secondary mb-4">{t("upload_hint")}</p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="w-full rounded-lg border border-border-soft px-4 py-3 text-sm text-text-secondary hover:border-brand transition-colors"
      >
        {imageDataUrl ? (
          <img src={imageDataUrl} alt="" className="mx-auto max-h-40 rounded-lg object-cover" />
        ) : (
          t("upload_title")
        )}
      </button>

      <input
        type="text"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder={lang === "zh" ? "粘贴图片或穿搭链接" : "Paste an image or outfit link"}
        className="w-full mt-4 rounded-lg border border-border-soft px-3 py-2 text-sm focus:outline-none focus:border-brand"
      />

      <div className="mt-4">
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleTagInputKeyDown}
          placeholder={lang === "zh" ? "输入标签，按 Enter 添加" : "Type a tag and press Enter"}
          className="w-full rounded-lg border border-border-soft px-3 py-2 text-sm focus:outline-none focus:border-brand"
        />
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 bg-accent/10 text-accent text-xs px-2 py-1 rounded-full"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="text-accent hover:text-brand"
                  aria-label={t("delete")}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2 mt-3">
          {STYLE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => addTag(option.value)}
              className="text-xs border border-border-soft rounded-full px-3 py-1 text-text-secondary hover:border-brand hover:text-brand transition-colors"
            >
              {lang === "zh" ? option.label_cn : option.label_en}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="w-full mt-5 bg-brand hover:bg-brand-hover text-white rounded-lg px-4 py-3 font-medium transition-colors btn-press"
      >
        {t("save_to_lookbook")}
      </button>
    </div>
  );
}
