import { useState } from "react";
import { TaskType } from "./TTask";

type Params = {
  handleNewTask: (task: TaskType) => void;
};

function TTaskForm({ handleNewTask }: Readonly<Params>) {
  const [description, setDescription] = useState("");
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDescription(event.currentTarget.value);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (description.trim() === "") {
      alert("Description field cannot be empty");
      return;
    }
    handleNewTask({
      id: Math.round(Math.random() * 100),
      description: description,
      completed: false,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border rounded"
        value={description}
        onChange={handleChange}
        type="text"
      />
      <button
        className="bg-green-300 hover:bg-green-500 rounded shadow p-1 mx-1 cursor-pointer"
        type="submit"
      >
        Add
      </button>
    </form>
  );
}

export default TTaskForm;
