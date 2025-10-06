import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onDelete, onComplete, onImportant }) => {
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet ✨</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onComplete={onComplete}
          onImportant={onImportant}
        />
      ))}
    </div>
  );
};

export default TaskList;
