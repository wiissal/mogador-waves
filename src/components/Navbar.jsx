import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { Heart, Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import LiveClock from "./LiveClock";
import { NAV_LINKS } from "../data/navLinks";
import "./Navbar.css";

const EASE_CURTAIN = [0.76, 0, 0.24, 1];

const menuVariants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.5,
      ease: EASE_CURTAIN,
      delayChildren: 0.2,
      staggerChildren: 0.06,
    },
  },
  exit: {
    clipPath: "inset(0 0 100% 0)",
    transition: { duration: 0.4, ease: EASE_CURTAIN },
  },
};

const itemVariants = {
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function Navbar({ onOpenSpots }) {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setCompact(latest > 50);

    // Which section is under the navbar right now?
    const section = document
      .elementsFromPoint(window.innerWidth / 2, 40)
      .map((el) => el.closest("[data-theme]"))
      .find(Boolean);

    if (section?.dataset.theme) setTheme(section.dataset.theme);
    if (section?.id) setActiveId(section.id);
  });

  // While the menu is open: lock the page and close on Esc
  useEffect(() => {
    if (!menuOpen) return;

    function handleKey(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const classes = [
    "navbar",
    `navbar--${theme}`,
    compact ? "navbar--compact" : "",
    menuOpen ? "navbar--menu-open" : "",
  ].join(" ");

  return (
    <header className={classes}>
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

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className="navbar__mobile"
            aria-label="Mobile"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ul className="navbar__mobile-list">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <motion.li key={link.href} variants={itemVariants}>
                    <a
                      href={link.href}
                      className={`navbar__mobile-link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="navbar__mobile-number">0{i + 1}</span>
                      <span className="navbar__mobile-label">{link.label}</span>
                      <ArrowUpRight
                        className="navbar__mobile-arrow"
                        size={22}
                        strokeWidth={1.25}
                      />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div className="navbar__mobile-footer" variants={itemVariants}>
              <span>
                {"//"} <LiveClock />
              </span>
              <span>Essaouira, Morocco</span>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;