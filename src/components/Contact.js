import React, { useState } from 'react';
import './Contact.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', tour: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', phone: '', tour: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="section-title">
          <span>Contact Us</span>
          <h2>Plan Your Sri Lanka Adventure</h2>
          <p>Get in touch and we'll craft the perfect tour just for you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p>We're available every day to help you plan your dream trip to Sri Lanka.</p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><FaMapMarkerAlt /></div>
                <div>
                  <strong>Location</strong>
                  <span>Gregory Lake, Nuwara Eliya 22200, Sri Lanka</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FaPhone /></div>
                <div>
                  <strong>Phone / WhatsApp</strong>
                  <span>+94 77 XXX XXXX</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FaEnvelope /></div>
                <div>
                  <strong>Email</strong>
                  <span>info@sanaalitours.com</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FaClock /></div>
                <div>
                  <strong>Hours</strong>
                  <span>Open 24/7 — Always here for you</span>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="https://www.facebook.com/Sanaalitours" target="_blank" rel="noreferrer" className="social-btn facebook">
                <FaFacebook /> Facebook
              </a>
              <a href="https://wa.me/94770000000" target="_blank" rel="noreferrer" className="social-btn whatsapp">
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-form-wrap">
            {sent ? (
              <div className="success-msg">
                <span>✓</span>
                <h3>Message Sent!</h3>
                <p>We'll get back to you within 24 hours to confirm your booking.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input id="name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" type="tel" placeholder="+1 234 567 890" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="tour">Tour Interest</label>
                    <select id="tour" name="tour" value={form.tour} onChange={handleChange} required>
                      <option value="">Select a tour</option>
                      <option>Ancient Heritage Trail</option>
                      <option>Safari Adventure</option>
                      <option>Tea & Waterfall Tour</option>
                      <option>Whale & Dolphin Watching</option>
                      <option>Southern Beach Escape</option>
                      <option>Kandy Cultural Tour</option>
                      <option>Custom Tour</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" placeholder="Tell us about your travel dates, group size, and any special requests..." value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="submit-btn">Send Inquiry</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
