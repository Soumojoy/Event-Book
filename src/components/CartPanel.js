import React from "react";
import { useSeatStore } from "../store/useSeatStore";

const CartPanel = ({ event }) => {
  const seats = useSeatStore((state) => state.seats);
  const remainingTime = useSeatStore((state) => state.remainingTime);
  const checkout = useSeatStore((state) => state.checkout);

  const selectedSeats = seats.filter((seat) => seat.status === "selected");
  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  if (selectedSeats.length === 0) return null;

  const seatIds = selectedSeats.map((s) => s.id).join(", ");
  const isUrgent = remainingTime && parseInt(remainingTime.split(":")[0], 10) < 1;

  return (
    <div className="cart-bottom-bar">
      <div className="cart-info">
        <div className="cart-seats">
          <span className="cart-label">Seats:</span>
          <span className="cart-seat-ids">{seatIds}</span>
        </div>
        {remainingTime && (
          <span className={`cart-timer ${isUrgent ? "urgent" : ""}`}>
            ⏳ {remainingTime}
          </span>
        )}
      </div>
      <div className="cart-action">
        <span className="cart-total">Pay: ₹{total}</span>
        <button className="cart-checkout-btn" onClick={() => checkout(event)}>
          Book Now
        </button>
      </div>
    </div>
  );
};

export default CartPanel;