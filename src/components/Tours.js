import React, { useState } from 'react';
import './Tours.css';
import { FaClock, FaMapMarkerAlt, FaStar, FaArrowRight } from 'react-icons/fa';

const toursData = [
  {
    id: 1,
    category: 'Heritage',
    title: 'Ancient Heritage Trail',
    desc: 'Explore the UNESCO World Heritage sites of Anuradhapura, Polonnaruwa, Sigiriya rock fortress, and Dambulla cave temple.',
    image: 'https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=600&q=80',
    duration: '2 Days',
    location: 'Cultural Triangle',
    rating: 4.9,
    price: 'From $85',
  },
  {
    id: 2,
    category: 'Wildlife',
    title: 'Safari Adventure',
    desc: 'Thrilling wildlife safaris in Yala, Udawalawe, and Minneriya national parks. Spot leopards, elephants, and exotic birds.',
    image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80',
    duration: '1 Day',
    location: 'Yala / Udawalawe',
    rating: 4.8,
    price: 'From $65',
  },
  {
    id: 3,
    category: 'Nature',
    title: 'Tea & Waterfall Tour',
    desc: 'Visit lush tea factories, taste fresh Ceylon tea, and discover stunning waterfalls in the misty hills of Nuwara Eliya.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    duration: '1 Day',
    location: 'Nuwara Eliya',
    rating: 5.0,
    price: 'From $45',
  },
  {
    id: 4,
    category: 'Ocean',
    title: 'Whale & Dolphin Watching',
    desc: 'Sail into the Indian Ocean from Mirissa for an unforgettable encounter with blue whales and spinner dolphins.',
    image: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80',
    duration: '4 Hours',
    location: 'Mirissa',
    rating: 4.9,
    price: 'From $40',
  },
  {
    id: 5,
    category: 'Beach',
    title: 'Southern Beach Escape',
    desc: 'Relax on the golden beaches of Galle, Hikkaduwa, and Matara. Snorkel, surf, or simply soak in the sun.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    duration: '1-2 Days',
    location: 'Galle / Hikkaduwa',
    rating: 4.7,
    price: 'From $55',
  },
  {
    id: 6,
    category: 'Heritage',
    title: 'Kandy Cultural Tour',
    desc: 'Visit the sacred Temple of the Tooth Relic, Kandy Lake, and the Royal Botanical Gardens in Sri Lanka\'s cultural capital.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
    duration: '1 Day',
    location: 'Kandy',
    rating: 4.8,
    price: 'From $50',
  },
];

const categories = ['All', 'Heritage', 'Wildlife', 'Nature', 'Ocean', 'Beach'];

const Tours = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? toursData : toursData.filter(t => t.category === active);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="tours" className="tours">
      <div className="tours-container">
        <div className="section-title">
          <span>Our Tours</span>
          <h2>Explore Sri Lanka Your Way</h2>
          <p>From ancient ruins to pristine beaches, every tour is crafted for an authentic experience.</p>
        </div>

        <div className="filter-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="tours-grid">
          {filtered.map(tour => (
            <div className="tour-card" key={tour.id}>
              <div className="tour-img-wrap">
                <img src={tour.image} alt={tour.title} />
                <div className="tour-category">{tour.category}</div>
                <div className="tour-price">{tour.price}</div>
              </div>
              <div className="tour-body">
                <div className="tour-meta">
                  <span><FaClock /> {tour.duration}</span>
                  <span><FaMapMarkerAlt /> {tour.location}</span>
                  <span className="tour-rating"><FaStar /> {tour.rating}</span>
                </div>
                <h3>{tour.title}</h3>
                <p>{tour.desc}</p>
                <button className="tour-btn" onClick={scrollToContact}>
                  Book This Tour <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tours;
