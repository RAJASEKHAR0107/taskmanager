import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast.error("Username and Password required");
      return;
    }

    try {
      const res = await api.post("/auth/login", {
        username,
        password
      });

      const token = res.data.token;
      const loggedUser = res.data.username;

      let role = res.data.role;

      if (!role) {
        role = username.toLowerCase().includes("admin")
          ? "ROLE_ADMIN"
          : "ROLE_EMPLOYEE";
      }

      localStorage.setItem("token", token);
      localStorage.setItem("username", loggedUser);
      localStorage.setItem("role", role);

      toast.success("Login successful");
      navigate("/dashboard");

    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 space-y-6">

        <h2 className="text-2xl font-bold text-center text-gray-700">
          Login
        </h2>

        <div className="relative">
          <input
            type="text"
            placeholder=" "
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="peer w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="absolute left-3 top-3 text-gray-400 bg-white px-1 transition-all
            peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500
            peer-[&:not(:placeholder-shown)]:-top-2
            peer-[&:not(:placeholder-shown)]:text-sm
            peer-[&:not(:placeholder-shown)]:text-blue-500">
            Username
          </label>
        </div>

        <div className="relative">
          <input
            type="password"
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="peer w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="absolute left-3 top-3 text-gray-400 bg-white px-1 transition-all
            peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500
            peer-[&:not(:placeholder-shown)]:-top-2
            peer-[&:not(:placeholder-shown)]:text-sm
            peer-[&:not(:placeholder-shown)]:text-blue-500">
            Password
          </label>
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <span
            className="text-blue-600 font-medium cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Signup
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;