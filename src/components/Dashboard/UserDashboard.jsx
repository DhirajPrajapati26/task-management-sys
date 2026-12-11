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

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // ===== LOAD USER TASKS =====
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/tasks`,
          {
            credentials: "include",
          },
        );

        const data = await res.json();
        setTasks(data);
      } catch (err) {
        setError("Failed to load your tasks");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // ===== STATS =====
  const total = tasks.length;

  const pending = tasks.filter((t) => t.status === "pending").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  const upcoming = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) > new Date(),
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ===== HEADER ===== */}
      <header className="bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">User Dashboard</h1>
            <p className="text-sm text-emerald-100">Welcome, {user?.email}</p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      </header>

      {/* ===== MAIN ===== */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {loading && (
          <div className="text-center text-gray-500">
            Loading your dashboard...
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded">{error}</div>
        )}

        {!loading && !error && (
          <>
            {/* ===== STATS ===== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <StatCard
                label="My Tasks"
                value={total}
                color="text-green-600"
                icon="📋"
              />

              <StatCard
                label="Pending"
                value={pending}
                color="text-yellow-500"
                icon="⏳"
              />

              <StatCard
                label="In Progress"
                value={inProgress}
                color="text-blue-600"
                icon="🚧"
              />

              <StatCard
                label="Completed"
                value={completed}
                color="text-purple-600"
                icon="✅"
              />

              <StatCard
                label="Upcoming Deadlines"
                value={upcoming}
                color="text-red-500"
                icon="⏰"
              />
            </div>

            {/* ===== ACTIONS ===== */}
            <section className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/tasks"
                  className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition"
                >
                  📋 View My Tasks
                </Link>

                <Link
                  to="/request"
                  className="bg-emerald-600 text-white px-5 py-3 rounded-lg hover:bg-emerald-700 transition"
                >
                  📝 Request New Task
                </Link>
              </div>
            </section>

            {/* ===== INFO ===== */}
            <section className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-2">Your Workspace</h2>

              <p className="text-gray-600 text-sm leading-relaxed">
                Track tasks assigned to you, update progress, and complete work
                efficiently. Keep statuses updated so admins can monitor flow.
              </p>
            </section>

            {/* ===== ACTIVITY PLACEHOLDER ===== */}
            <section className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-semibold mb-2">Recent Activity</h2>

              <div className="text-gray-400 text-sm italic">
                No recent activity available.
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
