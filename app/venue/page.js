"use client";

export default function VenuePage() {

  return (
    <section className="venue-section">

      <h1>Wedding Venue</h1>

      <p>Finding it diffucult to locate our venue?.</p>
      <p>Follow the google map for easy navigations</p>

      <div className="map-container">

        <iframe
          src="https://www.google.com/maps?q=plaform+bar=grill+Hotels+Lagos&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>

      </div>

      <style jsx>{`

        .venue-section{
          padding:60px 20px;
          text-align:center;
        }

        h1{
          color:#bfa66a;
          margin-bottom:20px;
        }

        .map-container{
          margin-top:30px;
          border-radius:10px;
          overflow:hidden;
        }

      `}</style>

    </section>
  );
}