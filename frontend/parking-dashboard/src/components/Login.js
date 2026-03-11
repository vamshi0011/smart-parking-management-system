import React, { useState } from "react";
import { loginUser } from "../services/api";
import "./Login.css";

function Login({ onLogin }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const res = await loginUser({
        username,
        password
      });

      if (res.data.success) {

        localStorage.setItem("loggedIn","true");

        onLogin();

      } else {

        alert(res.data.message);

      }

    } catch (error) {

      alert("Backend connection failed");

    }

  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h2 className="login-title">
          Smart Parking System
        </h2>

        <p className="login-subtitle">
          Admin Login
        </p>

        <input
          className="login-input"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          className="login-input"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="login-button"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;