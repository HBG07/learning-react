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
  const handleSubmit = () => {
    handleNewTask({
      id: Math.round(Math.random() * 100),
      description: description,
      completed: false,
    });
  };

  return (
    <div>
      <input
        className="border rounded"
        value={description}
        onChange={handleChange}
        type="text"
      />
      <button
        className="bg-green-300 hover:bg-green-500 rounded shadow p-1 mx-1 cursor-pointer"
        onClick={handleSubmit}
      >
        Add
      </button>
    </div>
  );
}

export default TTaskForm;
