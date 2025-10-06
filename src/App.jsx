import React, { useState, useEffect } from "react";
import "./styles/App.scss";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Task actions
  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks([{ id: Date.now(), text, completed: false, important: false }, ...tasks]);
  };

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const toggleComplete = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const toggleImportant = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, important: !t.important } : t)));

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className={`app-container ${theme}`}>
      <header className="app-header">
        <h1 className="title">✨ To-Do List</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <TaskForm onAdd={addTask} />
      <FilterBar setFilter={setFilter} current={filter} />
      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onComplete={toggleComplete}
        onImportant={toggleImportant}
      />
    </div>
  );
};

export default App;
