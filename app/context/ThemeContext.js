import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const colors = {
    light: {
      background: '#FFFFFF',
      cardBackground: '#F5F5F5',
      text: '#000000',
      textSecondary: '#666666',
      primary: '#007AFF',
      success: '#34C759',
      error: '#FF3B30',
      border: '#E0E0E0',
    },
    dark: {
      background: '#000000',
      cardBackground: '#1C1C1E',
      text: '#FFFFFF',
      textSecondary: '#A0A0A0',
      primary: '#0A84FF',
      success: '#30D158',
      error: '#FF453A',
      border: '#38383A',
    },
  };

  const currentColors = colors[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: currentColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
