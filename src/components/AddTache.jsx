import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../Redux/ActionsCreators';

const AddTache = () => {
  const [taskText, setTaskText] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (taskText.trim()) {
      dispatch(addTask(taskText));
      setTaskText('');
    }
  };

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="Add your item"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button onClick={handleAdd}>+</button>
    </div>
  );
};

export default AddTache;