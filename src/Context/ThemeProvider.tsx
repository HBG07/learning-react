import { createContext, ReactNode, useMemo, useState } from "react";

type ThemeContextType = {
  theme: ThemeType;
  toggleTheme: () => void;
};
type ThemeType = "light" | "dark"

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function ThemeProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [theme, setTheme] = useState<ThemeType>("light");
  const toggleTheme = () =>{
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }
  /**
   * Este memo evita que se vuelva a renderizar el 
   * **contextValue** sin haber cambiado el valor de *theme*
   */
  const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return <ThemeContext.Provider value={contextValue}>
    {children}
  </ThemeContext.Provider>
}

export default ThemeProvider;
