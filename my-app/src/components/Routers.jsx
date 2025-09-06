// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

// Pages
function Home() {
  return <h2>🏠 Home Page</h2>;
}

function About() {
  return <h2>ℹ️ About Page</h2>;
}

function Kontacts() {
  return <h2>📞 Contact Page</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ marginBottom: "20px" }}>
          <NavLink to="/" style={{ marginRight: "15px" }}>
            Home
          </NavLink>
          <NavLink to="/about" style={{ marginRight: "15px" }}>
            About
          </NavLink>

          <NavLink to="/contact" style={{marginRight: "15px"}}>
            Kontacts
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Kontacts />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

