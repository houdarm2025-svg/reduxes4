import { useSelector, useDispatch } from "react-redux";
import {
  deleteAll,
  deleteCompleted,
  deleteNotCompleted,
  completeAll
} from "../Redux/ActionCreators";

export default function Stats() {
  const tasks = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const completed = tasks.filter(t => t.completed).length;

  const btn = {
    margin: "4px",
    padding: "6px 10px",
    cursor: "pointer"
  };

  return (
    <div style={{ marginTop: "15px", borderTop: "1px solid #ccc", paddingTop: "10px" }}>
      <p>Tâches complètes : {completed}</p>

      <button style={btn} onClick={() => dispatch(deleteAll())}>Supprimer tout</button>
      <button style={btn} onClick={() => dispatch(deleteCompleted())}>Supprimer complètes</button>
      <button style={btn} onClick={() => dispatch(deleteNotCompleted())}>Supprimer non complètes</button>
      <button style={btn} onClick={() => dispatch(completeAll())}>Tout compléter</button>
    </div>
  );
}
