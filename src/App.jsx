import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const [auth, setAuth] = useState(() => {
    return localStorage.getItem("mock_token") ? true : false;
  });

  const handleLogin = (token) => {
    localStorage.setItem("mock_token", token);
    setAuth(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("mock_token");
    setAuth(false);
  };



  return (
    <Routes>
      <Route path="/" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isAuth={auth}>
            <Dashboard onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Login onLogin={handleLogin} />} />
    </Routes>
  );
}
