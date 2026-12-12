import { useRef } from "react";
import { motion } from "motion/react";
import "./VideoReveal.css";

function VideoReveal({ origin, onComplete }) {
  const videoRef = useRef(null);
  const { x, y, radius, startTime } = origin;
  const fullRadius = Math.hypot(window.innerWidth, window.innerHeight);

  return (
    <motion.div
      className="video-reveal"
      initial={{ clipPath: `circle(${radius}px at ${x}px ${y}px)` }}
      animate={{ clipPath: `circle(${fullRadius}px at ${x}px ${y}px)` }}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => onComplete(videoRef.current.currentTime)}
    >
      <video
      ref={videoRef}
        className="video-reveal__video"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = startTime;
        }}
      />
    </motion.div>
  );
}

export default VideoReveal;
