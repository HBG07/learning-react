import { useEffect, useRef, useState } from "react";

function LastOneValue() {
  const [counter, setCounter] = useState(0);
  const latestValue = useRef<number | null>(0);

  useEffect(() => {
    latestValue.current = counter;

    return () => {
      latestValue.current = 0;
    };
  }, [counter]);

  return (
    <div>
      <h1>Actual value: {counter}</h1>
      <h2>Last one: {latestValue.current ?? "0"}</h2>
      <button
        className="bg-amber-300 hover:bg-amber-500 transition-colors p-1 m-1 shadow rounded cursor-pointer"
        onClick={() => setCounter((prev: number) => prev + 1)}
      >
        Plus
      </button>
    </div>
  );
}

export default LastOneValue;
