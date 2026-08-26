import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";
import LanguageSwitcher from "./LanguageSwitcher";
import RegionSwitcher from "./RegionSwitcher";
import pandaLogo from "../assets/panda-avatar.webp";

const navItems = [
  { to: "/", key: "nav_home" },
  { to: "/quiz", key: "nav_quiz" },
  { to: "/huangli", key: "nav_huangli" },
  { to: "/shop", key: "nav_shop" },
  { to: "/xhs", key: "nav_xhs" },
  { to: "/lookbook", key: "nav_lookbook" }
];

export default function Navbar() {
  const { t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? "text-brand font-semibold" : "text-text-primary hover:text-brand transition-colors";

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-card-white/90 backdrop-blur-md border-b border-border-soft">
      <div className="container-max flex items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2">
          <img src={pandaLogo} alt="Stylist" className="w-8 h-8 rounded-full object-cover" />
          <span className="font-mono font-bold text-xl text-brand tracking-tight">Stylist</span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <RegionSwitcher />
        </div>

        <button
          type="button"
          className="md:hidden text-text-primary"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-card-white border-t border-border-soft px-4 py-3 flex flex-col gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {t(item.key)}
            </NavLink>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <LanguageSwitcher />
            <RegionSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
