import React from 'react';
import './Features.css';

function Features() {
  const featureList = [
    {
      title: 'Efficient Cataloging',
      description: 'Automated metadata harvesting and smart tagging. Organize thousands of titles with unparalleled precision and ease.',
      icon: '📚'
    },
    {
      title: 'Member Management',
      description: 'Build lasting relationships with your community through personalized reading profiles and engagement tracking.',
      icon: '👥'
    },
    {
      title: 'Digital Repository',
      description: 'A secure, high-fidelity home for digital assets, from rare manuscripts to contemporary e-publications.',
      icon: '☁️'
    }
  ];

  return (
    <section className="features section-spacing">
      <div className="container">
        <div className="features-header">
          <h2 className="section-title">Crafted for Curation</h2>
          <p className="section-subtitle">Every tool you need to manage a modern collection, built with intentionality and elegance.</p>
        </div>

        <div className="features-grid">
          {featureList.map((feature, index) => (
             <div className="feature-card" key={index}>
               <div className="feature-icon-wrapper">
                 <span className="feature-icon">{feature.icon}</span>
               </div>
               <h3 className="feature-title">{feature.title}</h3>
               <p className="feature-description">{feature.description}</p>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
