import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Recipes from "./components/Recipes";
import PublicFeed from "./components/PublicFeed";
import Settings from "./components/Settings";
import Home from "./components/Home";

export function App() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div>
      {currentUser && <Navbar />}
      <Routes>
        <Route path="/" element={<Navigate to={currentUser ? "/dashboard" : "/login"} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/public" element={<PublicFeed />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/home" element={<Home/>}/>
      </Routes>
    </div>
  );
}

// export default App;
