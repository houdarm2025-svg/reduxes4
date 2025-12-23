import React from 'react';
import { useSelector } from 'react-redux';

const CompletedCount = () => {
  const completed = useSelector((state) =>
    state.tasks.filter((task) => task.completed).length
  );
  const total = useSelector((state) => state.tasks.length);

  return (
    <div className="completed-count">
      {completed} of {total} tasks done
    </div>
  );
};

export default CompletedCount;