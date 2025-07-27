import { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <h2 className="text-xl">Counter: {counter}</h2>
      <button className="bg-sky-600 rounded p-1 mx-1 cursor-pointer hover:bg-sky-300 transition-colors" onClick={() => setCounter(counter + 1)}>Plus</button>
      <button className="bg-sky-600 rounded p-1 mx-1 cursor-pointer hover:bg-sky-300 transition-colors" onClick={() => setCounter(counter - 1)}>Minus</button>
      <button className="bg-sky-600 rounded p-1 mx-1 cursor-pointer hover:bg-sky-300 transition-colors" onClick={() => setCounter(0)}>Reset</button>
    </div>
  );
}

export default Counter;
