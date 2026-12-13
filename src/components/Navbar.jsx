import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { useScroll, useMotionValueEvent } from "motion/react";
import { NAV_LINKS } from "../data/navLinks";
import Logo from "./Logo";
import "./Navbar.css";

function Navbar({ onOpenSpots }) {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setCompact(latest > 50);

    // Which section is under the navbar right now?
    const section = document
      .elementsFromPoint(window.innerWidth / 2, 40)
      .map((el) => el.closest("[data-theme]"))
      .find(Boolean);

    if (section?.dataset.theme) {
      setTheme(section.dataset.theme);
    }
  });

  return (
    <header
      className={`navbar navbar--${theme} ${compact ? "navbar--compact" : ""}`}
    >
      <a href="#home" className="navbar__logo" aria-label="Mogador Waves home">
        <Logo mono className="navbar__logo-icon" />
      </a>

      <nav className="navbar__links" aria-label="Main">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="navbar__link">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="navbar__icons">
        <button
          type="button"
          aria-label="Riders' favourite spots"
          onClick={onOpenSpots}
        >
          <Heart size={20} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          className="navbar__menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={22} strokeWidth={1.5} />
          ) : (
            <Menu size={22} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="navbar__mobile" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
