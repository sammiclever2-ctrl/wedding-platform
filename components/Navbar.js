// /components/Navbar.js
"use client";

export default function Navbar() {
  return (
    <nav className="navbar">

      <ul className="nav-links">

        <li><a href="#home">Home</a></li>

        <li><a href="#gallery">Gallery</a></li>

        <li><a href="/our-story">Our Story</a></li>

        <li><a href="/venue">Venue</a></li>

        <li><a href="/gifts">Gift Registry</a></li>

        <li><a href="/rsvp">RSVP</a></li>

        <li><a href="#guestbook">Guestbook</a></li>
        
        <li><a href="/order-of-events">Order of Events</a></li>

      </ul>

      <style jsx>{`

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          background: rgba(255, 248, 240, 0.95);
          padding: 0.6rem 1.5rem; /* reduced height */
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 100;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 1.6rem; /* slightly smaller gap */
          font-family: "Georgia", serif;
          font-weight: bold;
          font-size: 0.95rem;
          padding: 0;
          margin: 0;
          align-items: center;
        }

        .nav-links a {
          text-decoration: none;
          color: #bfa66a;
          transition: all 0.4s ease;
          position: relative;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0%;
          height: 2px;
          left: 0;
          bottom: -4px;
          background: #8c6d2e;
          transition: width 0.4s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* Tablet */

        @media (max-width: 768px) {
          .nav-links {
            gap: 1rem;
            font-size: 0.85rem;
            flex-wrap: wrap;
            justify-content: center;
          }

          .navbar{
            padding:0.5rem 1rem;
          }
        }

        /* Small phones */

        @media (max-width:480px){
          .nav-links{
            gap:0.7rem;
            font-size:0.8rem;
          }
        }

      `}</style>

    </nav>
  );
}