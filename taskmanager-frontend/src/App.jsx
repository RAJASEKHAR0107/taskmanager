import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskDetails from "./pages/TaskDetails";
import PrivateRoute from "./utils/PrivateRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2500} />

      <Routes>

        <Route
          path="/"
          element={token ? <Navigate to="/dashboard" replace /> : <Login />}
        />

        <Route
          path="/signup"
          element={token ? <Navigate to="/dashboard" replace /> : <Signup />}
        />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/task-form"
          element={
            <PrivateRoute>
              <TaskForm />
            </PrivateRoute>
          }
        />

        <Route
          path="/task-form/:id"
          element={
            <PrivateRoute>
              <TaskForm />
            </PrivateRoute>
          }
        />

        <Route
          path="/task/:id"
          element={
            <PrivateRoute>
              <TaskDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to={token ? "/dashboard" : "/"} replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;