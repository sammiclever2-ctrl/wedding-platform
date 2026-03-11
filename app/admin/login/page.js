"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {

  const router = useRouter();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // simple login for now
    if(username === "admin" && password === "wedding123"){
      localStorage.setItem("adminAuth","true");
      router.push("/admin");
    } else {
      setError("Invalid login details");
    }
  }

  return (
    <section className="login-section">

      <form onSubmit={handleLogin} className="login-card">

        <h1>Admin Login</h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        {error && <p className="error">{error}</p>}

      </form>

      <style jsx>{`

        .login-section{
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#faf9f6;
        }

        .login-card{
          background:white;
          padding:40px;
          border-radius:10px;
          box-shadow:0 10px 30px rgba(0,0,0,0.1);
          width:320px;
          display:flex;
          flex-direction:column;
          gap:15px;
        }

        h1{
          text-align:center;
          color:#bfa66a;
        }

        input{
          padding:10px;
          border:1px solid #ddd;
          border-radius:6px;
        }

        button{
          padding:10px;
          background:#bfa66a;
          color:white;
          border:none;
          border-radius:6px;
          cursor:pointer;
        }

        .error{
          color:red;
          font-size:14px;
          text-align:center;
        }

      `}</style>

    </section>
  )
}