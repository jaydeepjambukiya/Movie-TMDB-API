import React, { useState } from "react";
import { NavLink } from "react-router-dom";   // ✅ MUST import this
import "../css/Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="gigan-navbar">
      <div className="logo">MyMovieZone</div>

      {/* Menu List */}
      <ul className={menuOpen ? "nav-links show-menu" : "nav-links"}>
        <li>
          <NavLink to="/" className="nav-item">Home</NavLink>
        </li>
        <li>
          <NavLink to="/movies" className="nav-item">Movies</NavLink>
        </li>
        <li>
          <NavLink to="/webseries" className="nav-item">Web Series</NavLink>
        </li>
        <li>
          <NavLink to="/categories" className="nav-item">Categories</NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="nav-item">Contact</NavLink>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>
    </nav>
  );
};

export default Navbar;
