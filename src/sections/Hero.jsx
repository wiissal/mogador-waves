import "./Hero.css";
import { ArrowDown } from "lucide-react";

function Hero({ startTime = 0 }) {
  return (
    <section className="hero" id="home">
      <video
        className="hero__video"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = startTime;
        }}
      />
      <div className="hero__grid" aria-hidden="true" />
      <a href="#about" className="hero__down" aria-label="Scroll to About">
        <ArrowDown size={26} strokeWidth={1.25} />
      </a>

      <p className="hero__tagline hero__tagline--top">
        Bringing the wind to your coast!
      </p>

      <p className="hero__tagline hero__tagline--bottom">
        Your gateway to Atlantic adventure
      </p>

      <div className="hero__cta-wrap">
        <a href="#schedule" className="hero__cta">
          Get started
        </a>
      </div>
    </section>
  );
}

export default Hero;
