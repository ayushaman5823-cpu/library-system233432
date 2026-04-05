import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import heroImage from '../assets/hero_image.png';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        
        <div className="hero-content">
          <h1 className="hero-title">
            A sanctuary for <span className="highlight-text">knowledge.</span>
          </h1>
          <p className="hero-description">
            Moving beyond sterile databases. The Living Archive is an editorial-first library system designed to treat your collection as a vibrant, breathing sanctuary.
          </p>
          
          <div className="search-bar" style={{marginTop: '20px'}}>
             <Link to="/login"><button className="search-btn" style={{padding: '12px 24px', fontSize: '1.1rem'}}>Enter the Dashboard →</button></Link>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="blob-bg"></div>
          <img src={heroImage} alt="Person in library" className="hero-image" />
          <div className="floating-chip">
            <span className="pulse-dot"></span>
            <span className="chip-text">Active Readers</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
