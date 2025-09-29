import React from 'react';
//Aqui se cambia el tema de la app, light y dark :D
const ThemeToggle = ({ isDarkMode, toggleTheme }) => {
  return (
    <div className="theme-toggle">
      <span>🌙</span>
      <label className="switch">
        <input 
          type="checkbox" 
          checked={isDarkMode} 
          onChange={toggleTheme} 
        />
        <span className="slider"></span>
      </label>
      <span>☀️</span>
    </div>
  );
};

export default ThemeToggle;