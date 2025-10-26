import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({
    Stud_name: "",
    Age: "",
    Gmail: "",
    Password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/register", form);
      setMessage(" Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed";
      setMessage(` ${msg}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-blue-500">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">
          Student Registration
        </h2>
        {message && (
          <p
            className={`text-center mb-3 ${
              message.startsWith("✅") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
            value={form.Stud_name}
            onChange={(e) => setForm({ ...form, Stud_name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Age"
            className="w-full border p-2 rounded"
            value={form.Age}
            onChange={(e) => setForm({ ...form, Age: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
            value={form.Gmail}
            onChange={(e) => setForm({ ...form, Gmail: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            value={form.Password}
            onChange={(e) => setForm({ ...form, Password: e.target.value })}
            required
          />

          <button
            type="submit"
            className="w-full bg-green-400 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-3">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
