import { useState } from "react";
import { TaskType } from "../types";

type Props = {
  handleNewTask: (task: TaskType) => void;
};

function TaskForm({ handleNewTask }: Readonly<Props>) {
  const [title, setTitle] = useState("");
  const handleDescription = (e: React.ChangeEvent<HTMLTextAreaElement>) =>
    setTitle(e.currentTarget.value);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim() !== "") {
      handleNewTask({
        id: Math.random() * 1000,
        title: title,
        completed: false,
        userId: Math.random() * 1000,
      });
      setTitle("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        className="m-1 border rounded shadow"
        onChange={handleDescription}
        value={title}
        placeholder="Task description ..."
      />
      <br />
      <button
        className="bg-green-300 shadow rounded m-1 p-1 cursor-pointer"
        type="submit"
      >
        Create
      </button>
    </form>
  );
}

export default TaskForm;
