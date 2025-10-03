// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Brush, Palette, ShoppingCart, Star, Shield, Truck } from 'lucide-react';
import './Home.css';

const Home = () => {
  const features = [
    { icon: <Palette size={48} />, title: 'Wide Selection', desc: '1000+ art materials from top brands' },
    { icon: <ShoppingCart size={48} />, title: 'Easy Shopping', desc: 'Intuitive cart and checkout process' },
    { icon: <Star size={48} />, title: 'Quality Guaranteed', desc: 'Premium materials for professional results' },
    { icon: <Shield size={48} />, title: 'Secure Payment', desc: 'Your transactions are always protected' },
    { icon: <Truck size={48} />, title: 'Fast Delivery', desc: 'Free shipping on orders over $50' },
    { icon: <Brush size={48} />, title: 'Expert Advice', desc: 'Guidance from professional artists' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Unleash Your Creativity</h1>
          <p>Discover the finest art supplies with our smart calculator. Plan your projects and budget with precision.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              <ShoppingCart size={20} />
              Shop Now
            </Link>
            <Link to="/products" className="btn btn-secondary">
              Explore Materials
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-card paints">🎨 Paints</div>
          <div className="floating-card brushes">🖌️ Brushes</div>
          <div className="floating-card canvas">🖼️ Canvas</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Art Supply Pro?</h2>
            <p>Everything you need for your artistic journey in one place</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Find exactly what you need</p>
          </div>
          <div className="categories-grid">
            <Link to="/products?category=paints" className="category-card">
              <div className="category-icon">🎨</div>
              <h3>Paints</h3>
              <p>Watercolor, Acrylic, Oil</p>
            </Link>
            <Link to="/products?category=brushes" className="category-card">
              <div className="category-icon">🖌️</div>
              <h3>Brushes</h3>
              <p>Various sizes and types</p>
            </Link>
            <Link to="/products?category=canvas" className="category-card">
              <div className="category-icon">🖼️</div>
              <h3>Surfaces</h3>
              <p>Canvas, Paper, Boards</p>
            </Link>
            <Link to="/products?category=drawing" className="category-card">
              <div className="category-icon">✏️</div>
              <h3>Drawing</h3>
              <p>Pencils, Charcoal, Pens</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;