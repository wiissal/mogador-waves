import { useRef } from "react";
import { motion } from "motion/react";
import LiveClock from "../components/LiveClock";
import WaveText from "../components/WaveText";
import "./Intro.css";

const EASE_OUT = [0.22, 1, 0.36, 1];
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
      <p className="intro__brand">Mogador Waves</p>

      <div className="intro__headline">
        <WaveText
          className="intro__title"
          lines={["Where Wind", "and Waves Unite."]}
          duration={TEXT_DURATION}
        />

        <motion.button
          ref={playRef}
          className="intro__play"
          aria-label="Play video"
          onClick={handlePlay}
          style={{ y: "-50%" }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.08, transition: { duration: 0.3 } }}
          transition={{ duration: 0.8, delay: TEXT_DURATION - 0.4, ease: EASE_OUT }}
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