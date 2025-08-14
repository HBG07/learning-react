import React from "react";
import "./App.css";
import ThemeProvider from "./Context/ThemeProvider";
import ContextHomeComponent from "./components/ContextHomeComponent";

function App() {
  return (
    <ThemeProvider>
      <ContextHomeComponent />
    </ThemeProvider>
  );
}

export default App;
