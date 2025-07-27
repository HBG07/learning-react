import { useState } from "react";
import TaskButton from "./TaskButton";

type Props = {
  initialTask?: TaskType[];
};

type TaskType = {
  id: number;
  text: string;
  success: boolean;
};

const DEFAULT_TASKS = [
  { id: 1, text: "To Work", success: true },
  { id: 2, text: "To Learn", success: false },
  { id: 3, text: "Take a Break", success: true },
];

function Task({ initialTask }: Readonly<Props>) {
  const [tasks, setTasks] = useState(initialTask ?? DEFAULT_TASKS);
  const [isFilter, setIsFilter] = useState(false);
  const allTasks = isFilter ? tasks.filter((e) => e.success) : tasks;

  /* 
    Lo más interesante ocurre aquí en la manera de utilizar el useState.
    Reutiliza el valor anterior (actual) antes de crear el valor nuevo.
    Ej: setCount((prevCount) => prevCount + 1);
  */
  const toggleSuccess = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, success: !task.success } : task
      )
    );
  };

  return (
    <div>
      <ul className="m-2 p-1">
        <button
          className="bg-green-700 rounded p-1 cursor-pointer"
          onClick={() => setIsFilter(!isFilter)}
        >
          {isFilter ? "Show all" : "Show only complete"}
        </button>
        {allTasks.map((task: TaskType) => (
          <li key={task.id}>
            <TaskButton
              key={task.id}
              text={task.text}
              state={task.success}
              onToggle={() => toggleSuccess(task.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task;
