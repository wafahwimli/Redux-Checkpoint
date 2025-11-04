import React from "react";
import { useDispatch } from "react-redux";
import { deleteTask, toggleDone } from "../redux/taskSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <div className="task">
      <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
        {task.text}
      </span>
      <div>
        <button onClick={() => dispatch(toggleDone(task.id))}>
          {task.done ? "Undo" : "Done"}
        </button>
        <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
      </div>
    </div>
  );
};

export default Task;
