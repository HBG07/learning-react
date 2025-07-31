import { useEffect, useState } from "react";
import { Todo } from "./types";

function TodoFetch() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => {
        if (!res.ok) throw new Error("Bad request");
        return res.json();
      })
      .then((data: Todo[]) => {
        setTodos(data);
      })
      .catch((err: Error) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading ...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      Todos
      <ul>
        {todos.map(({ id, title, completed }: Todo) => (
          <li key={id}>
            {title} / {completed ? "Completed" : "Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoFetch;
