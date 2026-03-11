"use client";

export default function OurStoryPage() {

  const story = [
    {
      date: "February 2022",
      title: "How We Met",
      text: "We met after a church program called Color of Love and instantly connected."
    },
    {
      date: "March 2022",
      title: "First Date",
      text: "Our first date was in ilorin, on her birthday."
    },
    {
      date: "September 2025",
      title: "The Proposal",
      text: "in the presence of friends and loved ones, the big question was asked."
    },
    {
      date: "May 2026",
      title: "Engagement",
      text: "We celebrated our engagement with family and friends."
    },
    {
      date: "May 2026",
      title: "Wedding Day",
      text: "The beginning of our forever."
    }
  ];

  return (
    <section className="story-section">

      <h1>Our Love Story</h1>

      <div className="timeline">

        {story.map((item, index) => (
          <div key={index} className="timeline-item">

            <div className="timeline-content">
              <span className="date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>

          </div>
        ))}

      </div>

      <style jsx>{`

        .story-section{
          padding:80px 20px;
          background:#faf9f6;
          text-align:center;
        }

        h1{
          color:#bfa66a;
          margin-bottom:60px;
        }

        .timeline{
          position:relative;
          max-width:700px;
          margin:auto;
        }

        .timeline::before{
          content:"";
          position:absolute;
          left:50%;
          width:3px;
          background:#bfa66a;
          top:0;
          bottom:0;
          transform:translateX(-50%);
        }

        .timeline-item{
          position:relative;
          margin-bottom:50px;
          display:flex;
          justify-content:center;
          animation:fadeInUp 1s ease forwards;
        }

        .timeline-content{
          background:white;
          padding:20px 25px;
          border-radius:10px;
          box-shadow:0 10px 25px rgba(0,0,0,0.1);
          width:80%;
        }

        .date{
          font-size:14px;
          color:#999;
        }

        h3{
          margin:10px 0;
          color:#333;
        }

        p{
          color:#666;
        }

        @keyframes fadeInUp{
          from{
            opacity:0;
            transform:translateY(30px);
          }
          to{
            opacity:1;
            transform:translateY(0);
          }
        }

        @media(max-width:768px){

          .timeline::before{
            left:10px;
          }

          .timeline-content{
            width:100%;
            margin-left:30px;
          }

        }

      `}</style>

    </section>
  );
}