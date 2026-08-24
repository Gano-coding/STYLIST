import { useEffect, useState } from "react";
import localforage from "localforage";
import { useApp } from "../context/AppContext";
import UploadLookbook from "../components/UploadLookbook";
import LookbookGallery from "../components/LookbookGallery";

const STORAGE_KEY = "stylelens_lookbook_items";

export default function Lookbook() {
  const { t } = useApp();
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    localforage.getItem(STORAGE_KEY).then((stored) => {
      setItems(Array.isArray(stored) ? stored : []);
      setLoaded(true);
    });
  }, []);

  const handleSave = (newItemData) => {
    const newItem = {
      id: Date.now().toString(),
      ...newItemData,
      createdAt: Date.now()
    };
    const nextItems = [newItem, ...items];
    setItems(nextItems);
    localforage.setItem(STORAGE_KEY, nextItems);
  };

  const handleDelete = (id) => {
    const nextItems = items.filter((item) => item.id !== id);
    setItems(nextItems);
    localforage.setItem(STORAGE_KEY, nextItems);
  };

  if (!loaded) {
    return <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">{t("loading")}</div>;
  }

  return (
    <div className="container-max px-4 py-10 flex flex-col gap-8">
      <UploadLookbook onSave={handleSave} />
      <LookbookGallery items={items} onDelete={handleDelete} />
      <p className="text-center text-xs text-text-secondary">{t("local_only")}</p>
    </div>
  );
}
