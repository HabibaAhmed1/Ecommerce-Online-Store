import { createContext, useEffect, useState } from 'react';

// Create a shared context for the application theme.
export const ThemeContext = createContext(null);

// use Light as the default.
const getInitialTheme = () => {
  return localStorage.getItem('theme') || 'light';
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply the selected theme to the entire application.
  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    );

    // Save the selected theme.
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Switch between Light and Dark.
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
