import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    // 🚀 Later: connect to Spring Boot API
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "#f9fafb"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "400px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#f97316" }}>Login</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              style={{
                width: "100%", padding: "12px",
                borderRadius: "8px", border: "1px solid #ddd",
                outline: "none", fontSize: "14px"
              }}
            />
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Password</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              required 
              style={{
                width: "100%", padding: "12px",
                borderRadius: "8px", border: "1px solid #ddd",
                outline: "none", fontSize: "14px"
              }}
            />
          </div>
          <button type="submit" style={{
            width: "100%", padding: "12px",
            background: "#f97316", border: "none",
            borderRadius: "8px", color: "white",
            fontWeight: "bold", fontSize: "16px",
            cursor: "pointer", transition: "0.2s"
          }}>
            Login
          </button>
        </form>
        <p style={{ marginTop: "20px", textAlign: "center", fontSize: "14px" }}>
          Don’t have an account? <Link to="/register" style={{ color: "#f97316", fontWeight: "600" }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
