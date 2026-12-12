import { useEffect, useState } from "react";
import { ThemeContext } from "./theme.js";

export function ThemeProvider({ children }) {
  // O HTML já aplica a preferência salva antes da primeira pintura.
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Mesmo com o armazenamento bloqueado, o tema funciona durante a visita.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => current === "dark" ? "light" : "dark");
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
