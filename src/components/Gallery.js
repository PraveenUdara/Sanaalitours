import React, { useState } from 'react';
import './Gallery.css';
import { FaTimes } from 'react-icons/fa';

const images = [
  { src: 'https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80', alt: 'Tea Plantation', span: 'wide' },
  { src: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80', alt: 'Safari Elephant' },
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80', alt: 'Beach Galle' },
  { src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80', alt: 'Kandy Temple', span: 'tall' },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', alt: 'Waterfall' },
  { src: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80', alt: 'Whale Watching' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', alt: 'Sigiriya Rock', span: 'wide' },
  { src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80', alt: 'Sri Lanka Landscape' },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <div className="section-title">
          <span>Gallery</span>
          <h2>Moments from Our Tours</h2>
          <p>A glimpse of the incredible experiences waiting for you in Sri Lanka.</p>
        </div>

        <div className="gallery-grid">
          {images.map((img, i) => (
            <div
              key={i}
              className={`gallery-item ${img.span || ''}`}
              onClick={() => setLightbox(img)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span>{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)}>
            <FaTimes />
          </button>
          <img src={lightbox.src} alt={lightbox.alt} onClick={e => e.stopPropagation()} />
          <p>{lightbox.alt}</p>
        </div>
      )}
    </section>
  );
};

export default Gallery;
