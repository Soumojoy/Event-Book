import './App.css';
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import BookingPage from "./components/BookingPage";
import YourBookings from "./components/YourBookings";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book/:eventId" element={<BookingPage />} />
          <Route path="/bookings" element={<YourBookings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;