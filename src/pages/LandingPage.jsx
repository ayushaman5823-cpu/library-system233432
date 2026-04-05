import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import FeaturedCollections from '../components/FeaturedCollections';
import Testimonial from '../components/Testimonial';
import Footer from '../components/Footer';

function LandingPage() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <FeaturedCollections />
      <Testimonial />
      <Footer />
    </>
  );
}

export default LandingPage;
