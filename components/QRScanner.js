"use client";

import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRScanner({ onScan }) {

  useEffect(() => {

    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: 250 },
      false
    );

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear();
      },
      (error) => {
        // ignore scan errors
      }
    );
    const handleScan = (result) => {
  const url = new URL(result);
  const guestId = url.pathname.split("/").pop();

  if(!guestId) return;

  if(checkedInGuests.includes(guestId)){
    setStatus("Guest already checked in");
  } else {
    setCheckedInGuests(prev => [...prev, guestId]);
    setStatus(`Welcome ${guestId}! Check-in successful`);
  }
};

    return () => {
      scanner.clear().catch(()=>{});
    };

  }, []);

  return <div id="reader" style={{ width: "300px", margin: "auto" }} />;
}