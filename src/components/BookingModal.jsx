import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import "./BookingModal.css";

const TODAY = new Date().toISOString().split("T")[0];

function BookingForm({ camp, onClose }) {
  // "idle" | "sending" | "success"
  const [status, setStatus] = useState("idle");
  const [dateError, setDateError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // Dates are "YYYY-MM-DD" strings, so comparing them as text works
    if (data.get("checkOut") <= data.get("checkIn")) {
      setDateError("Check-out must be after check-in.");
      return;
    }
    setDateError("");
    setStatus("sending");

    // Demo mode: simulate the request instead of sending real data
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="booking__done">
        <h2 id="booking-title" className="booking__title">
          Request sent
        </h2>
        <p className="booking__text">
          Thanks! Your request for {camp.name} looks good.
        </p>
        <p className="booking__note">
          This is a demo site, so no booking was actually sent.
        </p>
        <button type="button" className="booking__submit" onClick={onClose}>
          Close
        </button>
      </div>
    );
  }

  return (
    <form className="booking__form" onSubmit={handleSubmit}>
      <p className="booking__label">{"//"} Book a stay</p>
      <h2 id="booking-title" className="booking__title">
        {camp.name}
      </h2>
      <p className="booking__text">
        {camp.location} · {camp.price}
      </p>

      <label className="booking__field">
        Full name
        <input name="name" type="text" required autoComplete="name" />
      </label>

      <label className="booking__field">
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>

      <div className="booking__row">
        <label className="booking__field">
          Check-in
          <input name="checkIn" type="date" min={TODAY} required />
        </label>
        <label className="booking__field">
          Check-out
          <input name="checkOut" type="date" min={TODAY} required />
        </label>
        <label className="booking__field">
          Guests
          <select name="guests" defaultValue="1">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="booking__field">
        Message (optional)
        <textarea name="message" rows="3" />
      </label>

      {dateError && <p className="booking__error">{dateError}</p>}

      <button
        type="submit"
        className="booking__submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}

function BookingModal({ camp, onClose }) {
  const open = camp !== null;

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

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="booking"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="booking__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="booking__close"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            <BookingForm camp={camp} onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default BookingModal;