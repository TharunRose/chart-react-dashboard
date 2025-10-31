import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ onLogout }) {
  const navigate = useNavigate();
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow rounded mb-4">
      <div>
        <h1 className="text-lg font-semibold">User Dashboard</h1>
        <p className="text-sm text-gray-500">Welcome to your dashboard</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          className="px-3 py-1 border rounded"
          onClick={() => navigate("/dashboard")}
        >
          Home
        </button>
        <button
          className="px-3 py-1 bg-red-500 text-white rounded"
          onClick={() => {
            onLogout();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
