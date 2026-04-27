import React, { useState, useEffect } from 'react';
import './FloatingButtons.css';
import { FaWhatsapp, FaFacebook, FaChevronUp, FaTimes, FaCommentDots } from 'react-icons/fa';

const FloatingButtons = () => {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Scroll to top */}
      {showTop && (
        <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Back to top">
          <FaChevronUp />
        </button>
      )}

      {/* Floating social cluster */}
      <div className="floating-cluster">
        {/* Expandable buttons */}
        <div className={`float-items ${open ? 'open' : ''}`}>
          <a
            href="https://wa.me/94770000000"
            target="_blank"
            rel="noreferrer"
            className="float-btn whatsapp"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
            <span className="float-label">WhatsApp</span>
          </a>
          <a
            href="https://www.facebook.com/Sanaalitours"
            target="_blank"
            rel="noreferrer"
            className="float-btn facebook"
            aria-label="Facebook"
          >
            <FaFacebook />
            <span className="float-label">Facebook</span>
          </a>
        </div>

        {/* Toggle button */}
        <button
          className={`float-toggle ${open ? 'active' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle social links"
        >
          {open ? <FaTimes /> : <FaCommentDots />}
        </button>
      </div>
    </>
  );
};

export default FloatingButtons;
