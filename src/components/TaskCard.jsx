import React from 'react'
import {Square, CheckSquare, Trash2} from "lucide-react"

const TaskCard = ({ task, onToggleCompleted, onDeleteTask }) => {
  console.log(task);
  const { id, title, completed } = task;
  return (
    <div
      className="task-card"
      style={completed ? { textDecoration: "line-through" } : null}
    >
      <li>
        <span onClick={() => onToggleCompleted(id)}>
          {completed ? <CheckSquare /> : <Square />}
        </span>
        <span className='title'>
          {title}
        </span>
      </li>
      <Trash2 onClick={() => onDeleteTask(id)} />
      {/* <button onClick={() => onDeleteTask(id)}>Delete</button> */}
    </div>
  );
};

export default TaskCard