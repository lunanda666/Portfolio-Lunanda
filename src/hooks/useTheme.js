import { useContext } from "react";
import { ThemeContext } from "../contexts/theme.js";

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("Use useTheme dentro de ThemeProvider.");
  return context;
}
