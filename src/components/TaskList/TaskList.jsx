import { useSelector } from "react-redux";
import Task from "../Task/Task.jsx";
import s from "./TaskList.module.css";

// import { selectAllTasks } from "../../redux/tasks/selectors.js";
import { selectVisibleTasks } from "../../redux/tasks/tasksSlice.js";

const TaskList = () => {
  // Теперь в компоненте TaskListмы можем просто использовать селектор selectAllTasksдля получения уже отфильтрованного списка задач.
  // const tasks = useSelector(selectAllTasks);
  const tasks = useSelector(selectVisibleTasks);
  return (
    <ul className={s.list}>
      {tasks.map((task) => (
        <li className={s.listItem} key={task.id}>
          <Task task={task} />
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
