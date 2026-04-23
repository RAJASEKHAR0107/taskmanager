import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("ROLE_EMPLOYEE");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    const cleanUsername = username.trim();
    const cleanPassword = password.trim();

    if (!cleanUsername || !cleanPassword) {
      toast.error("All fields are required");
      return false;
    }

    if (!cleanUsername.endsWith("@gmail.com")) {
      toast.error("Username must contain @gmail.com");
      return false;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(cleanPassword)) {
      toast.error(
        "Password must be 8+ characters with 1 capital letter and 1 number"
      );
      return false;
    }

    return true;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      await api.post("/auth/register", {
        username: username.trim(),
        password: password.trim(),
        role
      });

      toast.success("Registered successfully");
      navigate("/");

    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 space-y-6">

        <h2 className="text-2xl font-bold text-center text-gray-700">
          Signup
        </h2>

        <div className="relative">
          <input
            type="text"
            placeholder=" "
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="peer w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <label
            className="absolute left-3 top-3 bg-white px-1 text-gray-400 transition-all
            peer-focus:-top-2 peer-focus:text-sm peer-focus:text-green-500
            peer-[&:not(:placeholder-shown)]:-top-2
            peer-[&:not(:placeholder-shown)]:text-sm"
          >
            Username
          </label>
        </div>

        <div className="relative">
          <input
            type="password"
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="peer w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <label
            className="absolute left-3 top-3 bg-white px-1 text-gray-400 transition-all
            peer-focus:-top-2 peer-focus:text-sm peer-focus:text-green-500
            peer-[&:not(:placeholder-shown)]:-top-2
            peer-[&:not(:placeholder-shown)]:text-sm"
          >
            Password
          </label>
        </div>

        <select
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="ROLE_EMPLOYEE">Employee</option>
          <option value="ROLE_ADMIN">Admin</option>
        </select>

        <button
          onClick={handleSignup}
          disabled={loading}
          className={`w-full text-white py-2 rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;