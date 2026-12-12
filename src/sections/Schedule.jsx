import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import LiveClock from "../components/LiveClock";
import { EVENTS } from "../data/events";
import "./Schedule.css";

const EASE = [0.76, 0, 0.24, 1];

const cardVariants = {
  enter: (dir) => ({ y: dir > 0 ? "70%" : "-70%", opacity: 0, scale: 0.9 }),
  center: { y: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ y: dir > 0 ? "-70%" : "70%", opacity: 0, scale: 0.9 }),
};

const textVariants = {
  enter: (dir) => ({ y: dir > 0 ? 50 : -50, opacity: 0 }),
  center: { y: 0, opacity: 1 },
  exit: (dir) => ({ y: dir > 0 ? -50 : 50, opacity: 0 }),
};

function Schedule() {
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
      Math.floor(progress * EVENTS.length),
    );
    setSlide((prev) =>
      prev[0] === nextIndex ? prev : [nextIndex, nextIndex > prev[0] ? 1 : -1],
    );
  });

  // Download all event photos in advance, so switching is instant
  useEffect(() => {
    EVENTS.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);
  
  const event = EVENTS[index];
  const prev = EVENTS[index - 1];
  const next = EVENTS[index + 1];

  return (
    <section
      ref={sectionRef}
      className="schedule"
      id="schedule"
      style={{ height: `${100 + (EVENTS.length - 1) * 45}svh` }}
    >
      <div className="schedule__sticky">
        {prev && (
          <img
            className="schedule__peek schedule__peek--prev"
            src={prev.image}
            alt=""
          />
        )}
        {next && (
          <img
            className="schedule__peek schedule__peek--next"
            src={next.image}
            alt=""
          />
        )}

        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={event.id}
            className="schedule__card"
            src={event.image}
            alt={event.alt}
            custom={direction}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.9, ease: EASE }}
          />
        </AnimatePresence>

        <AnimatePresence initial={false} custom={direction}>
          <motion.dl
            key={`meta-${event.id}`}
            className="schedule__meta"
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div>
              <dt>Location</dt>
              <dd>{event.location}</dd>
            </div>
            <div>
              <dt>Dates</dt>
              <dd>{event.dates}</dd>
            </div>
          </motion.dl>
        </AnimatePresence>

        <AnimatePresence initial={false} custom={direction}>
          <motion.h2
            key={`title-${event.id}`}
            className="schedule__title"
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
          >
            <span>{event.title[0]}</span>
            <span>{event.title[1]}</span>
          </motion.h2>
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
