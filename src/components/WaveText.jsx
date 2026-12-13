import { useEffect, useRef } from "react";
import { motion, animate, useReducedMotion } from "motion/react";
import "./WaveText.css";



function WaveText({ lines, duration = 3, className = "" }) {
  const reduceMotion = useReducedMotion();
  const lettersRef = useRef([]);

  // Where each line starts in the full list of letters
  const lineStarts = lines.map((_, i) => lines.slice(0, i).join("").length);

  useEffect(() => {
    // No wave for people who turned off animations
    if (reduceMotion) return;
    const controls = animate(0, 1, {
      duration,
      ease: "linear",
      onUpdate: (progress) => {
        const strength = Math.pow(1 - progress, 2); // wave calms down
        const phase = progress * Math.PI * 4; // wave keeps travelling

        lettersRef.current.forEach((letter, i) => {
          if (!letter) return;
          const wave = Math.sin(i * 0.45 + phase);
          const y = wave * 28 * strength;
          const scaleY = 1 + Math.cos(i * 0.45 + phase) * 0.25 * strength;
          const rotate = wave * 6 * strength;
          letter.style.transform = `translateY(${y}px) scaleY(${scaleY}) rotate(${rotate}deg)`;
        });
      },
    });

    return () => controls.stop();
  }, [duration, reduceMotion]);

  return (
    <motion.h1
      className={`wave-text ${className}`}
      aria-label={lines.join(" ")}
      initial={{ opacity: 0, rotate: -3, color: "#8c8579" }}
      animate={{ opacity: 1, rotate: 0, color: "#0f0f0f" }}
      transition={{
        duration,
        ease: [0.22, 1, 0.36, 1],
        opacity: { duration: 0.6 },
      }}
    >
      {lines.map((line, lineIndex) => (
        <span key={line} className="wave-text__line" aria-hidden="true">
          {[...line].map((char, charIndex) => {
            const index = lineStarts[lineIndex] + charIndex;
            return (
              <span
                key={charIndex}
                className="wave-text__letter"
                ref={(el) => (lettersRef.current[index] = el)}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </span>
      ))}
    </motion.h1>
  );
}

export default WaveText;
