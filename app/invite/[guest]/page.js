"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function InvitePage() {

  const params = useParams();
  const guestName = params.guest.replace("-", " ");

  return (
    <section className="invite-section">

      <div className="invite-card">

        <h1>You're Invited</h1>

        <h2>{guestName}</h2>

        <p>
          You are warmly invited to celebrate the wedding of
        </p>

        <h3>Samuel & Seunfunmi</h3>

        <p>May 16, 2026</p>

        <p>Platform Heights Hotels</p>

        <Link href="/rsvp">
          <button>RSVP Now</button>
        </Link>

      </div>

<style jsx>{`

.invite-section{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:#faf9f6;
  padding:20px;
}

.invite-card{
  background:white;
  padding:50px;
  border-radius:10px;
  text-align:center;
  box-shadow:0 10px 25px rgba(0,0,0,0.1);
  max-width:500px;
}

h1{
  color:#bfa66a;
  font-size:2rem;
  margin-bottom:10px;
}

h2{
  font-size:2.2rem;
  margin-bottom:20px;
}

h3{
  font-size:1.8rem;
  color:#bfa66a;
}

button{
  margin-top:30px;
  background:#bfa66a;
  border:none;
  padding:14px 25px;
  color:white;
  border-radius:6px;
  cursor:pointer;
  font-size:1rem;
}

button:hover{
  background:#8c6d2e;
}

`}</style>

    </section>
  );
}