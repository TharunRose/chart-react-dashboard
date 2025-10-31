import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Hardcoded credentials
const MOCK_USER = { email: "admin@test.com", password: "password123" };

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      onLogin("token-123");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials — try admin@test.com / password123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in to Dashboard</h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              placeholder="admin@test.com"
            />
          </div>
          <div>
            <label className="block text-sm">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              placeholder="password123"
            />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
            Sign in
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600">
          Test with <strong>admin@test.com</strong> /{" "}
          <strong>password123</strong>
        </p>
      </div>
    </div>
  );
}
