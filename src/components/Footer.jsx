import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-bg-dark text-white py-8">
      <div className="container-max px-4 flex flex-col items-center gap-2 text-center text-sm text-white/80">
        <p>{t("disclaimer")}</p>
        <p>{t("affiliate_disclosure")}</p>
        <Link to="/privacy" className="underline hover:text-accent transition-colors">
          {t("privacy_policy")}
        </Link>
        <p className="mt-2 text-white/60">© 2026 Stylist</p>
      </div>
    </footer>
  );
}
