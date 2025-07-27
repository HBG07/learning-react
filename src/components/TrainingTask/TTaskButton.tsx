import { TaskType } from "./TTask";

type Props = {
  task: TaskType;
  handleTaskState: () => void;
};

function TTaskButton({ task, handleTaskState }: Readonly<Props>) {
  return (
    <li>
      <span>{task.id}</span>.{" "}
      <span
        className={task.completed ? "bg-green-100 line-through" : "bg-red-100"}
      >
        {task.description}
      </span>
      <button
        className="bg-amber-300 hover:bg-amber-100 p-1 mx-2 my-1 cursor-pointer rounded shadow"
        onClick={handleTaskState}
      >
        Change state
      </button>
    </li>
  );
}

export default TTaskButton;
