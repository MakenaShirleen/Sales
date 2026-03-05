// src/Users/components/navigation/Header.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../../../context/ShopContext";
import Cart from "../shop/Cart";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartCount } = useShop();

  const handleDropdownClick = (item) => {
    if (activeDropdown === item) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(item);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header>
      <nav className="main-nav">
        {/* Floating Centered Logo */}
        <div className="logo-container">
          <div className="logo">
            <Link to="/" onClick={closeMenu}>
              <img src="/images/logo.png" alt="DeKUT Sales Logo" />
              DeKUT Sales
            </Link>
          </div>
        </div>

        {/* Desktop Right Section - Shop Now and Cart */}
        <div className="right-section">
          <Link to="/shop" className="shop-now-btn">
            SHOP NOW
          </Link>
          <button className="cart-icon" onClick={() => setIsCartOpen(true)}>
            🛒
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>

        {/* Hamburger for mobile */}
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </nav>

      {/* Navigation Links - Below the logo */}
      <div className="nav-container">
        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>HOME</Link>
          </li>
          
          <li className="dropdown">
            <button 
              className="dropdown-trigger"
              onClick={() => handleDropdownClick('about')}
            >
              ABOUT US <span className="arrow">▼</span>
            </button>
            <ul className={`dropdown-menu ${activeDropdown === 'about' ? 'show' : ''}`}>
              <li><Link to="/about/story" onClick={closeMenu}>Our Story</Link></li>
              <li><Link to="/about/mission" onClick={closeMenu}>Mission & Vision</Link></li>
              <li><Link to="/about/team" onClick={closeMenu}>Our Team</Link></li>
            </ul>
          </li>
          
          <li className="dropdown">
            <button 
              className="dropdown-trigger"
              onClick={() => handleDropdownClick('centers')}
            >
              CENTERS <span className="arrow">▼</span>
            </button>
            <ul className={`dropdown-menu ${activeDropdown === 'centers' ? 'show' : ''}`}>
              <li><Link to="/centers/main" onClick={closeMenu}>Main Campus</Link></li>
              <li><Link to="/centers/business" onClick={closeMenu}>Business Center</Link></li>
              <li><Link to="/centers/innovation" onClick={closeMenu}>Innovation Hub</Link></li>
            </ul>
          </li>
          
          <li className="dropdown">
            <button 
              className="dropdown-trigger"
              onClick={() => handleDropdownClick('locations')}
            >
              STORE LOCATIONS <span className="arrow">▼</span>
            </button>
            <ul className={`dropdown-menu ${activeDropdown === 'locations' ? 'show' : ''}`}>
              <li><Link to="/locations/campus" onClick={closeMenu}>Campus Store</Link></li>
              <li><Link to="/locations/downtown" onClick={closeMenu}>Downtown</Link></li>
              <li><Link to="/locations/online" onClick={closeMenu}>Online Store</Link></li>
            </ul>
          </li>
          
          <li>
            <Link to="/contact" onClick={closeMenu}>CONTACT</Link>
          </li>

          {/* Mobile Shop Now and Cart */}
          <li className="mobile-actions">
            <Link to="/shop" className="mobile-shop-btn" onClick={closeMenu}>
              SHOP NOW
            </Link>
            <button className="mobile-cart-btn" onClick={() => {
              setIsCartOpen(true);
              closeMenu();
            }}>
              🛒 <span className="mobile-cart-count">{cartCount}</span>
            </button>
          </li>
        </ul>
      </div>

      {/* Shopping Cart Sidebar */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
}

export default Header;
