import { useFinance } from "../context/FinanceContext";
import { useState } from "react";

export default function RoleSwitcher() {
  const { role, setRole } = useFinance();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAdminAccess = () => {
    if (password === "admin123") {
      setRole("admin");
      setPassword("");
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  const handleLogout = () => {
    setRole("viewer");
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="font-medium">Role:</span>

      {/* Current Role Badge */}
      <span
        className={`px-3 py-1 rounded text-sm ${
          role === "admin"
            ? "bg-green-200 text-green-800"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        {role}
      </span>

      {/* Viewer → Become Admin */}
      {role === "viewer" && (
        <>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border px-2 py-1 rounded"
          />

          <button
            onClick={handleAdminAccess}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Become Admin
          </button>
        </>
      )}

      {/* Admin → Logout */}
      {role === "admin" && (
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      )}

      {/* Error Message */}
      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
    </div>
  );
}