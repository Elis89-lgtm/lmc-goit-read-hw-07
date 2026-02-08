import axios from "axios";

import { createAsyncThunk } from "@reduxjs/toolkit";

// GET @ /tasks
export const fetchTasks = createAsyncThunk(
  "tasks/fetchAll",
  // Используем символ подчеркивания как имя первого параметра,
  // потому что в этой операции он нам не нужен
  async (_, thunkAPI) => {
    try {
      const res = await axios.get("/tasks");
      return res.data;
    } catch (e) {
      // При ошибке запроса возвращаем промес
      // который будет отклонен с текстом ошибки
      return thunkAPI.rejectWithValue(e.message);
    }
  },
);
// POST @ /tasks
export const addTask = createAsyncThunk(
  "tasks/addTask",

  async (text, thunkAPI) => {
    try {
      const response = await axios.post("/tasks", { text });
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  },
);
// DELETE @ /tasks/:id
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",

  async (taskId, thunkAPI) => {
    try {
      const response = await axios.delete(`/tasks/${taskId}`);
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  },
);

export const toggleCompleted = createAsyncThunk(
  "tasks/toggleCompleted",

  async (task, thunkAPI) => {
    try {
      const response = await axios.patch(`/tasks/${task.id}`, {
        completed: !task.completed,
      });
      return response.data;
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message);
    }
  },
);
