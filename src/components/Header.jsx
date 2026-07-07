import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [isMobileMenuOpen]);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Header & Navigation */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-cream-100/95 backdrop-blur-md border-b border-brown-200/60 py-3.5 shadow-sm'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
        id="main-header"
      >
        <div class="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Brand Logo */}
          <a href="#home" class="flex flex-col tracking-widest text-left select-none hover-link group" onClick={closeMenu}>
            <span
              className={`font-serif text-xl md:text-2xl font-light tracking-[0.25em] transition-colors duration-500 group-hover:text-gold-500 ${
                isScrolled ? 'text-brown-950' : 'text-white'
              }`}
              id="brand-logo-text"
            >
              AURELIA BEAU
            </span>
            <span
              className={`text-[8px] uppercase tracking-[0.3em] mt-0.5 pl-0.5 transition-colors duration-500 ${
                isScrolled ? 'text-brown-600' : 'text-cream-200'
              }`}
              id="brand-logo-sub"
            >
              Makeup Artistry
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            className={`hidden md:flex items-center space-x-10 ${
              isScrolled ? 'text-brown-950' : 'text-white'
            }`}
            id="nav-links-container"
          >
            {[
              { href: '#home', label: 'หน้าแรก' },
              { href: '#gallery', label: 'ผลงาน' },
              { href: '#transformation', label: 'ก่อน/หลังแต่ง' },
              { href: '#services', label: 'บริการ & ค่าบริการ' },
              { href: '#about', label: 'เกี่ยวกับเรา' },
              { href: '#contact', label: 'ติดต่อเรา' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover-link text-xs uppercase tracking-widest hover:text-gold-500 font-medium transition-colors duration-300 relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Nav Button (Desktop) */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className={`hover-link px-6 py-2.5 border transition-all duration-300 text-xs uppercase tracking-widest font-medium rounded-sm ${
                isScrolled
                  ? 'border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white'
                  : 'border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white'
              }`}
              id="nav-cta-btn"
            >
              จองคิวงาน
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={toggleMenu}
            className={`md:hidden flex flex-col justify-between w-6 h-4 focus:outline-none z-50 group ${
              isMobileMenuOpen ? 'open' : ''
            }`}
            aria-label="Toggle Menu"
          >
            <span
              className={`w-full h-[1.5px] transition-all duration-300 origin-left ${
                isMobileMenuOpen ? 'rotate-45 translate-y-[1px]' : ''
              } ${isScrolled || isMobileMenuOpen ? 'bg-brown-950' : 'bg-white'}`}
            />
            <span
              className={`w-full h-[1.5px] transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              } ${isScrolled || isMobileMenuOpen ? 'bg-brown-950' : 'bg-white'}`}
            />
            <span
              className={`w-full h-[1.5px] transition-all duration-300 origin-left ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-[1px]' : ''
              } ${isScrolled || isMobileMenuOpen ? 'bg-brown-950' : 'bg-white'}`}
            />
          </button>

        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 bg-cream-100 z-40 flex flex-col justify-center items-center space-y-8 md:hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        id="mobile-nav"
      >
        {[
          { href: '#home', label: 'หน้าแรก' },
          { href: '#gallery', label: 'ผลงาน' },
          { href: '#transformation', label: 'ก่อน/หลังแต่ง' },
          { href: '#services', label: 'บริการ & ค่าบริการ' },
          { href: '#about', label: 'เกี่ยวกับเรา' },
          { href: '#contact', label: 'ติดต่อเรา' },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className="mobile-nav-link text-lg uppercase tracking-[0.2em] font-light text-brown-950 hover:text-gold-500 transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={closeMenu}
          className="mobile-nav-link px-8 py-3 bg-brown-950 text-white hover:bg-gold-500 transition-all duration-300 text-xs uppercase tracking-widest font-semibold rounded-sm"
        >
          จองคิวงานตอนนี้
        </a>
      </div>
    </>
  );
};

export default Header;
