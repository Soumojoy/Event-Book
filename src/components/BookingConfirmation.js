import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const modal = {
  hidden: { opacity: 0, scale: 0.6, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
  exit: { opacity: 0, scale: 0.8, y: 20, transition: { duration: 0.2 } },
};

const checkmark = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { delay: 0.3, duration: 0.5, ease: "easeOut" },
  },
};

const circle = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 200, damping: 15 },
  },
};

const stagger = {
  hidden: { opacity: 0, y: 12 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.45 + i * 0.08, duration: 0.35, ease: "easeOut" },
  }),
};

const BookingConfirmation = ({ booking, onClose }) => {
  const navigate = useNavigate();
  if (!booking) return null;

  const seatIds = booking.seats.map((s) => s.id).join(", ");

  const handleDone = () => {
    onClose();
    navigate("/bookings");
  };

  return (
    <AnimatePresence>
      <motion.div
        className="confirmation-backdrop"
        variants={backdrop}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      >
        <motion.div
          className="ticket-card"
          variants={modal}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── Ticket top: poster + title ── */}
          <div className="ticket-header">
            {booking.poster && (
              <img
                className="ticket-poster"
                src={booking.poster}
                alt={booking.eventName}
              />
            )}
            <div className="ticket-header-overlay" />
            {/* Animated checkmark badge */}
            <motion.div className="ticket-badge" variants={circle}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <motion.circle
                  cx="24"
                  cy="24"
                  r="22"
                  stroke="#fff"
                  strokeWidth="3"
                  fill="rgba(34,197,94,0.9)"
                  variants={circle}
                />
                <motion.path
                  d="M14 24L21 31L34 17"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  variants={checkmark}
                />
              </svg>
            </motion.div>
            <motion.h2
              className="ticket-event-name"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              {booking.eventName || "Event"}
            </motion.h2>
          </div>

          {/* ── Ticket notch (circular cutouts via CSS gradient) ── */}
          <div className="ticket-notch">
            <div className="ticket-notch-dashes" />
          </div>

          {/* ── Ticket body: details grid ── */}
          <div className="ticket-body">
            <motion.div
              className="ticket-grid"
              initial="hidden"
              animate="visible"
            >
              <motion.div className="ticket-field" custom={0} variants={stagger}>
                <span className="ticket-field-label">Cinema</span>
                <span className="ticket-field-value">{booking.cinema || "—"}</span>
              </motion.div>
              <motion.div className="ticket-field" custom={1} variants={stagger}>
                <span className="ticket-field-label">Date</span>
                <span className="ticket-field-value">{booking.eventDate || "—"}</span>
              </motion.div>
              <motion.div className="ticket-field" custom={2} variants={stagger}>
                <span className="ticket-field-label">Show Time</span>
                <span className="ticket-field-value ticket-field-bold">{booking.eventTime || "—"}</span>
              </motion.div>
              <motion.div className="ticket-field" custom={3} variants={stagger}>
                <span className="ticket-field-label">Price</span>
                <span className="ticket-field-value ticket-field-accent">₹{booking.total}</span>
              </motion.div>
              <motion.div className="ticket-field ticket-field-full" custom={4} variants={stagger}>
                <span className="ticket-field-label">Seats</span>
                <span className="ticket-field-value ticket-field-bold">{seatIds}</span>
              </motion.div>
            </motion.div>

            {/* ── Barcode ── */}
            <motion.div
              className="ticket-barcode"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <svg className="ticket-barcode-svg" viewBox="0 0 200 50" preserveAspectRatio="none">
                {Array.from({ length: 40 }).map((_, i) => {
                  const w = i % 3 === 0 ? 3 : i % 2 === 0 ? 2 : 1;
                  return (
                    <rect
                      key={i}
                      x={i * 5}
                      y="0"
                      width={w}
                      height="50"
                      fill="var(--text)"
                      opacity={0.75}
                    />
                  );
                })}
              </svg>
              <span className="ticket-barcode-text">Show this barcode to the gatekeeper</span>
            </motion.div>
          </div>

          {/* ── View bookings link ── */}
          <motion.button
            className="ticket-done-btn"
            onClick={handleDone}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            View Your Bookings →
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BookingConfirmation;
