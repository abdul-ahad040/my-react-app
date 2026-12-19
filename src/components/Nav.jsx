
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="navbar">

      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        {/* WOMEN */}
        <li className={`mega-dropdown ${activeDropdown === "women" ? "open" : ""}`}>
          <Link className="desktop-nav-link" to="/">
            WOMEN
          </Link>

          <button
            className="mobile-dropdown-btn"
            onClick={() => toggleDropdown("women")}
          >
            WOMEN <span>{activeDropdown === "women" ? "−" : "+"}</span>
          </button>

          <div className="mega-menu">
            <div className="mega-column">
              <h4>SHOP</h4>
              <Link to="/new-arrivals" onClick={closeMenu}>New Arrivals</Link>
              <Link to="/unstitched" onClick={closeMenu}>Unstitched</Link>
              <Link to="/ready-to-wear" onClick={closeMenu}>Ready to Wear</Link>
              <Link to="/formal" onClick={closeMenu}>Formal</Link>
              <Link to="/festive" onClick={closeMenu}>Festive</Link>
            </div>
          </div>
        </li>

        {/* COLLECTIONS */}
        <li className={`mega-dropdown ${activeDropdown === "collections" ? "open" : ""}`}>
          <Link className="desktop-nav-link" to="/collections">
            COLLECTIONS
          </Link>

          <button
            className="mobile-dropdown-btn"
            onClick={() => toggleDropdown("collections")}
          >
            COLLECTIONS <span>{activeDropdown === "collections" ? "−" : "+"}</span>
          </button>

          <div className="mega-menu">
            <div className="mega-column">
              <h4>COLLECTIONS</h4>
              <Link to="/summer" onClick={closeMenu}>Summer</Link>
              <Link to="/winter" onClick={closeMenu}>Winter</Link>
              <Link to="/eid" onClick={closeMenu}>Eid</Link>
              <Link to="/wedding" onClick={closeMenu}>Wedding</Link>
            </div>
          </div>
        </li>

        {/* FABRICS */}
        <li className={`mega-dropdown ${activeDropdown === "fabrics" ? "open" : ""}`}>
          <Link className="desktop-nav-link" to="/fabrics">
            FABRICS
          </Link>

          <button
            className="mobile-dropdown-btn"
            onClick={() => toggleDropdown("fabrics")}
          >
            FABRICS <span>{activeDropdown === "fabrics" ? "−" : "+"}</span>
          </button>

          <div className="mega-menu">
            <div className="mega-column">
              <h4>FABRICS</h4>
              <Link to="/lawn" onClick={closeMenu}>Lawn</Link>
              <Link to="/linen" onClick={closeMenu}>Linen</Link>
              <Link to="/cotton" onClick={closeMenu}>Cotton</Link>
            </div>
          </div>
        </li>

        <li>
          <Link to="/sale" onClick={closeMenu}>SALE</Link>
        </li>

        <li>
          <Link to="/about" onClick={closeMenu}>ABOUT</Link>
        </li>

        <li>
          <Link to="/contact" onClick={closeMenu}>CONTACT</Link>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;
