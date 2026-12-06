import React from 'react';
import Hero from './components/Hero';
import ProductsCatalog from './components/catalog/ProductsCatalog';
import OurWorkShowcase from './components/work/OurWorkShowcase';
import AboutUs from './components/about/AboutUs';
import ContactUs from './components/contact/ContactUs';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="app-root">
      <Hero />
      <ProductsCatalog />
      <OurWorkShowcase />
      <AboutUs />
      <ContactUs />
      <Footer />
    </main>
  );
}

