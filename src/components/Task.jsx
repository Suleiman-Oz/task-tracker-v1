import React, { useState } from "react";
import TaskCard from "./TaskCard";

const Task = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const handleAddTask = () => {
    if (title.trim()) {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          title: title.trim(),
          completed: false,
        },
      ]);
      setTitle("");
    } else {
      alert("Task Content are Required");
    }
  };
  const handleToggleCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const handleDeleteTask = (id) => {
    setTasks([...tasks.filter((task) => task.id !== id)]);
  };

  return (
    <div>
        <h1>Task Tracker</h1>
      <div className="input-container">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Start writing and press enter to create task"
          className="input"
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>
      {tasks.length === 0 ? (
        <p style={{fontSize: "25px"}}>No tasks here</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleCompleted={handleToggleCompleted}
            onDeleteTask={handleDeleteTask}
          />
        ))
      )}
    </div>
  );
};

export default Task;
