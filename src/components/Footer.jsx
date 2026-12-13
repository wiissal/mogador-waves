import Logo from "./Logo";
import LiveClock from "./LiveClock";
import { BEYOND } from "../data/beyond";
import { NAV_LINKS } from "../data/navLinks";
import "./Footer.css";

const YEAR = new Date().getFullYear();

function Footer() {
  // Two copies of the list, so the loop has no visible gap
  const loop = [...BEYOND, ...BEYOND];

  return (
    <footer className="footer" data-theme="dark">
      <div className="footer__beyond">
        <p className="footer__label">{"//"} Beyond the waves</p>
        <h2 className="footer__title">There&apos;s more to Mogador</h2>
      </div>

      <div className="footer__marquee">
        <ul className="footer__track">
          {loop.map((item, i) => {
            const isCopy = i >= BEYOND.length;
            return (
              <li
                key={`${item.id}-${i}`}
                className="footer__card"
                aria-hidden={isCopy}
              >
                <img
                  className="footer__card-image"
                  src={item.image}
                  alt={isCopy ? "" : item.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="footer__card-title">{item.title}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="footer__main">
        <a href="#home" className="footer__brand" aria-label="Mogador Waves home">
          <Logo mono className="footer__logo" />
          Mogador Waves
        </a>

        <nav aria-label="Footer">
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__bottom">
        <span>
          {"//"} <LiveClock /> · Essaouira, Morocco
        </span>
        <span>Photos from Pexels and Unsplash</span>
        <span>
          © {YEAR} Mogador Waves · Demo project by Wissal
        </span>
      </div>
    </footer>
  );
}

export default Footer;