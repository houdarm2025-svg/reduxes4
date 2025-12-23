import React from 'react';
import { useDispatch } from 'react-redux';
import {
  deleteAll,
  deleteCompleted,
  deleteIncomplete,
  completeAllIncomplete,
} from '../Redux/ActionsCreators';

const BulkActions = () => {
  const dispatch = useDispatch();

  return (
    <div className="bulk-actions">
      <button onClick={() => dispatch(deleteAll())}>Supprimer toutes les tâches</button>
      <button onClick={() => dispatch(deleteCompleted())}>Supprimer les tâches complètes</button>
      <button onClick={() => dispatch(deleteIncomplete())}>Supprimer les tâches non complètes</button>
      <button onClick={() => dispatch(completeAllIncomplete())}>Marquer toutes les non complètes comme complètes</button>
    </div>
  );
};

export default BulkActions;