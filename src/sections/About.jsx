import { motion } from "motion/react";
import { SPOTS } from "../data/spots";
import { ArrowUpRight } from "lucide-react";
import "./About.css";

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function mapsUrl(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place}, Morocco`,
  )}`;
}

function About() {
  return (
    <section className="about" id="about" data-theme="light">
      <p className="about__label">{"//"} About</p>

      <div className="about__intro">
        <motion.h2
          className="about__title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Surfing the Wind City of Africa
        </motion.h2>

        <motion.div
          className="about__text"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
        >
          <p>
            Essaouira, the old Mogador, sits on Morocco&apos;s Atlantic coast,
            where the trade winds blow for most of the year. That steady wind is
            why riders call it the Wind City of Africa.
          </p>
          <p>
            When the wind drops, the swell takes over. Within half an hour of
            the medina you&apos;ll find beach breaks for first lessons, empty
            bays and real waves for advanced riders.
          </p>
        </motion.div>
      </div>

      <ul className="about__spots">
        {SPOTS.map((spot, i) => (
          <motion.li
            key={spot.id}
            className="about__spot"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
          >
            <span className="about__spot-number">0{i + 1}</span>
            <h3 className="about__spot-name">{spot.name}</h3>
            <p className="about__spot-tag">{spot.tag}</p>
            <p className="about__spot-text">{spot.text}</p>
            <a
              className="about__spot-link"
              href={mapsUrl(spot.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on map <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

export default About;
