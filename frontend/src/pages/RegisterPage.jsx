import React, { useState } from "react";

function RegisterPage({ setPage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful");
      setPage("login");
    } catch (error) {
      console.error("Register error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Register</h2>
        <input type="text" name="name" placeholder="Enter name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} required />
        <button type="submit">Register</button>
        <p>
          Already have an account?{" "}
          <span onClick={() => setPage("login")} className="link-text">Login</span>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;


