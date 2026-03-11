"use client";

export default function GiftsPage() {

  const gifts = [
    {
      name: "HoneyMoon Fund",
      description: "Help us enjoy our honeymoon",
      link: "#"
    },
    {
      name: "Kitchen Appliances",
      description: "Air fryer, blender and cookware",
      link: "#"
    },
    {
      name: "Home Furniture",
      description: "Help us furnish our new home",
      link: "#"
    }
  ];

  return (
    <section className="gift-section">

      <h1>Wedding Gift Registry</h1>

      <p>Your presence is the greatest gift, but if you wish to bless us further, here are some ideas.</p>

      <div className="gift-grid">

        {gifts.map((gift, index) => (
          <div key={index} className="gift-card">

            <h3>{gift.name}</h3>
            <p>{gift.description}</p>

            <a href={gift.link}>View Gift</a>

          </div>
        ))}

      </div>

      <style jsx>{`

        .gift-section{
          padding:60px 20px;
          text-align:center;
        }

        h1{
          color:#bfa66a;
          margin-bottom:20px;
        }

        .gift-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit, minmax(250px,1fr));
          gap:20px;
          margin-top:40px;
        }

        .gift-card{
          border:1px solid #eee;
          padding:25px;
          border-radius:10px;
          background:#fafafa;
        }

        a{
          display:inline-block;
          margin-top:10px;
          color:#bfa66a;
          font-weight:bold;
        }

      `}</style>

    </section>
  );
}