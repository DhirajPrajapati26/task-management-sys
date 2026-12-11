import TaskGrid from "./TaskGrid";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [errorInfo, setErrorInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadTask = async () => {
    try {
      setLoading(true);
      setErrorInfo(null);

      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/tasks`, {
        credentials: "include",
        method: "GET",
      });
      if (!res.ok) throw new Error("Failed to load tasks");

      const data = await res.json();
      setTasks(data);
    } catch (error) {
      setErrorInfo("Error loading tasks", error);
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTask();
  }, []);

  const handleDelete = async (taskId) => {
    try {
      if (confirm("Are you sure you want to delete")) {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${taskId}`,
          {
            method: "DELETE",
            credentials: "include",
          },
        );
        if (res.ok) {
          setTasks((prev) => prev.filter((n) => n._id !== taskId));
        } else {
          alert("Not authorized to delete task");
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleStatus = async (taskId, status) => {
    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${taskId}/status`,
      {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      },
    );
    console.log(res.ok);
    const updatedTask = await res.json();

    setTasks((prevTasks) => {
      return prevTasks.map((task) =>
        task._id === updatedTask._id ? updatedTask : task,
      );
    });
  };

  const handleEdit = async (taskId, task) => {
    navigate("/create", {
      state: { taskId, task },
    });
  };

  if (loading) return <h2 className="text-center">Loading...</h2>;
  if (errorInfo) return <h2 className="text-center">{errorInfo}</h2>;

  return (
    <div>
      {tasks.length > 0 ? (
        <TaskGrid
          tasks={tasks}
          onDelete={handleDelete}
          onUpdateStatus={handleStatus}
          onEdit={handleEdit}
        />
      ) : (
        <div className="text-2xl mt-5 font-semibold">No tasks yet</div>
      )}
    </div>
  );
};

export default TaskPage;

{
  /* {tasks.map((item, index) => {
        return (
          <div key={index}>
            <div>{item.title}</div>
            <div>{item.description}</div>
            <div>{item.status}</div>
            <div>{item.priority}</div>
            <div className="bottom-5">{new Date(item.date).toLocaleDateString("en-GB")}</div>

          </div>
        );
      })} */
}
