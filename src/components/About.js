import React from 'react';
import './About.css';
import { FaCheckCircle, FaAward, FaHandshake, FaLeaf } from 'react-icons/fa';

const features = [
  { icon: <FaAward />, title: 'Top Rated', desc: '#6 Outdoor Activity in Nuwara Eliya on TripAdvisor' },
  { icon: <FaHandshake />, title: 'Personalized', desc: 'Private & group tours tailored to your interests' },
  { icon: <FaLeaf />, title: 'Eco-Friendly', desc: 'Responsible tourism that respects nature & culture' },
];

const highlights = [
  'Heritage & historical site tours',
  'Wildlife safaris (Yala, Udawalawe, Minneriya)',
  'Tea factory & waterfall tours',
  'Whale & dolphin watching in Mirissa',
  'Beach relaxation in Galle & Hikkaduwa',
  'City tours & day trips across Sri Lanka',
];

const About = () => (
  <section id="about" className="about">
    <div className="about-container">
      <div className="about-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=700&q=80"
          alt="Sri Lanka tea plantation"
          className="about-img"
        />
        <div className="about-badge">
          <span>122+</span>
          <p>5-Star Reviews</p>
        </div>
      </div>

      <div className="about-content">
        <div className="section-title" style={{ textAlign: 'left' }}>
          <span>About Us</span>
          <h2>Your Trusted Guide to Sri Lanka's Wonders</h2>
          <p>
            Based in the scenic hill country of Nuwara Eliya, Sanaali Tours has been crafting
            memorable travel experiences across Sri Lanka. From misty mountains to golden beaches,
            we bring you the best of this beautiful island.
          </p>
        </div>

        <ul className="highlights-list">
          {highlights.map((item, i) => (
            <li key={i}>
              <FaCheckCircle className="check-icon" />
              {item}
            </li>
          ))}
        </ul>

        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
