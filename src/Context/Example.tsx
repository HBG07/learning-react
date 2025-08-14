import { createContext, useContext } from "react";

/**
 * Se crea el context con el valor que se desee
 * compartir.
 */
const ThemeContext = createContext("light");

/**
 * Se crea un componente que use el context
 */
function ExampleComponent() {
  const theme = useContext(ThemeContext);
  return <h1>The actual theme is: {theme}</h1>;
}

/**
 * Todos los componentes dentro del context pueden 
 * hacer el **useContext**
 */
function Example() {
  return (
    <ThemeContext.Provider value="dark">
      <ExampleComponent />
    </ThemeContext.Provider>
  );
}

export default Example;
