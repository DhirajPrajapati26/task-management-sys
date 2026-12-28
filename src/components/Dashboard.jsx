import React, { useEffect, useState } from 'react';
import api from '../api/api';
import socket from "../api/socket";

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchMyTasks = async () => {
      try {
        const res = await api.get('/tasks');
        setTasks(res.data.tasks || res.data || []);
      } catch (err) {
        setError('Failed to load your tasks.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyTasks();
  }, []);

  useEffect(() => {
    const handleTaskCreated = (newTask) => {
      setTasks((prev) => {
        const newId = newTask._id || newTask.id;
        // Avoid duplicates if the task is already in state
        if (prev.some((t) => (t._id || t.id) === newId)) return prev;
        return [newTask, ...prev];
      });

      setSuccess(`New task assigned: "${newTask.title}"`);
      setTimeout(() => setSuccess(""), 3000);
    };

    socket.on("taskCreated", handleTaskCreated);

    return () => {
      socket.off("taskCreated", handleTaskCreated);
    };
  }, []);

  const handleStatusChange = async (taskId, newStatus) => {
    setError('');
    setSuccess('');
    try {
      await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
      setTasks((prev) =>
        prev.map((task) =>
          (task._id || task.id) === taskId
            ? { ...task, status: newStatus }
            : task
        )
      );
      setSuccess('Task status updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task status.');
    }
  };

  const filteredTasks =
    filter === 'All' ? tasks : tasks.filter((t) => t.status === filter);

  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {user?.name || user?.email || 'User'}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Here are the tasks assigned to you.
        </p>
      </div>

      {success && (
        <div className="fixed top-5 right-5 z-50 px-4 py-3 text-sm font-medium text-green-800 bg-green-100 border border-green-300 rounded-lg shadow-md">
          {success}
        </div>
      )}

      {error && (
        <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">
          {error}
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">In Progress</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{inProgressCount}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{completedCount}</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 flex-wrap">
        {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-1.5 text-sm font-medium rounded-full border transition ${filter === status
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 font-medium">Task</th>
              <th className="px-6 py-3 font-medium">Priority</th>
              <th className="px-6 py-3 font-medium">Due Date</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  Loading tasks...
                </td>
              </tr>
            ) : filteredTasks.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  No tasks assigned yet.
                </td>
              </tr>
            ) : (
              filteredTasks.map((task) => {
                const taskId = task._id || task.id;
                return (
                  <tr key={taskId} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">{task.title}</p>
                      {task.description && (
                        <p className="text-xs text-gray-500 mt-0.5">
                          {task.description}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{task.priority}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : '-'}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(taskId, e.target.value)
                        }
                        className="px-3 py-1 text-xs font-medium border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;