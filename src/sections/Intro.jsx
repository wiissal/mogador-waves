import { useRef } from "react";
import { motion } from "motion/react";
import LiveClock from "../components/LiveClock";
import WaveText from "../components/WaveText";
import Logo from "../components/Logo";
import "./Intro.css";

const TEXT_DURATION = 3;

function Intro({ onPlay }) {
  const playRef = useRef(null);
  const videoRef = useRef(null);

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
      <p className="intro__brand">
        <Logo className="intro__brand-logo" mono />
        Mogador Waves
      </p>

      <div className="intro__headline">
        <WaveText
          className="intro__title"
          lines={["Where Wind", "and Waves Unite."]}
          duration={TEXT_DURATION}
        />

        <div className="intro__play-wrap">
          <motion.button
            ref={playRef}
            className="intro__play"
            aria-label="Play video"
            onClick={handlePlay}
            initial={{ scale: 0, y: 0 }}
            animate={{ scale: 1, y: [0, -8, 0] }}
            whileHover={{ scale: 1.08, transition: { duration: 0.3 } }}
            whileTap={{ scale: 0.95 }}
            transition={{
              scale: {
                type: "spring",
                bounce: 0.55,
                duration: 0.9,
                delay: TEXT_DURATION - 0.4,
              },
              y: {
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: TEXT_DURATION + 0.6,
              },
            }}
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
      </div>

      <div className="intro__footer">
        <span>
          {"//"} <LiveClock />
        </span>
        <span className="intro__since">
          <Logo className="intro__since-logo" mono />
          Riding since 2020
        </span>
        <span>{"//"} Essaouira, Morocco</span>
      </div>
    </section>
  );
}

export default Intro;
