import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import LiveClock from "../components/LiveClock";
import { EVENTS } from "../data/events";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./Schedule.css";

const EASE = [0.76, 0, 0.24, 1];
const CARD_STEP = 140; // distance between cards, in % of a card's height

const textVariants = {
  enter: (dir) => ({ y: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { y: 0, opacity: 1 },
  exit: (dir) => ({ y: dir > 0 ? -40 : 40, opacity: 0 }),
};

function Schedule() {
  const isMobile = useMediaQuery("(max-width: 768px)");
// On phones the cards are far apart, so the neighbours stay off screen
const cardStep = isMobile ? 260 : CARD_STEP;
  const sectionRef = useRef(null);
  // [current event, direction: 1 = going down, -1 = going up]
  const [[index, direction], setSlide] = useState([0, 1]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.min(
      EVENTS.length - 1,
      Math.floor(progress * EVENTS.length)
    );
    setSlide((prev) =>
      prev[0] === nextIndex ? prev : [nextIndex, nextIndex > prev[0] ? 1 : -1]
    );
  });

  const event = EVENTS[index];

  return (
    <section
      ref={sectionRef}
      className="schedule"
      id="schedule"
      data-theme="dark"
      style={{ height: `${100 + (EVENTS.length - 1) * 45}svh` }}
    >
      <div className="schedule__sticky">
        {/* All cards in one vertical strip */}
        {EVENTS.map((item, i) => {
          const offset = i - index;
          const isActive = offset === 0;
          const isNeighbour = Math.abs(offset) === 1;

          return (
            <motion.img
              key={item.id}
              className="schedule__card"
              src={item.image}
              alt={isActive ? item.alt : ""}
              initial={false}
              animate={{
                y: `${offset * cardStep}%`,
                scale: isActive ? 1 : 0.94,
                opacity: isActive ? 1 : isNeighbour ? 0.35 : 0,
              }}
              transition={{ duration: 0.8, ease: EASE }}
              style={{ zIndex: isActive ? 1 : 0 }}
            />
          );
        })}

        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={event.id}
            className="schedule__info"
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: EASE }}
          >
            <dl className="schedule__meta">
              <div>
                <dt>Location</dt>
                <dd>{event.location}</dd>
              </div>
              <div>
                <dt>Dates</dt>
                <dd>{event.dates}</dd>
              </div>
            </dl>

            <h2 className="schedule__title">
              <span>{event.title[0]}</span>
              <span>{event.title[1]}</span>
            </h2>
          </motion.div>
        </AnimatePresence>

        <a href="#camps" className="schedule__join">
          Join the group
        </a>

        <ol className="schedule__progress" aria-label="Events">
          {EVENTS.map((item, i) => (
            <li key={item.id} className={i === index ? "is-active" : ""} />
          ))}
        </ol>

        <div className="schedule__footer">
          <span>
            {"//"} <LiveClock />
          </span>
          <span>{"//"} Essaouira, Morocco</span>
        </div>
      </div>
    </section>
  );
}

export default Schedule;