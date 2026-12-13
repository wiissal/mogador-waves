import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { TOP_SPOTS } from "../data/topSpots";
import { mapsUrl } from "../utils/maps";
import "./SpotsOverlay.css";

function SpotsOverlay({ open, onClose }) {
  // While open: close on Esc, and stop the page behind from scrolling
  useEffect(() => {
    if (!open) return;

    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="spots-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spots-title"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="spots-overlay__header">
            <div>
              <p className="spots-overlay__label">
                {"//"} Riders&apos; favourites
              </p>
              <h2 id="spots-title" className="spots-overlay__title">
                Top surf spots in Morocco
              </h2>
            </div>
            <button
              type="button"
              className="spots-overlay__close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </header>

          <ol className="spots-overlay__list">
            {TOP_SPOTS.map((spot, i) => (
              <li key={spot.id} className="spots-overlay__card">
                <div className="spots-overlay__image-wrap">
                  <img
                    className="spots-overlay__image"
                    src={spot.image}
                    alt={spot.alt}
                  />
                  <span className="spots-overlay__rank">0{i + 1}</span>
                </div>
                <h3 className="spots-overlay__name">{spot.name}</h3>
                <p className="spots-overlay__region">{spot.region}</p>
                <p className="spots-overlay__tag">{spot.tag}</p>
                <p className="spots-overlay__season">
                  Best season: {spot.season}
                </p>
                <a
                  className="spots-overlay__link"
                  href={mapsUrl(`${spot.name}, ${spot.region}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on map <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ol>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SpotsOverlay;
