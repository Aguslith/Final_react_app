import React from 'react'; //no importa :()
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Header = ({ isDarkMode, toggleTheme }) => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">📱 Inventario Stock</div>
          
          <ul className="nav-links">
            <li>
              <NavLink to="/" end>Inicio</NavLink>
            </li>
            <li>
              <NavLink to="/products">Productos</NavLink>
            </li>
            <li>
              <NavLink to="/add-product">Agregar Producto</NavLink>
            </li>
          </ul>
          
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </nav>
      </div>
    </header>
  );
};

export default Header;