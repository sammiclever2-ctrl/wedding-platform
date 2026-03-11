"use client";

import { useState } from "react";

export default function Guestbook() {

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !message) return;

    const newEntry = {
      name,
      message
    };

    setMessages([newEntry, ...messages]);

    setName("");
    setMessage("");
  };

  return (
    <section className="guestbook-section" id="guestbook">

      <h2 className="title">Leave a Message for the Couple</h2>

      <form className="guestbook-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <textarea
          placeholder="Write your wishes..."
          value={message}
          onChange={(e)=>setMessage(e.target.value)}
        />

        <button type="submit">Send Wishes</button>

      </form>

      <div className="messages">

        {messages.map((entry,index)=>(
          <div className="message-card" key={index}>
            <h4>{entry.name}</h4>
            <p>{entry.message}</p>
          </div>
        ))}

      </div>

<style jsx>{`

.guestbook-section{
  padding:100px 20px;
  background:#faf9f6;
  text-align:center;
}

.title{
  font-size:2.5rem;
  color:#bfa66a;
  margin-bottom:40px;
  font-family:Georgia, serif;
}

.guestbook-form{
  max-width:600px;
  margin:auto;
  display:flex;
  flex-direction:column;
  gap:15px;
  margin-bottom:50px;
}

input, textarea{
  padding:15px;
  border-radius:6px;
  border:1px solid #ddd;
  font-size:1rem;
}

textarea{
  min-height:120px;
}

button{
  background:#bfa66a;
  color:white;
  border:none;
  padding:14px;
  border-radius:6px;
  font-size:1rem;
  cursor:pointer;
  transition:0.3s;
}

button:hover{
  background:#8c6d2e;
}

.messages{
  max-width:800px;
  margin:auto;
  display:flex;
  flex-direction:column;
  gap:20px;
}

.message-card{
  background:white;
  padding:20px;
  border-radius:10px;
  box-shadow:0 4px 15px rgba(0,0,0,0.1);
  text-align:left;
}

.message-card h4{
  color:#bfa66a;
  margin-bottom:5px;
}

`}</style>

    </section>
  );
}