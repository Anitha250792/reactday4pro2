// src/App.jsx
import React from 'react';
import TaskList from './components/TaskList';

const App = () => {
  const tasks = [
    'Learn React',
    'Build a React App',
    'Test the Task List Component',
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>My React App</h1>
      <TaskList tasks={tasks} />
    </div>
  );
};

export default App;
