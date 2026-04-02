import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSeatStore } from "../store/useSeatStore";

const YourBookings = () => {
  const bookings = useSeatStore((state) => state.bookings);
  const [selected, setSelected] = useState(null);

  if (bookings.length === 0) {
    return (
      <div className="bookings-empty">
        <div className="empty-icon">📭</div>
        <h2>No bookings yet</h2>
        <p>Book some tickets and they'll show up here!</p>
      </div>
    );
  }

  return (
    <div className="bookings-container">
      <h2 className="bookings-title">Your Bookings</h2>
      <div className="bento-grid">
        {bookings.map((booking, idx) => {
          const seatIds = booking.seats.map((s) => s.id).join(", ");
          const sizeClass =
            idx === 0
              ? "bento-wide"
              : idx % 3 === 0
              ? "bento-tall"
              : "";

          return (
            <div
              key={booking.id}
              className={`bento-card ${sizeClass}`}
              onClick={() => setSelected(booking)}
            >
              {booking.poster && (
                <img
                  className="bento-poster"
                  src={booking.poster}
                  alt={booking.eventName}
                />
              )}
              <div className="bento-overlay" />

              <div className="bento-content">
                <h3 className="bento-event-name">
                  {booking.eventName || `Booking #${booking.id}`}
                </h3>

                <div className="bento-details">
                  <div className="bento-detail">
                    <span className="bento-label">Cinema</span>
                    <span className="bento-value">{booking.cinema || "—"}</span>
                  </div>
                  <div className="bento-detail">
                    <span className="bento-label">Date</span>
                    <span className="bento-value">{booking.eventDate || "—"}</span>
                  </div>
                  <div className="bento-detail">
                    <span className="bento-label">Time</span>
                    <span className="bento-value">{booking.eventTime || "—"}</span>
                  </div>
                  <div className="bento-detail">
                    <span className="bento-label">Seats</span>
                    <span className="bento-value">{seatIds}</span>
                  </div>
                </div>

                <div className="bento-footer">
                  <span className="bento-seat-count">
                    {booking.seats.length} seat{booking.seats.length > 1 ? "s" : ""}
                  </span>
                  <span className="bento-price">₹{booking.total}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Ticket detail overlay ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="confirmation-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="ticket-card"
              initial={{ opacity: 0, scale: 0.6, y: 40 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              }}
              exit={{ opacity: 0, scale: 0.8, y: 20, transition: { duration: 0.2 } }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                className="ticket-close-btn"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ✕
              </button>

              {/* Poster header */}
              <div className="ticket-header">
                {selected.poster && (
                  <img
                    className="ticket-poster"
                    src={selected.poster}
                    alt={selected.eventName}
                  />
                )}
                <div className="ticket-header-overlay" />
                <h2 className="ticket-event-name">
                  {selected.eventName || "Event"}
                </h2>
              </div>

              {/* Notch */}
              <div className="ticket-notch">
                <div className="ticket-notch-dashes" />
              </div>

              {/* Details */}
              <div className="ticket-body">
                <div className="ticket-grid">
                  <div className="ticket-field">
                    <span className="ticket-field-label">Cinema</span>
                    <span className="ticket-field-value">{selected.cinema || "—"}</span>
                  </div>
                  <div className="ticket-field">
                    <span className="ticket-field-label">Date</span>
                    <span className="ticket-field-value">{selected.eventDate || "—"}</span>
                  </div>
                  <div className="ticket-field">
                    <span className="ticket-field-label">Show Time</span>
                    <span className="ticket-field-value ticket-field-bold">{selected.eventTime || "—"}</span>
                  </div>
                  <div className="ticket-field">
                    <span className="ticket-field-label">Price</span>
                    <span className="ticket-field-value ticket-field-accent">₹{selected.total}</span>
                  </div>
                  <div className="ticket-field ticket-field-full">
                    <span className="ticket-field-label">Seats</span>
                    <span className="ticket-field-value ticket-field-bold">
                      {selected.seats.map((s) => s.id).join(", ")}
                    </span>
                  </div>
                </div>

                {/* Barcode */}
                <div className="ticket-barcode">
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
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default YourBookings;
