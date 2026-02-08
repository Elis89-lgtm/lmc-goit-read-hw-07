import React, { useEffect } from "react";
import TaskList from "../components/TaskList/TaskList.jsx";
import { useDispatch, useSelector } from "react-redux";
import { selectLoading } from "../redux/tasks/selectors";
import { fetchTasks } from "../redux/tasks/operations";
import { TaskEditor } from "../components/TaskEditor/TaskEditor.jsx";
import { TaskCounter } from "../components/TaskCounter/TaskCounter.jsx";
import StatusFilter from "../components/StatusFilter/StatusFilter.jsx";
import s from "./TasksPage.module.css";

export default function TasksPage() {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectLoading);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <>
      <title>Your Tasks</title>
      <div className={s.header}>
        <div className={s.left}>
          <h2 className={s.title}>Tasks</h2>
          <TaskCounter />
        </div>
        <div className={s.right}>
          <p className={s.filterTitle}>Filter by status</p>
          <StatusFilter />
        </div>
      </div>
      <TaskEditor />
      <div> {isLoading && "Request in progress ..."}</div>
      <TaskList />
    </>
  );
}
