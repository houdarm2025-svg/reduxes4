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

const initial_state = {
  lastid: 5,
  tasks: [
    { id: 1, task: 'Réaliser le TP React', completed: true },
    { id: 2, task: 'Préparer la présentation finale du React', completed: false },
    { id: 3, task: 'Réaliser Figma Projet de synthèse', completed: false },
    { id: 4, task: 'Préparer le CC1 React', completed: true },
    { id: 5, task: 'Réaliser de la conception du Projet de synthèse', completed: false },
  ],
};

const ReducerTodo = (state = initial_state, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        lastid: state.lastid + 1,
        tasks: [
          ...state.tasks,
          { id: state.lastid + 1, task: action.payload, completed: false },
        ],
      };
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, task: action.payload.newText }
            : task
        ),
      };
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    case TOGGLE_COMPLETE:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };
    case DELETE_ALL:
      return {
        ...state,
        lastid: 0,
        tasks: [],
      };
    case DELETE_COMPLETED:
      return {
        ...state,
        tasks: state.tasks.filter((task) => !task.completed),
      };
    case DELETE_INCOMPLETE:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.completed),
      };
    case COMPLETE_ALL_INCOMPLETE:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          !task.completed ? { ...task, completed: true } : task
        ),
      };
    default:
      return state;
  }
};

export default ReducerTodo;