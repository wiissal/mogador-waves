import { useState } from "react";
import  { motion, useScroll, useMotionValueEvent } from "motion/react";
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
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const scrollingDown = latest > previous;

    setHidden(scrollingDown && latest > 200);
    setCompact(latest > 50);
  });

  return (
      <motion.header
      className={`navbar ${compact ? "navbar--compact" : ""}`}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
    </motion.header>
  );
}

export default Navbar;