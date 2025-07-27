import { useState } from "react";
import ChildComponent from "./ChildComponent";

type Props = {
  name?: string;
};

function ParentComponent({ name }: Readonly<Props>) {
  const [counter, setCounter] = useState(0);

  /**
   * La cuestión con esto es de que una acción que necesita
   * del padre se va a poder ejecutar en el hijo sin problemas
   */
  const handlerAction = () => setCounter((prev) => prev + 1);

  return (
    <div>
      <h1>
        Hello {name ?? "Anonymous"} your counter is: {counter}
      </h1>
      <ChildComponent handlerAction={handlerAction} />
    </div>
  );
}

export default ParentComponent;
