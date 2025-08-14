import { useReducer } from "react";

const initialState = { counter: 0 };

type State = typeof initialState;
type Action = { type: "plus" | "minus" | "reset" };

function reducer(state: State, action: Action) {
  switch (action.type) {
    case "plus":
      return { counter: state.counter + 1 };
    case "minus":
      return { counter: state.counter - 1 };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

function CounterUserReduce() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h2>Counter: {state.counter}</h2>
      <button className="bg-emerald-400 rounded shadow cursor-pointer p-1 m-1" onClick={() => dispatch({ type: "plus" })}>Plus</button>
      <button className="bg-emerald-400 rounded shadow cursor-pointer p-1 m-1" onClick={() => dispatch({ type: "minus" })}>Minus</button>
      <button className="bg-emerald-400 rounded shadow cursor-pointer p-1 m-1" onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default CounterUserReduce;
