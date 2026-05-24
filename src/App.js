import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import './App.css';

// --- Redux Slice ---
const taskSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      if (action.payload.trim() !== '') {
        state.push(action.payload);
      }
    },
  },
});

const { addTask } = taskSlice.actions;

// --- Redux Store ---
export const store = configureStore({
  reducer: {
    tasks: taskSlice.reducer,
  },
});

// --- React Component ---
function App() {
  const [task, setTask] = useState('');
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks);

  const handleAddTask = () => {
    dispatch(addTask(task));
    setTask('');
  };

  return (
    <div className="App">
      <div className="app-card">
        <h2>Task Manager</h2>
        <div className="input-row">
          <input
            className="task-input"
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task"
          />
          <button className="task-button" onClick={handleAddTask}>
            Add Task
          </button>
        </div>
        <ul className="task-list">
          {tasks.map((t, index) => (
            <li key={index}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
