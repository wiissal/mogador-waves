import { useRef } from "react";
import { motion, useSpring } from "motion/react";
import { ArrowDown } from "lucide-react";
import HeroLetters from "../components/HeroLetters";
import "./Hero.css";

const SPRING = { stiffness: 110, damping: 16, mass: 0.7 };

function Hero({ startTime = 0, onVideoReady }) {
  const ctaWrapRef = useRef(null);
  const ctaX = useSpring(0, SPRING);
  const ctaY = useSpring(0, SPRING);

  function handleMouseMove(e) {
    // Resting point = centre of the wrapper (it never moves)
    const rest = ctaWrapRef.current.getBoundingClientRect();
    const restX = rest.left + rest.width / 2;
    const restY = rest.top + rest.height / 2;

    ctaX.set(e.clientX - restX);
    ctaY.set(e.clientY - restY);
  }

  function handleMouseLeave() {
    ctaX.set(0);
    ctaY.set(0);
  }

  return (
    <section
      className="hero"
      id="home"
      data-theme="dark"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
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
        onSeeked= {()=> onVideoReady?.()}
      />

      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <HeroLetters />

      <a href="#about" className="hero__down" aria-label="Scroll to About">
        <ArrowDown size={26} strokeWidth={1.25} />
      </a>

      <p className="hero__tagline hero__tagline--top">
        Bringing the wind to your coast!
      </p>

      <p className="hero__tagline hero__tagline--bottom">
        Your gateway to Atlantic adventure
      </p>

      <div className="hero__cta-wrap" ref={ctaWrapRef}>
        <motion.a
          href="#schedule"
          className="hero__cta"
          style={{ x: ctaX, y: ctaY }}
          whileTap={{ scale: 0.92 }}
        >
          Get started
        </motion.a>
      </div>
    </section>
  );
}

export default Hero;
