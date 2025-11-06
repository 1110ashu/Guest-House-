import React from 'react'


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h3>Saini Guest House</h3>
          <p>Experience comfort, peace, and luxury — your perfect getaway destination.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#rooms">Rooms</a></li>
            <li><a href="#food">Food</a></li>
            <li><a href="#booking">Booking</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📍 Sirsa, Haryana, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@sainiguesthouse.com</p>
        </div>

      
      </div>

      <div className="footer-bottom">
        <p>© 2025 Saini Guest House | All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer

