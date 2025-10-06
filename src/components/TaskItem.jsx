import React from "react";
import { motion } from "framer-motion";

const TaskItem = ({ task, onDelete, onComplete, onImportant }) => {
  return (
    <motion.div
      className={`task-item ${task.completed ? "completed" : ""} ${task.important ? "important" : ""}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onComplete(task.id)}
        />
        <span>{task.text}</span>
      </div>
      <div className="task-actions">
        <button onClick={() => onImportant(task.id)}>⭐</button>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </motion.div>
  );
};

export default TaskItem;
