import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  REF_WIDTH,
  REF_HEIGHT,
  FONT_SIZE,
  HERO_WORD,
  LETTER_SLOTS,
} from "../data/heroLetters";
import "./HeroLetters.css";

const ROWS = 5;
const CLIP_ROWS = [1, 2, 3, 4];
const NARROW_BOOST = 1.25;

function HeroLetters() {
  const svgRef = useRef(null);
  const [size, setSize] = useState(null);

  // Keep track of the real size of the hero
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, []);

  const scaleX = size ? size.width / REF_WIDTH : 1;
  const scaleY = size ? size.height / REF_HEIGHT : 1;
  const rowHeight = size ? size.height / ROWS : 0;

  return (
    <svg ref={svgRef} className="hero-letters" aria-hidden="true">
      {size && (
        <>
          <defs>
            {CLIP_ROWS.map((row) => (
              <clipPath key={row} id={`hero-row-${row}`}>
                <rect
                  x="0"
                  y={row * rowHeight}
                  width={size.width}
                  height={rowHeight}
                />
              </clipPath>
            ))}
          </defs>

          {LETTER_SLOTS.map((slot, i) => (
            <g key={i} clipPath={`url(#hero-row-${slot.row})`}>
              <motion.g
                initial={{ y: slot.from * rowHeight }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.1,
                  ease: [0.2, 0.8, 0.2, 1],
                  delay: 1 + i * 0.07,
                }}
              >
                <text
                  className="hero-letters__letter"
                  x={slot.x * scaleX}
                  y={slot.y * scaleY}
                  style={{
                    fontSize:
                      FONT_SIZE * Math.min(scaleY, scaleX * NARROW_BOOST),
                  }}
                >
                  {HERO_WORD[i]}
                </text>
              </motion.g>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export default HeroLetters;
