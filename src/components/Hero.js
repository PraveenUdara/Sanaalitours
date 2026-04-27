import React from 'react';
import './Hero.css';
import { FaMapMarkerAlt, FaStar, FaUsers } from 'react-icons/fa';

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-badge">
          <FaMapMarkerAlt /> Nuwara Eliya, Sri Lanka
        </div>
        <h1>
          Discover the Magic of<br />
          <span>Sri Lanka</span>
        </h1>
        <p>
          Unforgettable tours through ancient heritage sites, lush tea plantations,
          stunning waterfalls, and breathtaking wildlife safaris.
        </p>
        <div className="hero-buttons">
          <button className="btn-accent" onClick={() => scrollTo('tours')}>Explore Tours</button>
          <button className="btn-outline" onClick={() => scrollTo('contact')}>Contact Us</button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <FaStar className="stat-icon" />
            <div>
              <strong>4.9/5</strong>
              <span>Rating</span>
            </div>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <FaUsers className="stat-icon" />
            <div>
              <strong>500+</strong>
              <span>Happy Travelers</span>
            </div>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <FaMapMarkerAlt className="stat-icon" />
            <div>
              <strong>15+</strong>
              <span>Destinations</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="scroll-dot" />
      </div>
    </section>
  );
};

export default Hero;
