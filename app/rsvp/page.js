"use client";

import { useState } from "react";
import Link from "next/link";

export default function RSVPPage() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [response,setResponse] = useState("");
  const [submitted,setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!name || !email || !phone || !response) return;

    setSubmitted(true);
  };

  return (
    <section className="rsvp-section">

      <h1>RSVP</h1>
      <p>Please let us know if you will attend our wedding.</p>

      {!submitted ? (

      <form className="rsvp-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />

        <div className="options">

          <label>
            <input
              type="radio"
              name="response"
              value="Attending"
              onChange={(e)=>setResponse(e.target.value)}
            />
            Joyfully Accept
          </label>

          <label>
            <input
              type="radio"
              name="response"
              value="Not Attending"
              onChange={(e)=>setResponse(e.target.value)}
            />
            Regretfully Decline
          </label>

        </div>

        <button type="submit">Submit RSVP</button>

      </form>

      ) : (

        <div className="success">
          <h2>Thank You!</h2>
          <p>Your RSVP has been recorded.</p>
        </div>

      )}

<style jsx>{`

.rsvp-section{
  padding:120px 20px;
  text-align:center;
  background:#fff;
}

h1{
  font-size:2.5rem;
  color:#bfa66a;
  margin-bottom:10px;
  font-family:Georgia, serif;
}

p{
  margin-bottom:40px;
}

.rsvp-form{
  max-width:500px;
  margin:auto;
  display:flex;
  flex-direction:column;
  gap:18px;
}

input[type="text"],
input[type="email"],
input[type="tel"]{
  padding:15px;
  border-radius:6px;
  border:1px solid #ddd;
  font-size:1rem;
}

.options{
  display:flex;
  justify-content:center;
  gap:20px;
  margin-top:10px;
}

button{
  background:#bfa66a;
  border:none;
  padding:15px;
  color:white;
  border-radius:6px;
  cursor:pointer;
  font-size:1rem;
  margin-top:10px;
}

button:hover{
  background:#8c6d2e;
}

.success{
  margin-top:40px;
}

`}</style>

    </section>
  );
}