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
  return (
    <header className="navbar">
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