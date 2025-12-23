import React from 'react';
import AddTache from './components/AddTache';
import ListTasks from './components/ListTasks';
import CompletedCount from './components/CompletedCount';
import BulkActions from './components/BulkActions';

function App() {
  return (
    <div className="app-container">
      <h1>Todo List</h1>
      <AddTache />
      <ListTasks />
      <CompletedCount />
      <BulkActions />
    </div>
  );
}

export default App;