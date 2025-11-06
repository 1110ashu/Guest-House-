import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
  
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #0a3d62;
          padding: 15px 30px;
          color: white;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }

        .logo {
          font-size: 1.6rem;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .nav-links {
          list-style: none;
          display: flex;
          gap: 25px;
          margin: 0;
        }

        .nav-links li a {
          text-decoration: none;
          color: white;
          font-size: 1rem;
          transition: color 0.3s ease, transform 0.2s ease;
        }

        .nav-links li a:hover {
          color: #38ada9;
          transform: scale(1.05);
        }

        .menu-toggle {
          display: none;
          font-size: 1.8rem;
          cursor: pointer;
          user-select: none;
        }

        @media (max-width: 768px) {
          .menu-toggle {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 65px;
            right: 0;
            width: 100%;
            background-color: #0a3d62;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            padding: 20px 0;
            display: none;
          }

          .nav-links.active {
            display: flex;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="logo">🏠 GuestHouse</div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/rooms">Rooms</Link></li>
          <li><Link to="/food">Food</Link></li>
          <li><Link to="/booking">Booking</Link></li>
        </ul>

        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </div>
      </nav>
    </>
  )
}

export default Nav

