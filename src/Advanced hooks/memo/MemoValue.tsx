import { memo, useState } from "react";

type Props = {
  name: string;
};
/**
 * Este componente siempre tiene que tener parámetros y un return.
 * El **memo** evita que se re-renderize dentro de un componente que
 * lo contenga.
 */
const MemoComponent = memo(({ name }: Props) => {
  return <h1>{name}</h1>;
});

function MemoValue() {
  const [name, setName] = useState("");
  const [clickCount, setClickCount] = useState(0);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    if (value.trim() === "") return;
    setName(value);
  };
  const handleClick = () => setClickCount((prev) => prev + 1);

  return (
    <div>
      <MemoComponent name={name} />
      <input type="text" onChange={handleInput} />
      <h2>Click Count: {clickCount}</h2>
      <button onClick={handleClick}>Click here</button>
    </div>
  );
}

export default MemoValue;
