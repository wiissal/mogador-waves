import { useEffect, useRef } from "react";
import { motion, animate } from "motion/react";
import LiveClock from "../components/LiveClock";
import "./Intro.css";

const EASE_OUT = [0.22, 1, 0.36, 1];

function Intro({ onPlay }) {
  const playRef = useRef(null);
  const videoRef = useRef(null);
  const displacementRef = useRef(null);

  // Wave effect: distortion goes from strong (60) to none (0)
  useEffect(() => {
    const controls = animate(60, 0, {
      duration: 1.8,
      ease: EASE_OUT,
      onUpdate: (value) => {
        displacementRef.current?.setAttribute("scale", value);
      },
    });
    return () => controls.stop();
  }, []);

  function handlePlay() {
    const rect = playRef.current.getBoundingClientRect();
    onPlay({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      radius: rect.width / 2,
      startTime: videoRef.current.currentTime,
    });
  }

  return (
    <section className="intro">
      <svg className="intro__filters" aria-hidden="true">
        <filter id="wave-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.03"
            numOctaves="1"
            seed="3"
          />
          <feDisplacementMap ref={displacementRef} in="SourceGraphic" scale="60" />
        </filter>
      </svg>

      <p className="intro__brand">Mogador Waves</p>

      <div className="intro__headline">
        <motion.h1
          className="intro__title"
          initial={{ opacity: 0, rotateX: 25, color: "#8f887c" }}
          animate={{ opacity: 1, rotateX: 0, color: "#0b0b0b" }}
          transition={{ duration: 1.8, ease: EASE_OUT }}
        >
          Where Wind <br /> and Waves Unite.
        </motion.h1>

        <motion.button
          ref={playRef}
          className="intro__play"
          aria-label="Play video"
          onClick={handlePlay}
          style={{ y: "-50%" }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.8, delay: 1.2, ease: EASE_OUT }}
        >
          <video
            ref={videoRef}
            className="intro__play-video"
            src="/videos/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <span className="intro__play-icon" />
        </motion.button>
      </div>

      <div className="intro__footer">
        <span>{"//"} <LiveClock /></span>
        <span>Riding since 2020</span>
        <span>{"//"} Essaouira, Morocco</span>
      </div>
    </section>
  );
}

export default Intro;