import React from 'react';
import './FeaturedCollections.css';
import coverArt from '../assets/cover_art.png';
import coverHistory from '../assets/cover_history.png';
import coverEthics from '../assets/cover_ethics.png';
import coverUrban from '../assets/cover_urban.png';

function FeaturedCollections() {
  const collections = [
    {
      title: 'Modern Minimalist Design',
      category: 'Art & Design',
      image: coverArt,
      bgColor: '#175676'
    },
    {
      title: 'The Golden Age of Print',
      category: 'History',
      image: coverHistory,
      bgColor: '#8c3a3a'
    },
    {
      title: 'Ethical Archiving',
      category: 'Philosophy',
      image: coverEthics,
      bgColor: '#2E5E4E'
    },
    {
      title: 'Urban Architecture',
      category: 'Science',
      image: coverUrban,
      bgColor: '#1b263b'
    }
  ];

  return (
    <section className="featured section-spacing">
      <div className="container">
        <div className="featured-header">
          <h2 className="section-title">Featured Collections</h2>
          <div className="featured-header-right">
            <p className="section-subtitle">Explore the hand-picked archives currently trending in the library.</p>
            <a href="#" className="view-catalog-link">View Catalog &rarr;</a>
          </div>
        </div>

        <div className="collections-grid">
          {collections.map((item, index) => (
            <div className="collection-card" key={index}>
              <div className="collection-image-wrapper" style={{ backgroundColor: item.bgColor }}>
                <img src={item.image} alt={item.title} className="collection-image" />
                <span className="category-chip">{item.category}</span>
              </div>
              <h3 className="collection-title">{item.title}</h3>
              <p className="collection-category">{item.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCollections;
