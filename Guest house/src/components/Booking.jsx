import React from "react";
import Footer from "../Footer";

export default function Booking() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const checkin = e.target.checkin.value;
       const checkout = e.target.checkout.value;
    const room = e.target.room.value;
    const guests = e.target.guests.value;

    if (!name || !email || !checkin || !checkout || !room || !guests) {
      alert("⚠ Please fill all fields!");
      return;
    }

    alert(
      `✅ Booking Confirmed!\n
      Name: ${name}\n
      Email: ${email}\n
      Check-in: ${checkin}\n
      Check-out: ${checkout}\n
      Room: ${room}\n
      Guests: ${guests}`
    );

    e.target.reset();
  };

  return (
    <div>
      <div className="booking-page">
        <div className="booking-container">
          <h1>Book Your Stay at Saini Guest House</h1>
          <p>Plan your perfect getaway with comfort and elegance.</p>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" placeholder="Enter your name" required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="Enter your email" required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Check-In</label>
                <input type="date" name="checkin" required />
              </div>
              <div className="form-group">
                <label>Check-Out</label>
                <input type="date" name="checkout" required />
              </div>
            </div>

            <div className="form-group">
              <label>Room Type</label>
              <select name="room" required>
                <option value="">Select Room</option>
                <option value="Deluxe Room">Deluxe Room</option>
                <option value="Luxury Suite">Luxury Suite</option>
                <option value="Standard Room">Standard Room</option>
              </select>
            </div>

            <div className="form-group">
              <label>Guests</label>
              <input type="number" name="guests" min="1" max="10" placeholder="Number of guests" required />
            </div>

            <button type="submit">Confirm Booking</button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
