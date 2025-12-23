import {
  ADD_TASK,
  EDIT_TASK,
  DELETE_TASK,
  TOGGLE_COMPLETE,
  DELETE_ALL,
  DELETE_COMPLETED,
  DELETE_INCOMPLETE,
  COMPLETE_ALL_INCOMPLETE,
} from './ActionsTypes';

export const addTask = (taskText) => ({
  type: ADD_TASK,
  payload: taskText,
});

export const editTask = (id, newText) => ({
  type: EDIT_TASK,
  payload: { id, newText },
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id,
});

export const toggleComplete = (id) => ({
  type: TOGGLE_COMPLETE,
  payload: id,
});

export const deleteAll = () => ({
  type: DELETE_ALL,
});

export const deleteCompleted = () => ({
  type: DELETE_COMPLETED,
});

export const deleteIncomplete = () => ({
  type: DELETE_INCOMPLETE,
});

export const completeAllIncomplete = () => ({
  type: COMPLETE_ALL_INCOMPLETE,
});