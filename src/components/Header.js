import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="navbar">
      <div className="logo">🍳 MealFinder</div>
      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
        <NavLink to="/meals" className={({ isActive }) => isActive ? "active-link" : ""}>Explore</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>About</NavLink>
      </nav>
    </header>
  );
};

export default Header;