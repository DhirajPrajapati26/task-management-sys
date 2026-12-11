import Signup from "./components/Authentication/Signup";
import Login from "./components/authentication/Login";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import UserDashboard from "./components/Dashboard/UserDashboard";
import Home from "./components/Dashboard/Home";
import CreateTask from "./components/Task/CreateTask";
import TaskPage from "./components/Task/TaskPage";
import UserPage from "./components/UserPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import { useContext } from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const auth = useContext(AuthContext);

  if (!auth) return null;

  const { loading, user } = auth;
  if (loading) return <h2>Loading....</h2>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<PrivateRoute>{<Home />}</PrivateRoute>} />
          <Route
            path="/admin"
            element={<PrivateRoute>{<AdminDashboard />}</PrivateRoute>}
          />
          <Route
            path="/user"
            element={<PrivateRoute>{<UserDashboard />}</PrivateRoute>}
          />
          <Route
            path="/create"
            element={<PrivateRoute>{<CreateTask />}</PrivateRoute>}
          />
          <Route
            path="/tasks"
            element={<PrivateRoute>{<TaskPage />}</PrivateRoute>}
          />
          <Route
            path="/users"
            element={<PrivateRoute>{<UserPage />}</PrivateRoute>}
          />

          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
