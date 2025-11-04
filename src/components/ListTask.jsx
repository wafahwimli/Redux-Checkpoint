import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const filter = useSelector((state) => state.tasks.filter);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.done;
    if (filter === "not-done") return !task.done;
    return true;
  });

  return (
    <div className="list-task">
      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      ) : (
        <p>No tasks to display</p>
      )}
    </div>
  );
};

export default ListTask;
