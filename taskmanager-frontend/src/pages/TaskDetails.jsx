import { useEffect, useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

function TaskDetails({ id, onClose, refreshTasks }) {
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PENDING");

  const role = localStorage.getItem("role") || "";

  const isAdmin =
    role === "ADMIN" ||
    role === "ROLE_ADMIN";

  const isEmployee =
    role === "EMPLOYEE" ||
    role === "ROLE_EMPLOYEE";

  const fetchTask = async () => {
    try {
      const res = await api.get(`/tasks/${id}`);

      setTask(res.data);
      setTitle(res.data.title);
      setDescription(res.data.description);
      setStatus(res.data.status);

    } catch (err) {
      toast.error("Failed to load task");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted successfully");
      refreshTasks();
      onClose();

    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const handleUpdate = async () => {
    if (!title.trim() || !description.trim()) {
      toast.error("All fields are required");
      return;
    }

    try {
      await api.put(`/tasks/${id}`, {
        title,
        description,
        status
      });

      toast.success("Task updated successfully");
      setIsEditing(false);
      refreshTasks();
      fetchTask();

    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  const getStatusStyle = (value) => {
    switch (value) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "IN_PROGRESS":
        return "bg-yellow-100 text-yellow-700";
      case "PENDING":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg w-[420px]">
        <p>Loading...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg w-[420px]">
        <p>No task found</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-[420px] space-y-4">

      {!isEditing ? (
        <>
          <h2 className="text-2xl font-bold text-gray-800">
            {task.title}
          </h2>

          <p className="text-gray-600">
            <span className="font-semibold">Description:</span>{" "}
            {task.description}
          </p>

          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusStyle(task.status)}`}
          >
            {task.status}
          </span>

          <div className="flex justify-between mt-6">

            <button
              onClick={onClose}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              Close
            </button>

            <div className="flex gap-2">

              {isEmployee && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  Update
                </button>
              )}

              {isAdmin && (
                <button
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              )}

            </div>

          </div>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-gray-700 text-center">
            Update Task
          </h2>

          <input
            className="w-full p-3 border rounded-lg"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full p-3 border rounded-lg"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="w-full p-3 border rounded-lg"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="PENDING">PENDING</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>

          <div className="flex justify-between mt-6">

            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              onClick={handleUpdate}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>

          </div>
        </>
      )}
    </div>
  );
}

export default TaskDetails;