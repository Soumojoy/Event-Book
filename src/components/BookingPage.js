import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SeatGrid from "./SeatGrid";
import CartPanel from "./CartPanel";
import BookingConfirmation from "./BookingConfirmation";
import { useSeatStore } from "../store/useSeatStore";
import mockEvents from "../data/mockEvents";

const BookingPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const event = mockEvents.find((e) => e.id === Number(eventId));

  const startTimerCheck = useSeatStore((s) => s.startTimerCheck);
  const startConcurrencySimulation = useSeatStore(
    (s) => s.startConcurrencySimulation
  );
  const loadSeats = useSeatStore((s) => s.loadSeats);
  const error = useSeatStore((s) => s.error);
  const bookings = useSeatStore((s) => s.bookings);

  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const prevBookingsLen = useRef(bookings.length);

  useEffect(() => {
    if (bookings.length > prevBookingsLen.current) {
      setConfirmedBooking(bookings[bookings.length - 1]);
    }
    prevBookingsLen.current = bookings.length;
  }, [bookings]);

  useEffect(() => {
    if (event) {
      loadSeats(event.type);
    }
  }, [event, loadSeats]);

  useEffect(() => {
    const timerId = startTimerCheck();
    const concurrencyId = startConcurrencySimulation();
    return () => {
      clearInterval(timerId);
      clearInterval(concurrencyId);
    };
  }, [startTimerCheck, startConcurrencySimulation]);

  if (!event) {
    return (
      <div className="booking-not-found">
        <span className="not-found-icon">🎬</span>
        <h2>Event not found</h2>
        <p>The event you're looking for doesn't exist.</p>
        <button className="back-home-btn" onClick={() => navigate("/")}>
          ← Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="booking-page">
      {/* Error toast */}
      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}

      {/* Event details header */}
      <div className="booking-event-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>
        <div className="booking-event-info">
          <div className="booking-event-poster">
            <img src={event.poster} alt={event.title} />
          </div>
          <div className="booking-event-details">
            <h2 className="booking-event-title">{event.title}</h2>
            <div className="booking-event-meta">
              <span className="booking-event-genre">{event.genre}</span>
              <span className="meta-dot">•</span>
              <span>{event.language}</span>
              <span className="meta-dot">•</span>
              <span>{event.certification}</span>
              {event.format !== "2D" && event.format !== "Live" && (
                <>
                  <span className="meta-dot">•</span>
                  <span className="format-tag">{event.format}</span>
                </>
              )}
            </div>
            <div className="booking-event-venue">
              <span className="venue-icon">📍</span>
              <span>{event.cinema}</span>
              <span className="meta-dot">•</span>
              <span>{event.date}</span>
              <span className="meta-dot">•</span>
              <span>{event.time}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Seat grid with screen */}
      <SeatGrid />

      {/* Legend */}
      <div className="legend">
        <div className="legend-item">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <path d="M8 6C8 4.89543 8.89543 4 10 4H22C23.1046 4 24 4.89543 24 6V18H8V6Z" stroke="var(--seat-available)" strokeWidth="1.8"/>
            <path d="M6 18C6 16.8954 6.89543 16 8 16H24C25.1046 16 26 16.8954 26 18V22C26 23.1046 25.1046 24 24 24H8C6.89543 24 6 23.1046 6 22V18Z" stroke="var(--seat-available)" strokeWidth="1.8"/>
          </svg>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <path d="M8 6C8 4.89543 8.89543 4 10 4H22C23.1046 4 24 4.89543 24 6V18H8V6Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8"/>
            <path d="M6 18C6 16.8954 6.89543 16 8 16H24C25.1046 16 26 16.8954 26 18V22C26 23.1046 25.1046 24 24 24H8C6.89543 24 6 23.1046 6 22V18Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8"/>
          </svg>
          <span>VIP</span>
        </div>
        <div className="legend-item">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <path d="M8 6C8 4.89543 8.89543 4 10 4H22C23.1046 4 24 4.89543 24 6V18H8V6Z" fill="var(--seat-sold-fill)" stroke="var(--seat-sold-stroke)" strokeWidth="1.8"/>
            <path d="M6 18C6 16.8954 6.89543 16 8 16H24C25.1046 16 26 16.8954 26 18V22C26 23.1046 25.1046 24 24 24H8C6.89543 24 6 23.1046 6 22V18Z" fill="var(--seat-sold-fill)" stroke="var(--seat-sold-stroke)" strokeWidth="1.8"/>
          </svg>
          <span>Sold Out</span>
        </div>
        <div className="legend-item">
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <path d="M8 6C8 4.89543 8.89543 4 10 4H22C23.1046 4 24 4.89543 24 6V18H8V6Z" fill="var(--accent)" stroke="var(--accent)" strokeWidth="1.8"/>
            <path d="M6 18C6 16.8954 6.89543 16 8 16H24C25.1046 16 26 16.8954 26 18V22C26 23.1046 25.1046 24 24 24H8C6.89543 24 6 23.1046 6 22V18Z" fill="var(--accent)" stroke="var(--accent)" strokeWidth="1.8"/>
          </svg>
          <span>Selected</span>
        </div>
      </div>

      {/* Bottom cart bar */}
      <CartPanel event={event} />

      {/* Animated booking confirmation modal */}
      <BookingConfirmation
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
      />
    </div>
  );
};

export default BookingPage;
