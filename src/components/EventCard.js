import React from "react";
import { useNavigate } from "react-router-dom";

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  return (
    <div className="event-card" onClick={() => navigate(`/book/${event.id}`)}>
      <div className="event-card-poster">
        <img src={event.poster} alt={event.title} />
        <div className="event-card-rating">
          <span className="star">★</span> {event.rating}%
        </div>
        {event.type === "event" && (
          <div className="event-card-badge event-badge">LIVE</div>
        )}
        {event.format === "IMAX" && (
          <div className="event-card-badge imax-badge">IMAX</div>
        )}
      </div>
      <div className="event-card-info">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-genre">{event.genre}</p>
        <div className="event-card-meta">
          <span className="event-card-lang">{event.language}</span>
          <span className="event-card-dot">•</span>
          <span className="event-card-cert">{event.certification}</span>
        </div>
        <div className="event-card-footer">
          <span className="event-card-date">{event.date}</span>
          <span className="event-card-time">{event.time}</span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
