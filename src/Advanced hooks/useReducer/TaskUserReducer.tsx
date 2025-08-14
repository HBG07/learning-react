import { useReducer } from "react";

type TaskType = {
  id: number;
  description: string;
  success: boolean;
};

type ActionType =
  | { type: "add"; payload: { description: string } }
  | { type: "delete"; payload: { id: number } }
  | { type: "toggle"; payload: { id: number } };

type StateType = { tasks: TaskType[] };

const initialState: StateType = { tasks: [] };

function reducer(state: StateType, action: ActionType): StateType {
  switch (action.type) {
    case "add": {
      const newTask: TaskType = {
        id: Date.now(),
        description: action.payload.description,
        success: false,
      };
      return { tasks: [...state.tasks, newTask] };
    }
    case "delete": {
      return { tasks: state.tasks.filter((t) => t.id !== action.payload.id) };
    }
    case "toggle": {
      return {
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, success: !t.success } : t
        ),
      };
    }
    default:
      return state;
  }
}

function TaskUseReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <button onClick={() => dispatch({ type: "add", payload: { description: "New task" } })}>
        Add
      </button>
      <ul>
        {state.tasks.map((task) => (
          <li key={task.id}>
            {task.description} - {task.success ? "done" : "todo"}
            <button onClick={() => dispatch({ type: "toggle", payload: { id: task.id } })}>
              toggle
            </button>
            <button onClick={() => dispatch({ type: "delete", payload: { id: task.id } })}>
              delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskUseReducer;
