import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="logo">🍲 RecipeApp</div>
      <nav className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/recipes">Recipes</Link>
        <Link to="/public">Public Feed</Link>
        <Link to="/settings">Settings</Link>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 24px;
          background: linear-gradient(90deg, #f8b500, #fceabb);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .logo {
          font-size: 1.4rem;
          font-weight: bold;
          color: #333;
        }

        .nav-links {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: #e09e00;
        }

        .nav-links button {
          padding: 6px 12px;
          border: none;
          background: #e74c3c;
          color: white;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.3s;
        }

        .nav-links button:hover {
          background: #c0392b;
        }
      `}</style>
    </header>
  );
}
