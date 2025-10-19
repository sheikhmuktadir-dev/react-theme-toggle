import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState(
    localStorage.getItem("mytheme") || "light"
  );

  function themeHandler() {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("mytheme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ themeHandler, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}
