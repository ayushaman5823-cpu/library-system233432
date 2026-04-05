import React from 'react';
import './Testimonial.css';
import avatar from '../assets/avatar.png';

function Testimonial() {
  return (
    <section className="testimonial section-spacing">
      <div className="container">
        <div className="testimonial-header">
          <p className="testimonial-eyebrow">Librarians & Archivists</p>
          <h2 className="section-title">What Our Librarians Say</h2>
        </div>

        <div className="testimonial-card">
          <div className="quote-icon">“</div>
          <p className="testimonial-quote">
            "The Living Archive has transformed our workspace from a chaotic spreadsheet-driven routine into a calm, curated experience. It's rare to find software that respects the craft of librarianship as much as this does."
          </p>
          <div className="testimonial-author">
            <img src={avatar} alt="Dr. Elena Rodriguez" className="author-avatar" />
            <div className="author-info">
              <p className="author-name">Dr. Elena Rodriguez</p>
              <p className="author-role">Chief Archivist, Metropolitan Library</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
