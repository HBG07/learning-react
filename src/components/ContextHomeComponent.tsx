import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeProvider";

function ContextHomeComponent() {
  const context = useContext(ThemeContext);

  return (
    <div>
      <h1>Actual theme: {context?.theme}</h1>
      <button
        className="bg-amber-300 rounded shadow m-1 p-1 cursor-pointer"
        onClick={context?.toggleTheme}
      >
        Change theme
      </button>
    </div>
  );
}
export default ContextHomeComponent;
