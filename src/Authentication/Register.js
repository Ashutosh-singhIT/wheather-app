import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    password: "",
    cookType: "Multi-cuisine",
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Data:", formData);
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
        maxWidth: "450px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#f97316" }}>Creator Registration</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{
              width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", outline: "none"
            }}/>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} required style={{
              width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", outline: "none"
            }}/>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Phone</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={{
              width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", outline: "none"
            }}/>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{
              width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", outline: "none"
            }}/>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{
              width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", outline: "none"
            }}/>
          </div>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "600", marginBottom: "6px", display: "block" }}>Type of Cook</label>
            <select name="cookType" value={formData.cookType} onChange={handleChange} style={{
              width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", outline: "none"
            }}>
              <option value="veg">Vegetarian</option>
              <option value="nonveg">Non-Vegetarian</option>
              <option value="allrounder">Multi-cuisine</option>
            </select>
          </div>
          <button type="submit" style={{
            width: "100%", padding: "12px",
            background: "#f97316", border: "none",
            borderRadius: "8px", color: "white",
            fontWeight: "bold", fontSize: "16px",
            cursor: "pointer", transition: "0.2s"
          }}>
            Register
          </button>
        </form>
        <p style={{ marginTop: "20px", textAlign: "center", fontSize: "14px" }}>
          Already have an account? <Link to="/login" style={{ color: "#f97316", fontWeight: "600" }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
