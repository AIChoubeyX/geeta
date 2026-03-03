import React from 'react';
import Header from '../layouts/Header';
import Hero from '../components/Hero';
import ScrollWisdom from '../components/ScrollWisdom';
import About from '../components/About';
import Features from '../components/Features';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="font-sans antialiased text-white bg-[var(--color-cosmic-bg)] min-h-screen">
      <Header />
      <main>
        <Hero />
        <ScrollWisdom />
        <About />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
