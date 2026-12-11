import TaskCard from "./TaskCard";

const TaskGrid = ({ tasks, onDelete, onUpdateStatus,onEdit }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDelete={onDelete}
          onUpdateStatus={onUpdateStatus}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TaskGrid;
