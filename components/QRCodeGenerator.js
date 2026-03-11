"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react"; // <-- updated import

export default function QRCodeGenerator() {
  const [guestName, setGuestName] = useState("");
  const [qrValue, setQrValue] = useState("");

  const handleGenerate = () => {
    if(!guestName) return;
    const url = `${window.location.origin}/invite/${guestName.toLowerCase().replace(/ /g, "-")}`;
    setQrValue(url);
  };

  return (
    <section className="qr-section">
      <h2>Generate Guest QR Code</h2>

      <input
        type="text"
        placeholder="Enter Guest Name"
        value={guestName}
        onChange={(e)=>setGuestName(e.target.value)}
      />

      <button onClick={handleGenerate}>Generate QR Code</button>

      {/* <- Paste this snippet HERE, inside the return, after the button */}
      {qrValue && (
        <div className="qr-display">
          <QRCodeCanvas value={qrValue} size={200} />
          <p>{qrValue}</p>
        </div>
      )}

      <style jsx>{`
        .qr-section{
          padding:80px 20px;
          text-align:center;
        }

        input{
          padding:12px;
          border-radius:6px;
          border:1px solid #ddd;
          font-size:1rem;
          margin-right:10px;
          width:250px;
        }

        button{
          padding:12px 20px;
          border-radius:6px;
          background:#bfa66a;
          border:none;
          color:white;
          cursor:pointer;
          transition:0.3s;
        }

        button:hover{
          background:#8c6d2e;
        }

        .qr-display{
          margin-top:30px;
        }

        .qr-display p{
          margin-top:10px;
          word-break: break-all;
        }

      `}</style>
    </section>
  );
}