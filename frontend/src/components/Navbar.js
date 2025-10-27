import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🍳 Recipe Generator
        </Link>
        
        <button className="navbar-toggle" onClick={toggleMenu}>
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link 
              to="/" 
              className={isActive('/') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/create" 
              className={isActive('/create') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Create Recipe
            </Link>
          </li>
          <li>
            <Link 
              to="/favorites" 
              className={isActive('/favorites') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Favorites
            </Link>
          </li>
          <li>
            <Link 
              to="/ingredient-search" 
              className={isActive('/ingredient-search') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Ingredient Search
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
