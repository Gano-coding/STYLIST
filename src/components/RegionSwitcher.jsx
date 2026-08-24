import { useApp } from "../context/AppContext";

export default function RegionSwitcher() {
  const { region, setRegion } = useApp();

  const toggleRegion = () => {
    setRegion(region === "cn" ? "global" : "cn");
  };

  return (
    <button
      type="button"
      onClick={toggleRegion}
      className="text-sm font-medium text-text-primary border border-border-soft rounded-full px-3 py-1 hover:border-brand transition-colors flex items-center gap-1"
    >
      <span>🌍</span>
      <span>{region === "cn" ? "CN" : "Global"}</span>
    </button>
  );
}
