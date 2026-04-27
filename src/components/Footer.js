import React from 'react';
import './Footer.css';
import { FaFacebook, FaInstagram, FaTripadvisor, FaWhatsapp, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.jpg" alt="Sanaali Tours" className="footer-logo-img" />
              <div className="footer-logo-text">
                <span className="footer-brand-name">Sanaali Tours</span>
                <span className="footer-brand-tagline">join us for a better experience</span>
              </div>
            </div>
            <p>
              Your trusted travel partner in Sri Lanka. We create unforgettable
              experiences across the island's most beautiful destinations.
            </p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/Sanaalitours" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
              <a href="#!" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://www.tripadvisor.com/Attraction_Review-g608524-d19426356-Reviews-Sanaali_Tours-Nuwara_Eliya_Central_Province.html" target="_blank" rel="noreferrer" aria-label="TripAdvisor"><FaTripadvisor /></a>
              <a href="https://wa.me/94770000000" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {['home', 'about', 'tours', 'gallery', 'contact'].map(link => (
                <li key={link}>
                  <button onClick={() => scrollTo(link)}>{link.charAt(0).toUpperCase() + link.slice(1)}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Our Tours</h4>
            <ul>
              <li><span>Ancient Heritage Trail</span></li>
              <li><span>Safari Adventure</span></li>
              <li><span>Tea & Waterfall Tour</span></li>
              <li><span>Whale Watching</span></li>
              <li><span>Beach Escape</span></li>
              <li><span>Kandy Cultural Tour</span></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Contact</h4>
            <ul>
              <li><span>Gregory Lake, Nuwara Eliya</span></li>
              <li><span>22200, Sri Lanka</span></li>
              <li><span>+94 77 XXX XXXX</span></li>
              <li><span>info@sanaalitours.com</span></li>
              <li><span>Open 24/7</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Sanaali Tours. Made with <FaHeart className="heart" /> in Sri Lanka.</p>
        <p>All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
