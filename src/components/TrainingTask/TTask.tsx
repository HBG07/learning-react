import { useState } from "react";
import TTaskButton from "./TTaskButton";
import TTaskForm from "./TTaskForm";

type Props = {
  tasksProp?: TaskType[];
};

export type TaskType = {
  id: number;
  description: string;
  completed: boolean;
};

const DEFAULT_TASKS: TaskType[] = [
  { id: 1, description: "To do Homework", completed: true },
  { id: 2, description: "Basic programming", completed: true },
  { id: 3, description: "Take a rest", completed: false },
];
function TTask({ tasksProp }: Readonly<Props>) {
  const [tasks, setTasks] = useState(tasksProp ?? DEFAULT_TASKS);

  const handleNewTask = (newTask: TaskType) =>
    setTasks((prev) => [...prev, newTask]);

  const handleTaskState = (id: number) =>
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  return (
    <div className="m-2">
      <TTaskForm handleNewTask={handleNewTask} />
      <ul>
        {tasks.map((task: TaskType) => (
          <TTaskButton
            key={task.id}
            task={task}
            handleTaskState={() => handleTaskState(task.id)}
          />
        ))}
      </ul>
    </div>
  );
}

export default TTask;
