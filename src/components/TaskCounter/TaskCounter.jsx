import { useSelector } from "react-redux";
import s from "./TaskCounter.module.css";
import { selectTaskCount } from "../../redux/tasks/tasksSlice";

export const TaskCounter = () => {
  // 2. Получаем массив задач из состояния Redux
  const { active, completed } = useSelector(selectTaskCount);

  return (
    <div>
      <p className={s.text}>Active:{active}</p>
      <p className={s.text}>Completed: {completed}</p>
    </div>
  );
};
