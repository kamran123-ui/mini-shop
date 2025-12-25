// Samjho:
// Theme UI se related hai
// Redux heavy hota → Context better
//Global theme easily mil jata hai

import { createContext, useState } from "react";

// Global theme context create kiya
export const ThemeContext = createContext();

// Provider component
export const ThemeProvider = ({ children }) => {
  // Theme state (light/dark)
  const [theme, setTheme] = useState("light");

  // Theme change karne ka function
  const toggleTheme = () => {
    // Agar light hai to dark, warna light
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    // Theme aur function poori app ko provide
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
