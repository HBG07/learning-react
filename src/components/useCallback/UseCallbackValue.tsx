import { useCallback, useState } from "react";

function UseCallbackValue() {
  const [values, setValues] = useState<number[]>([]);
  const [clickCount, setClickCount] = useState<number>(0);
  /**
   * Solo se va a renderizar una vez en la vida del componente
   * sin importar si se re-renderiza la función externa.
   * Ej: Cada vez que se hace click en el botón no se re-renderiza
   */
  const handleAddValue = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      console.log("I am in useCallback");
      const value = e.currentTarget.value;
      if (value.trim() === "") return;
      const num = Number.parseFloat(value);
      setValues((prev) => [...prev, num]);
    },
    []
  );
  const handleClick = () => setClickCount((prev) => prev + 1);

  return (
    <div>
      <h1>Values array: {values.toString()}</h1>
      <h2>Clicks: {clickCount}</h2>
      <input
        className="border rounded m-1"
        type="text"
        onChange={handleAddValue}
      />
      <br />
      <button
        className="bg-amber-200 rounded shadow m-1 p-1 cursor-pointer"
        onClick={handleClick}
      >
        Click
      </button>
    </div>
  );
}

export default UseCallbackValue;
