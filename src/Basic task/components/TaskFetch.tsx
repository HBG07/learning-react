import { useEffect, useState } from "react";
import { TaskType } from "../types";
import axios, { AxiosResponse } from "axios";
import TaskList from "./TaskList";

function TaskFetch() {
  const [actualTasks, setActualTasks] = useState<TaskType[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos")
      .then((response: AxiosResponse) => {
        if (response.status === 200 && response.data != null)
          setActualTasks(response.data);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading ...</p>;
  if (error) return <p>We have an error: {error}</p>;
  return <TaskList tasks={actualTasks} />;
}

export default TaskFetch;
