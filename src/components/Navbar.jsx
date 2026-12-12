import { useState } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";
import { Heart, User } from "lucide-react";
import Logo from "./Logo";
import "./Navbar.css";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
  { label: "Camps", href: "#camps" },
];

function Navbar() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [theme, setTheme] = useState("dark");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setCompact(latest > 50);

    // Which section is under the navbar right now?
    const section = document
      .elementsFromPoint(window.innerWidth / 2, 40)
      .map((el) => el.closest("section"))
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
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="navbar__link">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="navbar__icons">
        <button type="button" aria-label="Favourites">
          <Heart size={20} strokeWidth={1.5} />
        </button>
        <button type="button" aria-label="Account">
          <User size={20} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;