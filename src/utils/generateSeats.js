// src/utils/generateSeats.js

const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
const COLS = 10;

export const generateSeats = (type = "movie") => {
  const seats = [];

  for (const row of ROWS) {
    for (let col = 1; col <= COLS; col++) {
      let isVIP;
      if (type === "movie") {
        // Movie: rows A-D are VIP (closer to screen)
        isVIP = row <= "D";
      } else {
        // Event: rows G-J are VIP
        isVIP = row >= "G";
      }

      seats.push({
        id: `${row}${col}`,
        row,
        col,
        tier: isVIP ? "VIP" : "General",
        price: isVIP ? 350 : 150,
        status: "available",
      });
    }
  }

  return seats;
};

export const SEAT_ROWS = ROWS;
export const SEAT_COLS = COLS;