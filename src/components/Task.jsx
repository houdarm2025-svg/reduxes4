import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editTask, deleteTask, toggleComplete } from '../Redux/ActionsCreators';
import { FaEdit, FaTrash } from 'react-icons/fa';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.task);
  const dispatch = useDispatch();

  const handleEdit = () => {
    if (isEditing && newText.trim()) {
      dispatch(editTask(task.id, newText));
    }
    setIsEditing(!isEditing);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleToggle = () => {
    dispatch(toggleComplete(task.id));
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        className="complete-checkbox"
      />
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span className="task-text">{task.task}</span>
      )}
      <div className="task-actions">
        <FaEdit onClick={handleEdit} className="edit-icon" />
        <FaTrash onClick={handleDelete} className="delete-icon" />
      </div>
    </div>
  );
};

export default Task;