// src/components/Header.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User } from 'lucide-react';
import './Header.css';

const Header = () => {
  const { itemCount } = useCart();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          🎨 Art Studio Palette
        </Link>
        
        <nav className="nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>
            Products
          </Link>
          <Link to="/cart" className={`cart-link ${isActive('/cart') ? 'active' : ''}`}>
            <ShoppingCart size={20} />
            <span className="cart-count">{itemCount}</span>
          </Link>
          
          <div className="user-section">
            <User size={16} />
            <span>Welcome, Artist!</span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;