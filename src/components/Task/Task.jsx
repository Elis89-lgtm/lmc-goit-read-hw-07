import { MdClose } from "react-icons/md";
import s from "./Task.module.css";
import { useDispatch } from "react-redux";
import { deleteTask, toggleCompleted } from "../../redux/tasks/operations";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const handleDelete = () => dispatch(deleteTask(task.id));
  const handleToggle = () => dispatch(toggleCompleted(task));

  return (
    <div className={s.wrapper}>
      <input
        type="checkbox"
        className={s.checkbox}
        checked={task.completed}
        onChange={handleToggle}
      />
      <p className={s.text}>{task.text}</p>

      <button className={s.button} type="button" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};

export default Task;
