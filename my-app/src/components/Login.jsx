import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(
      (u) => u.email === form.email && u.password === form.password
    );
    if (!user) {
      alert("Invalid credentials!");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>

      <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #fceabb, #f8b500);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .login-form {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
          text-align: center;
        }

        .login-form h2 {
          margin-bottom: 1.5rem;
          color: #333;
        }

        .login-form input {
          display: block;
          width: 100%;
          padding: 10px;
          margin-bottom: 1rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          outline: none;
          transition: border 0.2s;
        }

        .login-form input:focus {
          border-color: #f8b500;
        }

        .login-form button {
          width: 100%;
          padding: 10px;
          background: #f8b500;
          border: none;
          border-radius: 8px;
          color: white;
          font-size: 1rem;
          cursor: pointer;
          transition: background 0.3s;
        }

        .login-form button:hover {
          background: #e09e00;
        }
      `}</style>
    </div>
  );
}
