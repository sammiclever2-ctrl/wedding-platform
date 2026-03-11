"use client";

import { useState } from "react";
import QRScanner from "../../components/QRScanner";

export default function CheckInPage() {

  const [checkedInGuests, setCheckedInGuests] = useState([]);
  const [status, setStatus] = useState("Scan a guest QR code");

  // Example guest database (later you can replace with CSV or API)
  const guestsData = {
    "john-doe": {
      name: "John Doe",
      email: "john@email.com",
      phone: "+2348012345678",
      rsvp: "Yes",
      table: "Table 5",
      seat: "seat 2",
    },
    "mary-smith": {
      name: "Mary Smith",
      email: "mary@email.com",
      phone: "+2348098765432",
      rsvp: "Yes",
      table: "Table 12",
      seat: "seat 4",
    },
  };

  const handleScan = (result) => {
    try {

      const url = new URL(result);
      const guestId = url.pathname.split("/").pop();

      if (!guestId) return;

      const guest = guestsData[guestId];

      if (!guest) {
        setStatus("Guest not found");
        return;
      }

      // Check if already checked in
      const alreadyCheckedIn = checkedInGuests.find(g => g.id === guestId);

      if (alreadyCheckedIn) {
        setStatus(`${guest.name} has already checked in`);
        return;
      }

      const checkInTime = new Date().toLocaleTimeString();

      const newGuest = {
        id: guestId,
        ...guest,
        checkInTime
      };

      setCheckedInGuests(prev => [...prev, newGuest]);

      setStatus(`Welcome ${guest.name}! Checked in at ${checkInTime}`);

    } catch (err) {
      setStatus("Invalid QR Code");
    }
  };

  return (
    <section className="checkin-section">

      <div className="checkin-card">

        <h1>Wedding Guest Check-In</h1>

        <QRScanner onScan={handleScan} />

        <h2>{status}</h2>

        <div className="guest-info">
          {checkedInGuests.map((guest) => (
            <div key={guest.id} className="guest-card">

              <h3>{guest.name}</h3>

              <p><strong>Email:</strong> {guest.email}</p>
              <p><strong>Phone:</strong> {guest.phone}</p>
              <p><strong>RSVP:</strong> {guest.rsvp}</p>
              <p><strong>Table:</strong> {guest.table}</p>
              <p><strong>Seat:</strong> {guest.seat}</p>
              <p><strong>Check-in Time:</strong> {guest.checkInTime}</p>

            </div>
          ))}
        </div>

      </div>

      <style jsx>{`

        .checkin-section{
          min-height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#faf9f6;
          padding:20px;
        }

        .checkin-card{
          background:white;
          padding:40px;
          border-radius:12px;
          box-shadow:0 10px 25px rgba(0,0,0,0.1);
          text-align:center;
          max-width:500px;
          width:100%;
        }

        h1{
          color:#bfa66a;
          margin-bottom:20px;
        }

        h2{
          margin-top:20px;
          color:green;
          font-size:18px;
        }

        .guest-info{
          margin-top:30px;
          text-align:left;
        }

        .guest-card{
          border:1px solid #eee;
          padding:15px;
          border-radius:8px;
          margin-bottom:10px;
          background:#fafafa;
        }

        .guest-card h3{
          margin-bottom:8px;
          color:#333;
        }

      `}</style>

    </section>
  );
}