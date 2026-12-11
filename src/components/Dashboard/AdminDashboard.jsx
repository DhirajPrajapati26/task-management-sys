import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const StatCard = ({ label, value, color, icon }) => (
  <div className="bg-white p-5 rounded-xl shadow border border-slate-100 hover:shadow-md transition">
    <div className="flex justify-between items-center">
      <p className="text-sm text-gray-500">{label}</p>
      <span className="text-xl">{icon}</span>
    </div>
    <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
  </div>
);

const AdminDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // ===== LOAD DATA =====
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [taskRes, userRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_BACKEND_URL}/api/tasks`, {
            credentials: "include",
          }),
          fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users`, {
            credentials: "include",
          }),
        ]);

        const taskData = await taskRes.json();
        const userData = await userRes.json();

        setTasks(taskData);
        setUsers(userData);
      } catch (err) {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ===== STATS CALCULATION =====
  const totalTasks = tasks.length;
  const totalUsers = users.length;
  // console.log(users)
  const pending = tasks.filter((t) => t.status === "pending").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  // ===== UI =====
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ===== HEADER ===== */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-blue-100">Welcome back, {user?.email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      </header>

      {/* ===== CONTENT ===== */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {loading && (
          <div className="text-center text-gray-500">Loading dashboard...</div>
        )}

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded">{error}</div>
        )}

        {!loading && !error && (
          <>
            {/* ===== STATS ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <StatCard
                label="Total Tasks"
                value={totalTasks}
                color="text-blue-600"
                icon="📋"
              />

              <StatCard
                label="Total Users"
                value={totalUsers}
                color="text-green-600"
                icon="👤"
              />

              <StatCard
                label="Pending Tasks"
                value={pending}
                color="text-yellow-500"
                icon="⏳"
              />

              <StatCard
                label="Completed"
                value={completed}
                color="text-purple-600"
                icon="✅"
              />
            </div>

            {/* ===== ACTIONS ===== */}
            <section className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/create"
                  className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  ➕ Create Task
                </Link>

                <Link
                  to="/tasks"
                  className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 transition"
                >
                  📋 View Tasks
                </Link>

                <Link
                  to="/users"
                  className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition"
                >
                  👥 Manage Users
                </Link>
              </div>
            </section>

            {/* ===== RECENT INFO ===== */}
            <section className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-2">System Overview</h2>

              <p className="text-gray-600 text-sm leading-relaxed">
                As an administrator you can create, assign and monitor tasks.
                Track user progress and manage overall workflow from this panel.
              </p>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
