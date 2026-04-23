import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "";
  const username = localStorage.getItem("username") || "";

  const isAdmin =
    role === "ADMIN" ||
    role === "ROLE_ADMIN";

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-lg shadow-md px-6 py-3 flex justify-between items-center">

      <div className="leading-tight">
        <h1 className="text-2xl font-bold text-blue-600">
          Task Manager
        </h1>

        {username && (
          <p className="text-sm text-gray-500">
            Welcome, <span className="font-medium">{username}</span>
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">

        {isAdmin && (
          <button
            onClick={() => navigate("/task-form")}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Add Task
          </button>
        )}

        <button
          onClick={logout}
          className="p-2 rounded-full hover:bg-red-100 text-red-600 transition"
          title="Logout"
        >
          <LogOut size={20} />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;