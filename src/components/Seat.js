import React from "react";
import { useSeatStore } from "../store/useSeatStore";

const ChairIcon = ({ status, tier }) => {
  const isSelected = status === "selected";
  const isUnavailable = status === "unavailable";
  const isVIP = tier === "VIP";

  let fill, stroke;
  if (isSelected) {
    fill = isVIP ? "#b45309" : "#6366f1";
    stroke = isVIP ? "#b45309" : "#6366f1";
  } else if (isUnavailable) {
    fill = "#d4d4d4";
    stroke = "#bbb";
  } else {
    fill = isVIP ? "#fef3c7" : "none";
    stroke = isVIP ? "#d97706" : "#888";
  }

  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      {/* Seat back */}
      <path
        d="M8 6C8 4.89543 8.89543 4 10 4H22C23.1046 4 24 4.89543 24 6V18H8V6Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
      />
      {/* Seat bottom */}
      <path
        d="M6 18C6 16.8954 6.89543 16 8 16H24C25.1046 16 26 16.8954 26 18V22C26 23.1046 25.1046 24 24 24H8C6.89543 24 6 23.1046 6 22V18Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
      />
      {/* Left armrest */}
      <path d="M6 16V12C6 11.4477 5.55228 11 5 11V11C4.44772 11 4 11.4477 4 12V20C4 20.5523 4.44772 21 5 21V21C5.55228 21 6 20.5523 6 20V16Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      {/* Right armrest */}
      <path d="M26 16V12C26 11.4477 26.4477 11 27 11V11C27.5523 11 28 11.4477 28 12V20C28 20.5523 27.5523 21 27 21V21C26.4477 21 26 20.5523 26 20V16Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      {/* Legs */}
      <line x1="10" y1="24" x2="10" y2="28" stroke={stroke} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="22" y1="24" x2="22" y2="28" stroke={stroke} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
};

const Seat = ({ seat }) => {
  const toggleSeat = useSeatStore((state) => state.toggleSeat);

  const isDisabled = seat.status === "unavailable";

  return (
    <div
      className={`seat-item ${seat.status}`}
      onClick={() => toggleSeat(seat.id)}
      title={`${seat.id} — ${seat.tier} — ₹${seat.price}`}
    >
      <ChairIcon status={seat.status} tier={seat.tier} />
    </div>
  );
};

export default Seat;