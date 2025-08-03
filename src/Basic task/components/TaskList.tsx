import { useState } from "react";
import { TaskType } from "../types";
import Task from "./Task";
import TaskForm from "./TaskForm";
import ShowDoneButton from "./ShowDoneButton";

type Props = {
  tasks?: TaskType[];
};

function TaskList({ tasks }: Readonly<Props>) {
  const [actualTasks, setActualTasks] = useState<TaskType[]>(tasks ?? []);

  const [showDone, setShowDone] = useState(false);
  const handleNewTask = (newTask: TaskType) =>
    setActualTasks((prev) => [...prev, newTask]);

  const changeTaskState = (id: number) =>
    setActualTasks((prev: TaskType[]) =>
      prev.map((task: TaskType) => ({
        ...task,
        completed: id === task.id ? !task.completed : task.completed,
      }))
    );

  const deleteTask = (id: number) =>
    setActualTasks((prev: TaskType[]) =>
      prev.filter((task: TaskType) => task.id !== id)
    );

  const handleShowDown = () => setShowDone((prev) => !prev);

  return (
    <div>
      <TaskForm handleNewTask={handleNewTask} />
      {actualTasks.length > 0 && (
        <ShowDoneButton showDone={showDone} handleShowDown={handleShowDown} />
      )}
      <ul>
        {actualTasks
          .filter((task: TaskType) => !showDone || (showDone && task.completed))
          .map((task: TaskType) => (
            <Task
              key={task.id}
              task={task}
              changeTaskState={() => changeTaskState(task.id)}
              deleteTask={() => deleteTask(task.id)}
            />
          ))}
      </ul>
    </div>
  );
}

export default TaskList;
