import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="company-name">Green Haven Nursery</h1>
          <p className="company-description">
            Welcome to Green Haven Nursery, your premier destination for beautiful houseplants and garden essentials. 
            We specialize in providing healthy, vibrant plants that bring life and freshness to your home and office spaces. 
            From low-maintenance succulents to elegant tropical plants, we have everything you need to create your own 
            green sanctuary. Our expert team carefully selects and nurtures each plant to ensure they arrive at your 
            doorstep in perfect condition, ready to thrive in your care.
          </p>
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;