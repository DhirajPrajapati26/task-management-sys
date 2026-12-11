import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const TaskCard = ({ task, onUpdateStatus, onDelete, onEdit }) => {
  const { user } = useContext(AuthContext);

  const statusColors = {
    pending: "bg-gray-100 text-gray-700",
    "in-progress": "bg-yellow-100 text-yellow-800",
    completed: "bg-green-100 text-green-800",
  };

  return (
    <div className="bg-white rounded-xl  shadow hover:shadow-lg transition p-4 relative border">
      {/* Top Section */}
      <div className="flex  justify-between items-start  mb-2">
        <h3 className="font-semibold text-lg text-gray-800 break-words overflow-hidden whitespace-pre-wrap max-w-full ">
          {task.title}
        </h3>

        {/* Status Badge */}
        <span
          className={`px-2 py-1 ml-5 text-xs max-w-full rounded-full whitespace-nowrap  capitalize ${statusColors[task.status]}`}
        >
          {task.status}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-3 break-words whitespace-pre-wrap overflow-hidden max-w-full">
        {task.description}
      </p>

      {/* Info Row */}
      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
        <span>
          Priority: <b>{task.priority}</b>
        </span>

        {task.assignedTo && (
          <span>
            Assigned: <b>{task.assignedTo.email}</b>
          </span>
        )}

        <span>
          Due: <b>{new Date(task.dueDate).toLocaleDateString("en-GB")}</b>
        </span>
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2 mt-2">
        {/* USER ACTIONS ONLY */}
        {user?.role !== "admin" && (
          <>
            {task.status === "pending" && (
              <button
                onClick={() => onUpdateStatus(task._id, "in-progress")}
                className="px-3 py-1 text-sm bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Start
              </button>
            )}

            {task.status === "in-progress" && (
              <button
                onClick={() => onUpdateStatus(task._id, "completed")}
                className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
              >
                Complete
              </button>
            )}
          </>
        )}

        {/* ADMIN ACTION */}
        {user?.role === "admin" && (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task._id, task)}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
