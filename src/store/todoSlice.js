import { createSlice } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",
  initialState: [
    { id: 1, description: "Learn Redux", isDone: false },
    { id: 2, description: "Build Todo App", isDone: true },
  ],
  reducers: {
    addTodo: (state, action) => {
      state.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.isDone = !todo.isDone;
    },
    editTodo: (state, action) => {
      const { id, description } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) todo.description = description;
    },
  },
});

export const { addTodo, toggleTodo, editTodo } = todosSlice.actions;
export default todosSlice.reducer;
