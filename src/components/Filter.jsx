import React from "react";
import { useDispatch } from "react-redux";
import { setFilter } from "../redux/taskSlice";

const Filter = () => {
  const dispatch = useDispatch();

  return (
    <div className="filter">
      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("done"))}>Done</button>
      <button onClick={() => dispatch(setFilter("not-done"))}>Not Done</button>
    </div>
  );
};

export default Filter;
