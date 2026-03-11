"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Papa from "papaparse";

export default function AdminDashboard(){

  const router = useRouter();

  const [guests, setGuests] = useState([]);
  const [guestName,setGuestName] = useState("");
  const [search,setSearch] = useState("");

  // ADMIN AUTH CHECK
  useEffect(()=>{

    const auth = localStorage.getItem("adminAuth");

    if(!auth){
      router.push("/admin/login");
    }

  },[]);


  // ANALYTICS CALCULATIONS

  const totalGuests = guests.length;

  const checkedInGuests = guests.filter(
    guest => guest.checkedIn
  ).length;

  const notCheckedInGuests = totalGuests - checkedInGuests;

  const attendanceRate =
    totalGuests > 0
      ? Math.round((checkedInGuests / totalGuests) * 100)
      : 0;


  // ADD GUEST MANUALLY
  const addGuest = (name) => {

    const id = name.toLowerCase().replace(/ /g,"-");

    const newGuest = {
      name,
      id,
      table: "Not Assigned",
      checkedIn: false,
      inviteLink: `/invite/${id}`,
      qrLink: `/qr?guest=${id}`
    };

    setGuests([...guests, newGuest]);
  };


  const handleSubmit = (e)=>{
    e.preventDefault();

    if(!guestName) return;

    addGuest(guestName);

    setGuestName("");
  };


  // CSV IMPORT
  const handleCSVUpload = (event) => {

    const file = event.target.files[0];

    if(!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {

        const importedGuests = results.data.map((row)=>{

          const name = row.name;

          const id = name.toLowerCase().replace(/ /g,"-");

          return {
            name,
            id,
            table: row.table || "Not Assigned",
            checkedIn:false,
            inviteLink:`/invite/${id}`,
            qrLink:`/qr?guest=${id}`
          }

        });

        setGuests((prev)=>[...prev,...importedGuests]);

      }
    });

  };


  // MANUAL CHECK-IN
  const checkInGuest = (guestId) => {

    setGuests((prev)=>
      prev.map((guest)=>
        guest.id === guestId
        ? {...guest, checkedIn:true}
        : guest
      )
    );

  };


  // SEARCH FILTER
  const filteredGuests = guests.filter((guest)=>
    guest.name.toLowerCase().includes(search.toLowerCase())
  );


  return(

    <section className="admin">

      <h1>Wedding Admin Dashboard</h1>


      {/* ANALYTICS DASHBOARD */}

      <div className="analytics">

        <div className="stat-card">
          <h2>{totalGuests}</h2>
          <p>Guests Invited</p>
        </div>

        <div className="stat-card">
          <h2>{checkedInGuests}</h2>
          <p>Checked In</p>
        </div>

        <div className="stat-card">
          <h2>{notCheckedInGuests}</h2>
          <p>Not Checked In</p>
        </div>

        <div className="stat-card">
          <h2>{attendanceRate}%</h2>
          <p>Attendance Rate</p>
        </div>

      </div>


      {/* ADD GUEST */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Guest Name"
          value={guestName}
          onChange={(e)=>setGuestName(e.target.value)}
        />

        <button>Add Guest</button>

      </form>


      {/* CSV UPLOAD */}

      <div className="csv-upload">

        <h3>Upload Guest List (CSV)</h3>

        <input
          type="file"
          accept=".csv"
          onChange={handleCSVUpload}
        />

      </div>


      {/* SEARCH GUEST */}

      <div className="search">

        <h3>Manual Guest Search</h3>

        <input
          type="text"
          placeholder="Search guest name..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>


      {/* GUEST LIST */}

      <div className="guest-list">

        {filteredGuests.map((guest,index)=>(

          <div key={index} className="guest-card">

            <h3>{guest.name}</h3>

            <p>Table: {guest.table}</p>

            <p>
              Status:
              {guest.checkedIn
                ? <span className="checked"> Checked In</span>
                : <span className="notchecked"> Not Checked In</span>
              }
            </p>


            {!guest.checkedIn && (

              <button
                className="checkin-btn"
                onClick={()=>checkInGuest(guest.id)}
              >
                Check-In Guest
              </button>

            )}


            <p>
              Invite:
              <a href={guest.inviteLink} target="_blank">
                {guest.inviteLink}
              </a>
            </p>


            <p>
              QR Page:
              <a href={guest.qrLink} target="_blank">
                {guest.qrLink}
              </a>
            </p>

          </div>

        ))}

      </div>


      <style jsx>{`

        .admin{
          padding:80px 20px;
          max-width:1100px;
          margin:auto;
        }

        h1{
          text-align:center;
          color:#bfa66a;
          margin-bottom:40px;
        }

        /* ANALYTICS */

        .analytics{
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:20px;
          margin-bottom:50px;
        }

        .stat-card{
          background:white;
          padding:25px;
          border-radius:10px;
          text-align:center;
          box-shadow:0 10px 25px rgba(0,0,0,0.08);
        }

        .stat-card h2{
          color:#bfa66a;
          font-size:28px;
          margin-bottom:5px;
        }

        .stat-card p{
          color:#555;
        }

        form{
          display:flex;
          gap:10px;
          justify-content:center;
          margin-bottom:40px;
        }

        input{
          padding:12px;
          border:1px solid #ddd;
          border-radius:6px;
          width:250px;
        }

        button{
          padding:10px 16px;
          background:#bfa66a;
          border:none;
          color:white;
          border-radius:6px;
          cursor:pointer;
        }

        .checkin-btn{
          margin-top:10px;
          background:#4CAF50;
        }

        .csv-upload{
          text-align:center;
          margin-bottom:40px;
        }

        .search{
          text-align:center;
          margin-bottom:40px;
        }

        .guest-list{
          display:grid;
          gap:20px;
        }

        .guest-card{
          padding:20px;
          border:1px solid #eee;
          border-radius:8px;
          background:white;
        }

        a{
          margin-left:8px;
          color:#8c6d2e;
        }

        .checked{
          color:green;
          font-weight:bold;
        }

        .notchecked{
          color:red;
          font-weight:bold;
        }

        @media(max-width:768px){

          .analytics{
            grid-template-columns:1fr 1fr;
          }

        }

      `}</style>

    </section>
  );

}