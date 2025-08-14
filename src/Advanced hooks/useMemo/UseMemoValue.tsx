import React, { useMemo, useState } from "react";

type Props = {
  value?: number;
};

function UseMemoValue({ value }: Readonly<Props>) {
  const [actualValue, setActualValue] = useState(value ?? 0);
  const [otherValue, setOtherValue] = useState(value ?? 0);

  const handleClick = () => setActualValue((prev) => prev + 1);
  const handleOtherClick = () => setOtherValue((prev) => prev + 1);

  /**
   * Memoriza operación para que no se re - rendering all the time.
   * En este caso sin el **memo** el valor se volvería a cargar al cambiar 
   * el *otherValue*
   */
  const result = useMemo(() => {
    let lastValue = 0;
    for (let i = 0; i < 1000; i++) {
      lastValue += actualValue;
    }
    console.log("I get the useMemo function value");
    return lastValue;
  }, [actualValue]);

  return (
    <div>
      <h1>{actualValue}</h1>
      <h2>Pow: {result}</h2>
      <h2>Other: {otherValue}</h2>
      <button className="bg-amber-300 rounded shadow m-1 p-1" onClick={handleClick}>Add Memo</button>
      <button className="bg-amber-300 rounded shadow m-1 p-1" onClick={handleOtherClick}>Add other</button>
    </div>
  );
}

export default UseMemoValue;
