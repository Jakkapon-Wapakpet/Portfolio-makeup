import React, { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import BeforeAfter from './components/BeforeAfter';
import About from './components/About';
import Brands from './components/Brands';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

function App() {
  const [selectedService, setSelectedService] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleInquire = (serviceValue) => {
    setSelectedService(serviceValue);
    
    // Smooth scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerToast = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 5000);
  };

  // Scroll Reveal (Intersection Observer)
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target); // Animate once
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of element is in viewport
        rootMargin: '0px 0px -50px 0px', // Offset slightly
      }
    );

    reveals.forEach((rev) => {
      revealObserver.observe(rev);
    });

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="relative overflow-x-hidden bg-cream-100 text-brown-950 font-sans">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Header & Navigation */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Portfolio Gallery */}
      <Gallery onInquire={handleInquire} />

      {/* Before / After Slider */}
      <BeforeAfter />

      {/* About Section */}
      <About />

      {/* Luxury Brands */}
      <Brands />

      {/* Services & Pricing */}
      <Services onInquire={handleInquire} />

      {/* Testimonials */}
      <Testimonials />

      {/* Contact Form */}
      <Contact
        selectedService={selectedService}
        setSelectedService={setSelectedService}
        triggerToast={triggerToast}
      />

      {/* Footer */}
      <Footer />

      {/* Success Toast Notification */}
      <Toast show={showToast} />
    </div>
  );
}

export default App;
