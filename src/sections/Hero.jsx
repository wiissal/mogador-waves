import { useRef } from "react";
import { motion, useSpring, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import HeroLetters from "../components/HeroLetters";
import "./Hero.css";

const SPRING = { stiffness: 110, damping: 16, mass: 0.7 };

// Big enough to cover any screen, even if the window is resized later
const FULL_RADIUS = Math.hypot(window.screen.width, window.screen.height) * 1.2;

function Hero({  reveal, revealing, onRevealDone  }) {
  const reduceMotion = useReducedMotion();
  const ctaWrapRef = useRef(null);
  const ctaX = useSpring(0, SPRING);
  const ctaY = useSpring(0, SPRING);
    const { x, y, radius, startTime } = reveal;


  function handleMouseMove(e) {
      if (reduceMotion) return; // the ring stays in place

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
     <motion.section
      className={`hero ${revealing ? "hero--revealing" : ""}`}
      id="home"
      data-theme="dark"
      initial={{ clipPath: `circle(${radius}px at ${x}px ${y}px)` }}
      animate={{ clipPath: `circle(${FULL_RADIUS}px at ${x}px ${y}px)` }}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onRevealDone}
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
       
      />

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
    </motion.section>
  );
}

export default Hero;
