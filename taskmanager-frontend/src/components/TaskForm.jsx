import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PENDING");

  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  const role = localStorage.getItem("role");
  const isAdmin = role === "ADMIN" || role === "ROLE_ADMIN";

  useEffect(() => {
    if (id) {
      api.get(`/tasks/${id}`)
        .then((res) => {
          setTitle(res.data.title);
          setDescription(res.data.description);
          setStatus(res.data.status);
        })
        .catch((err) => {
          if (err.response?.status === 401 || err.response?.status === 403) {
            localStorage.clear();
            navigate("/");
            return;
          }

          toast.error("Failed to load task");
        });
    }
  }, [id, navigate]);

  useEffect(() => {
    if (isAdmin && !id) {
      api.get("/users")
        .then((res) => setUsers(res.data))
        .catch((err) => {
          if (err.response?.status === 401 || err.response?.status === 403) {
            localStorage.clear();
            navigate("/");
            return;
          }

          toast.error("Failed to load users");
        });
    }
  }, [isAdmin, id, navigate]);

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) {
      toast.error("All fields are required");
      return;
    }

    if (!id && !isAdmin) {
      toast.error("Only Admin can create tasks");
      return;
    }

    if (!id && isAdmin && !assignedTo) {
      toast.error("Please select a user");
      return;
    }

    setLoading(true);

    try {
      if (id) {
        await api.put(`/tasks/${id}`, {
          title: title.trim(),
          description: description.trim(),
          status
        });

        toast.success("Task updated successfully");

      } else {
        await api.post("/tasks", {
          title: title.trim(),
          description: description.trim(),
          status,
          assignedTo
        });

        toast.success("Task created successfully");
      }

      navigate("/dashboard");

    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        navigate("/");
        return;
      }

      toast.error(err.response?.data?.message || "Operation failed");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-[420px] space-y-5 relative">

        <button
          onClick={() => navigate("/dashboard")}
          className="absolute top-4 left-4 text-sm text-blue-600 hover:underline"
        >
          Back
        </button>

        <h2 className="text-2xl font-bold text-center text-gray-700">
          {id ? "Update Task" : "Create Task"}
        </h2>

        <input
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="4"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="PENDING">PENDING</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        {!id && isAdmin && (
          <select
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
          >
            <option value="">Select User</option>

            {users.map((user, index) => (
              <option key={index} value={user}>
                {user}
              </option>
            ))}
          </select>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full p-3 text-white rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Processing..." : "Submit"}
        </button>

      </div>
    </div>
  );
}

export default TaskForm;