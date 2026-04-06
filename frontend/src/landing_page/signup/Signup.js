import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const navigate = useNavigate();

  // Reset form when switching mode
  useEffect(() => {
    setForm({ name: "", email: "", password: "" });
  }, [isLogin]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = isLogin
      ? "http://localhost:3002/login"
      : "http://localhost:3002/register";

    axios.post(url, form)
      .then((res) => {
        // Save auth data
        localStorage.setItem("userId", res.data.userId);
        localStorage.setItem("userName", res.data.userName);
        
        // Success feedback
        alert(res.data.message);
        
        // Proper redirect to Dashboard
        navigate("/dashboard");
      })
      .catch(err => alert(err.response?.data?.error || "Authentication failed"));
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f6f8"
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          padding: "30px",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          {isLogin ? "Login" : "Open a free account"}
        </h2>

        {!isLogin && (
          <input
            placeholder="Full Name"
            value={form.name}
            required
            onChange={e => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          required
          onChange={e => setForm({ ...form, email: e.target.value })}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          required
          onChange={e => setForm({ ...form, password: e.target.value })}
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500",
            marginTop: "10px"
          }}
        >
          {isLogin ? "Login to Kite" : "Sign up"}
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          style={{
            marginTop: "15px",
            cursor: "pointer",
            color: "#4f46e5",
            fontSize: "14px",
            fontWeight: "400"
          }}
        >
          {isLogin ? "New to Zerodha? Create an account" : "Already have an account? Login now"}
        </p>
      </form>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  fontSize: "14px",
  boxSizing: "border-box"
};

export default Signup;
