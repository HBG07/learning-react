import { TaskType } from "../types";

type Props = {
  task: TaskType;
  changeTaskState: () => void;
  deleteTask: () => void;
};

function Task({ task, changeTaskState, deleteTask }: Readonly<Props>) {
  return (
    <li>
      <span
        className={
          task.completed ? "text-gray-500 line-through" : "text-green-500"
        }
      >
        {task.id}-{task.title}
      </span>
      <button
        className="bg-amber-300 rounded shadow m-1 p-1 cursor-pointer"
        onClick={changeTaskState}
      >
        Change State
      </button>
      <button
        className="bg-red-300 rounded shadow m-1 p-1 cursor-pointer"
        onClick={deleteTask}
      >
        Delete
      </button>
    </li>
  );
}

export default Task;
