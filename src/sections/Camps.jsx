import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CAMPS } from "../data/camps";
import BookingModal from "../components/BookingModal";

import "./Camps.css";

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function Camps() {
    const [bookingCamp, setBookingCamp] = useState(null);

  return (
    <section className="camps" id="camps" data-theme="light">
      <p className="camps__label">{"//"} Camps</p>

      <div className="camps__intro">
        <motion.h2
          className="camps__title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Where to stay
        </motion.h2>

        <motion.p
          className="camps__text"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
        >
          Surf houses and camps close to the best spots, so you wake up,
          check the wind and walk straight to the water.
        </motion.p>
      </div>

      <ul className="camps__list">
        {CAMPS.map((camp, i) => (
          <motion.li
            key={camp.id}
            className="camps__card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.12 }}
          >
            <div className="camps__image-wrap">
              <img className="camps__image" src={camp.image} alt={camp.alt} />
            </div>

            <div className="camps__card-top">
              <h3 className="camps__name">{camp.name}</h3>
              <span className="camps__price">{camp.price}</span>
            </div>
            <p className="camps__location">{camp.location}</p>

            <ul className="camps__features">
              {camp.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <button
              type="button"
              className="camps__book"
              onClick={() => setBookingCamp(camp)}
            >
              Book a stay <ArrowUpRight size={16} strokeWidth={1.5} />
            </button>
          </motion.li>
        ))}
      </ul>
            <BookingModal camp={bookingCamp} onClose={() => setBookingCamp(null)} />

    </section>
  );
}

export default Camps;