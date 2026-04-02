import { create } from "zustand";
import { generateSeats } from "../utils/generateSeats";

export const useSeatStore = create((set, get) => ({
  seats: generateSeats(),
  bookings: [],
  reservationExpiry: null,
  remainingTime: null,
  error: null,

  // Load seats based on event type
  loadSeats: (type) => {
    set({ seats: generateSeats(type), reservationExpiry: null, remainingTime: null });
  },

  // Toggle seat selection
  toggleSeat: (seatId) => {
    const { seats, reservationExpiry } = get();
    const seat = seats.find((s) => s.id === seatId);
    if (!seat) return;

    // Conflict resolution — reject click on unavailable seat
    if (seat.status === "unavailable") {
      set({ error: "Seat just taken!" });
      setTimeout(() => set({ error: null }), 2500);
      return;
    }

    let newExpiry = reservationExpiry;

    const updatedSeats = seats.map((s) => {
      if (s.id !== seatId) return s;

      if (s.status === "available") {
        // Start shared 5-min timer on first selection
        if (!newExpiry) {
          newExpiry = Date.now() + 5 * 60 * 1000;
        }
        return { ...s, status: "selected" };
      }

      // Deselect
      return { ...s, status: "available" };
    });

    // Clear timer if no seats remain selected
    const hasSelected = updatedSeats.some((s) => s.status === "selected");
    if (!hasSelected) {
      newExpiry = null;
    }

    set({ seats: updatedSeats, reservationExpiry: newExpiry });
  },

  // Checkout — mark selected seats as sold
  checkout: (eventInfo) => {
    const seats = get().seats;
    const selected = seats.filter((s) => s.status === "selected");
    if (selected.length === 0) return;

    const booking = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      seats: selected.map((s) => ({ id: s.id, tier: s.tier, price: s.price })),
      total: selected.reduce((sum, s) => sum + s.price, 0),
      eventName: eventInfo?.title || "",
      eventDate: eventInfo?.date || "",
      eventTime: eventInfo?.time || "",
      cinema: eventInfo?.cinema || "",
      poster: eventInfo?.poster || "",
    };

    const updatedSeats = seats.map((seat) =>
      seat.status === "selected"
        ? { ...seat, status: "unavailable" }
        : seat
    );
    set({
      seats: updatedSeats,
      bookings: [...get().bookings, booking],
      reservationExpiry: null,
      remainingTime: null,
      error: null,
    });
  },

  // Shared countdown timer — checks every second
  startTimerCheck: () => {
    const id = setInterval(() => {
      const { reservationExpiry, seats } = get();

      if (!reservationExpiry) {
        set({ remainingTime: null });
        return;
      }

      const diff = reservationExpiry - Date.now();

      if (diff <= 0) {
        // Timer expired — release entire cart
        const updatedSeats = seats.map((seat) =>
          seat.status === "selected"
            ? { ...seat, status: "available" }
            : seat
        );
        set({
          seats: updatedSeats,
          reservationExpiry: null,
          remainingTime: null,
          error: "Reservation expired! All seats released.",
        });
        setTimeout(() => set({ error: null }), 3500);
        return;
      }

      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      set({
        remainingTime: `${minutes}:${seconds.toString().padStart(2, "0")}`,
      });
    }, 1000);

    return id;
  },

  // Concurrency simulation — marks 1-2 random available seats every 5s (caps at 30%)
  startConcurrencySimulation: () => {
    const id = setInterval(() => {
      const seats = get().seats;
      const unavailableCount = seats.filter((s) => s.status === "unavailable").length;

      // Stop simulating once 30% of seats are taken by "others"
      if (unavailableCount >= Math.floor(seats.length * 0.3)) return;

      const availableSeats = seats.filter((s) => s.status === "available");
      if (availableSeats.length === 0) return;

      // Pick 1 or 2 seats
      const count = Math.min(
        Math.random() < 0.5 ? 1 : 2,
        availableSeats.length
      );
      const shuffled = [...availableSeats].sort(() => Math.random() - 0.5);
      const toMark = shuffled.slice(0, count).map((s) => s.id);

      const updatedSeats = seats.map((seat) =>
        toMark.includes(seat.id)
          ? { ...seat, status: "unavailable" }
          : seat
      );

      set({ seats: updatedSeats });
    }, 5000);

    return id;
  },
}));