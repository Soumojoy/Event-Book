import React from "react";
import { useSeatStore } from "../store/useSeatStore";
import Seat from "./Seat";
import { SEAT_ROWS, SEAT_COLS } from "../utils/generateSeats";

const SeatGrid = () => {
  const seats = useSeatStore((state) => state.seats);

  // Display rows top-to-bottom: H (top, near screen) → A (bottom)
  const displayRows = [...SEAT_ROWS].reverse();

  return (
    <div className="seat-grid-wrapper">
      {/* Screen curve */}
      <div className="screen-container">
        <div className="screen-curve" />
        <span className="screen-label">Screen this way</span>
      </div>

      {/* Seat rows */}
      <div className="seat-grid">
        {displayRows.map((row, idx) => {
          const rowSeat = seats.find((s) => s.row === row);
          const isVIPRow = rowSeat ? rowSeat.tier === "VIP" : false;
          const prevRow = displayRows[idx - 1];
          const prevRowSeat = prevRow ? seats.find((s) => s.row === prevRow) : null;
          const prevIsVIP = prevRowSeat ? prevRowSeat.tier === "VIP" : false;
          const showVIPLabel = isVIPRow && (idx === 0 || !prevIsVIP);
          const showGeneralLabel = !isVIPRow && (idx === 0 || prevIsVIP);

          return (
            <React.Fragment key={row}>
              {showVIPLabel && (
                <div className="tier-section-label vip-label">
                  <span>VIP — ₹350</span>
                </div>
              )}
              {showGeneralLabel && (
                <div className="tier-section-label general-label">
                  <span>General — ₹150</span>
                </div>
              )}
              <div className={`seat-row ${isVIPRow ? "vip-row" : "general-row"}`}>
                <span className="row-label">{row}</span>
                <div className="seat-row-seats">
                  {Array.from({ length: SEAT_COLS }, (_, i) => {
                    const seat = seats.find((s) => s.row === row && s.col === i + 1);
                    return seat ? <Seat key={seat.id} seat={seat} /> : null;
                  })}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default SeatGrid;