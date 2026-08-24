import { useEffect, useState } from "react";
import localforage from "localforage";
import { useApp } from "../context/AppContext";
import StylistChat from "../components/StylistChat";
import LookbookGallery from "../components/LookbookGallery";
import LookbookModal from "../components/LookbookModal";
import { buildUploadsLookbook, saveLookbookItem, LOOKBOOK_STORAGE_KEY } from "../utils/lookbookGenerator";

export default function Lookbook() {
  const { t, showToast } = useApp();
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [zine, setZine] = useState(null);
  const [zineSaved, setZineSaved] = useState(false);
  const [viewItem, setViewItem] = useState(null);

  useEffect(() => {
    localforage.getItem(LOOKBOOK_STORAGE_KEY).then((stored) => {
      setItems(Array.isArray(stored) ? stored : []);
      setLoaded(true);
    });
  }, []);

  const handleDelete = (id) => {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
    localforage.setItem(LOOKBOOK_STORAGE_KEY, nextItems);
    if (viewItem?.id === id) setViewItem(null);
  };

  const handleChatSave = (item) => {
    setItems((prev) => [item, ...prev]);
  };

  const handleChatUpdate = (updated) => {
    setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  const handleGenerate = () => {
    if (!items.some((item) => item.image)) {
      showToast(t("need_uploads"));
      return;
    }
    setZine(buildUploadsLookbook({ items }));
    setZineSaved(false);
  };

  if (!loaded) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">{t("loading")}</div>;
  }

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-8">
      <section className="riso-card rounded-2xl overflow-hidden max-w-2xl mx-auto w-full">
        <div className="px-4 pt-4 pb-1 bg-card-white">
          <h3 className="font-display font-semibold text-lg text-text-primary">{t("lookbook_chat_title")}</h3>
          <p className="text-xs text-text-secondary mt-0.5">{t("lookbook_chat_hint")}</p>
        </div>
        <StylistChat variant="embedded" onSaveItem={handleChatSave} onUpdateItem={handleChatUpdate} />
      </section>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleGenerate}
          className="bg-accent text-white rounded-lg px-6 py-3 font-medium transition-colors btn-press hover:bg-accent/90"
        >
          {t("generate_from_uploads")}
        </button>
      </div>

      <LookbookGallery items={items} onDelete={handleDelete} onView={setViewItem} />
      <p className="text-center text-xs text-text-secondary">{t("local_only")}</p>

      {zine && (
        <LookbookModal
          lookbook={zine}
          saved={zineSaved}
          onClose={() => setZine(null)}
          onSave={async () => {
            const next = await saveLookbookItem(zine);
            setItems(next);
            setZineSaved(true);
            showToast(t("saved_to_lookbook"));
          }}
        />
      )}

      {viewItem && (
        <LookbookModal lookbook={viewItem} onClose={() => setViewItem(null)} />
      )}
    </div>
  );
}
