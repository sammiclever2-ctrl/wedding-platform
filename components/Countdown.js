"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const weddingDate = new Date("May 16, 2026 15:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  return (
    <section className="countdown-section">
      <div className="container">

        <h2 className="title">The Wedding Countdown</h2>

        <div className="countdown">

          <div className="box">
            <span>{timeLeft.days}</span>
            <p>Days</p>
          </div>

          <div className="box">
            <span>{timeLeft.hours}</span>
            <p>Hours</p>
          </div>

          <div className="box">
            <span>{timeLeft.minutes}</span>
            <p>Minutes</p>
          </div>

          <div className="box">
            <span>{timeLeft.seconds}</span>
            <p>Seconds</p>
          </div>

        </div>

        <div className="event-details">

          <h3>Ceremony Details</h3>

          <p>
            Join us as we celebrate our love and commitment, before family and friends.
          </p>

          <p><strong>Date:</strong> May 16, 2026</p>
          <p><strong>Time:</strong> 10:00 AM</p>
          <p><strong>Venue:</strong> Platform Heights Hotels. Isawo road, Agric ikorodu lagos  </p>
          <p><strong>Dress Code:</strong> Champagne Gold & White</p>

        </div>

      </div>

      <style jsx>{`
      
      .countdown-section {
        padding: 100px 20px;
        text-align: center;
        background: #faf9f6;
      }

      .title {
        font-size: 2.5rem;
        color: #bfa66a;
        margin-bottom: 40px;
        font-family: Georgia, serif;
      }

      .countdown {
        display: flex;
        justify-content: center;
        gap: 30px;
        flex-wrap: wrap;
        margin-bottom: 50px;
      }

      .box {
        background: white;
        padding: 25px 30px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        min-width: 90px;
      }

      .box span {
        font-size: 2rem;
        color: #bfa66a;
        font-weight: bold;
      }

      .box p {
        font-size: 0.9rem;
        margin-top: 5px;
      }

      .event-details {
        max-width: 600px;
        margin: auto;
        line-height: 1.8;
      }

      .event-details h3 {
        margin-bottom: 15px;
        color: #333;
      }

      @media (max-width: 768px) {

        .countdown {
          gap: 15px;
        }

        .box {
          padding: 15px 20px;
        }

      }

      `}</style>

    </section>
  );
}