"use client"; // required for styled-jsx animations

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Becoming The Seths</h1>
        <p>Join us in celebrating our wedding on 16th May 2026</p>
      </div>

      <style jsx>{`
        .hero {
  height: 100vh;
  background-image: url('/wedding-bg.jpeg');
  background-size: cover;
  background-position: center 10%;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
  position: relative;
  overflow: hidden;
}

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.35);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          animation: fadeInUp 1.5s ease forwards;
          padding: 0 20px;
        }

        h1 {
          font-size: 4rem;
          font-family: "Georgia", serif;
          color: #f7e1b5;
          margin-bottom: 1rem;
          opacity: 0;
        }

        p {
          font-size: 1.5rem;
          color: #fff;
          opacity: 0;
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        h1, p {
          animation: fadeInUp 1.5s ease forwards;
        }

        /* MOBILE OPTIMIZATION */

        @media (max-width: 768px) {

          .hero{
            height: 90vh;
            background-position: center top;
          }

          h1{
            font-size: 2.5rem;
          }

          p{
            font-size: 1.2rem;
          }

        }

        /* EXTRA SMALL PHONES */

        @media (max-width: 480px){

          h1{
            font-size: 2rem;
          }

          p{
            font-size: 1rem;
          }

        }

      `}</style>
    </section>
  );
}