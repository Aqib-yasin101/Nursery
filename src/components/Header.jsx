import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

const Header = () => {
  const cart = useSelector((state) => state.cart);
  const cartCount = cart.totalItems;
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isProductPage = location.pathname === '/products';
  const isCartPage = location.pathname === '/cart';

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🌱</span>
          <span className="logo-text">Green Haven Nursery</span>
        </Link>
        
        <nav className="nav">
          {isLandingPage && (
            <Link to="/products" className="nav-link">
              Browse Plants
            </Link>
          )}
          {isProductPage && (
            <Link to="/" className="nav-link">
              Home
            </Link>
          )}
          {isCartPage && (
            <>
              <Link to="/products" className="nav-link">
                Continue Shopping
              </Link>
              <Link to="/" className="nav-link">
                Home
              </Link>
            </>
          )}
        </nav>
        
        <div className="cart-section">
          <Link to="/cart" className="cart-link">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;