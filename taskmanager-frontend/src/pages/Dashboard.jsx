import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";
import TaskDetails from "./TaskDetails";
import { toast } from "react-toastify";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [hasNext, setHasNext] = useState(false);

  const size = 5;

  const fetchTasks = async () => {
    setLoading(true);

    try {
      const res = await api.get("/tasks", {
        params: { search, status, page, size }
      });

      const data = res.data;

      if (Array.isArray(data)) {
        setTasks(data);
        setHasNext(data.length === size);
      } else if (Array.isArray(data.content)) {
        setTasks(data.content);
        setHasNext(!data.last);
      } else {
        setTasks([]);
        setHasNext(false);
      }

    } catch (err) {
      toast.error("Failed to load tasks");
      setTasks([]);
      setHasNext(false);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, status, page]);

  return (
    <div className="min-h-screen bg-gray-100 relative">

      <Navbar />

      <div className="pt-20 pb-24 px-6 max-w-6xl mx-auto">

        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          Dashboard
        </h2>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => {
              setPage(0);
              setSearch(e.target.value);
            }}
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={status}
            onChange={(e) => {
              setPage(0);
              setStatus(e.target.value);
            }}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Status</option>
            <option value="PENDING">PENDING</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
          </select>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6">
          {loading ? (
            <p className="text-center text-gray-500">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="text-center text-gray-500">No tasks found</p>
          ) : (
            <TaskList tasks={tasks} onSelectTask={setSelectedTaskId} />
          )}
        </div>

      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md px-6 py-4 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">

          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
            disabled={page === 0}
            className="px-4 py-2 bg-gray-300 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>

          <span className="font-medium text-gray-700">
            Page {page + 1}
          </span>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={!hasNext}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            Next
          </button>

        </div>
      </div>

      {selectedTaskId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <TaskDetails
            id={selectedTaskId}
            onClose={() => setSelectedTaskId(null)}
            refreshTasks={fetchTasks}
          />
        </div>
      )}
    </div>
  );
}

export default Dashboard;