import { useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";

const CreateTask = () => {
  const today = new Date().toISOString().split("T")[0];
  const { user, authLoading } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");
  const [errorInfo, setErrorInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const editingTask = location.state?.task;
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    dueDate: today,
  });

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate ? editingTask.dueDate.split("T")[0] : "",
        assignedTo: editingTask.assignedTo._id || editingTask.assignedTo || "",
      });
      setAssignedTo(
        editingTask.assignedTo?._id || editingTask.assignedTo || "",
      );
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (user?.role === "admin") {
      fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users`, {
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => setUsers(data))
        .catch(console.error);
    }
  }, [user?.role]);

  if (authLoading) {
    return <div className="text-center mt-10">Loading</div>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorInfo(null);

      const payload = {
        title: form.title,
        description: form.description,
        priority: form.priority,
        dueDate: form.dueDate,
        assignedTo,
      };

      if (user?.role === "admin" && assignedTo) {
        payload.assignedTo = assignedTo;
      }

      const url = editingTask
        ? `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${editingTask._id}`
        : `${import.meta.env.VITE_BACKEND_URL}/api/tasks`;

      const method = editingTask ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Create failed");
      alert("Task added successfully");
      setForm({
        title: "",
        description: "",
        priority: "",
        dueDate: today,
      });
      setAssignedTo("");
      navigate("/tasks");
    } catch (error) {
      console.log(error);
      setErrorInfo("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex w-full items-center justify-center">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg">
        <div className="font-semibold mb-5 text-xl">Create Task</div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label className="">Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              placeholder="Title"
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={form.description}
              placeholder="Description"
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label>Priority</label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              placeholder="Priority"
              id=""
              required
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" disabled>
                Select priority
              </option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {user?.role === "admin" && (
            <div className="flex flex-col gap-1">
              <label>AssignedTo</label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Assign to user</option>

                {users.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.email}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <label>DueDate</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              min={today}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            {errorInfo && (
              <div className="text-red-700 text-lg text-center">
                {errorInfo}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 rounded-lg p-2 text-white hover:bg-blue-700 font-medium mt-2"
            >
              {loading ? "Saving..." : editingTask ? "Update Task" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
