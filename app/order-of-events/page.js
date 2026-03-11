"use client";

export default function OrderOfEvents() {

  const churchEvents = [
    { time: "10:00 AM", event: "Guest Arrival" },
    { time: "10:15 AM", event: "Opening Prayer" },
    { time: "10:30 AM", event: "Praise & Worship" },
    { time: "10:45 AM", event: "Exhaltation" },
    { time: "11:15 AM", event: "Exchange of Vows" },
    { time: "11:30 AM", event: "Blessing of the Marriage" },
    { time: "11:45 AM", event: "Signing of the Register" },
    { time: "12:00 PM", event: "Closing Prayer" }
  ];

  const receptionEvents = [
    { time: "2:00 PM", event: "Guest Arrival at Reception" },
    { time: "2:30 PM", event: "Grand Entrance of the Couple" },
    { time: "3:00 PM", event: "First Dance" },
    { time: "3:30 PM", event: "Dinner is Served" },
    { time: "4:30 PM", event: "Speeches & Toasts" },
    { time: "5:30 PM", event: "Cake Cutting" },
    { time: "6:00 PM", event: "Open Dance Floor" }
  ];

  return (
    <section className="events-page">

      <h1>Order of Events</h1>

      <div className="events-container">

        {/* Church Wedding */}
        <div className="event-section">

          <h2>Church Ceremony</h2>

          {churchEvents.map((item,index)=>(
            <div key={index} className="event-item">
              <span className="activity">{item.event}</span>
              <span className="time">{item.time}</span>
            </div>
          ))}

        </div>


        {/* Reception */}
        <div className="event-section">

          <h2>Reception Party</h2>

          {receptionEvents.map((item,index)=>(
            <div key={index} className="event-item">
              <span className="activity">{item.event}</span>
              <span className="time">{item.time}</span>
            </div>
          ))}

        </div>

      </div>

      <style jsx>{`

        .events-page{
          padding:80px 20px;
          text-align:center;
          background:#faf9f6;
        }

        h1{
          color:#bfa66a;
          margin-bottom:50px;
        }

        .events-container{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:40px;
          max-width:900px;
          margin:auto;
        }

        .event-section{
          background:white;
          padding:30px;
          border-radius:10px;
          box-shadow:0 10px 25px rgba(0,0,0,0.1);
        }

        h2{
          margin-bottom:20px;
          color:#8c6d2e;
        }

        .event-item{
          display:flex;
          justify-content:space-between;
          padding:10px 0;
          border-bottom:1px solid #eee;
        }

        .activity{
          color:#555;
          text-align:left;
        }

        .time{
          font-weight:bold;
          color:#bfa66a;
        }

        @media(max-width:768px){
          .events-container{
            grid-template-columns:1fr;
          }
        }

      `}</style>

    </section>
  );
}