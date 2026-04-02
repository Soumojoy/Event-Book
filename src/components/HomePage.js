import React, { useState } from "react";
import EventCard from "./EventCard";
import mockEvents from "../data/mockEvents";

const filters = ["All", "Movies", "Events"];

const HomePage = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockEvents.filter((event) => {
    const matchesFilter =
      activeFilter === "All" ||
      event.category === activeFilter;
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.genre.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">
            Discover & Book <span className="hero-accent">Experiences</span>
          </h1>
          <p className="hero-subtitle">
            Movies, concerts, comedy shows & more — all in one place
          </p>
          <div className="hero-search">
            <svg
              className="search-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search movies, events, shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="home-filters">
        {filters.map((f) => (
          <button
            key={f}
            className={`home-filter-btn ${activeFilter === f ? "active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f === "Movies" && "🎬 "}
            {f === "Events" && "🎤 "}
            {f === "All" && "✨ "}
            {f}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      {filtered.length > 0 ? (
        <div className="events-grid">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <span className="no-results-icon">🔍</span>
          <p>No events found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
