import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-charcoal-950 text-cream-100 border-t border-charcoal-900 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center space-y-10">
        
        {/* Typography Brand */}
        <div className="flex flex-col tracking-widest text-center">
          <span className="font-serif text-2xl font-light text-white tracking-[0.25em]">AURELIA BEAU</span>
          <span className="text-[9px] uppercase text-gold-400 tracking-[0.35em] mt-1">Makeup Artistry</span>
        </div>

        {/* Social Media Links (Instagram, TikTok, Line) */}
        <div className="flex items-center space-x-10">
          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link text-cream-200 hover:text-gold-500 transition-colors flex flex-col items-center space-y-1"
            aria-label="Instagram"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span className="text-[9px] uppercase tracking-widest mt-1 text-cream-200/50">Instagram</span>
          </a>
          
          {/* TikTok */}
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link text-cream-200 hover:text-gold-500 transition-colors flex flex-col items-center space-y-1"
            aria-label="TikTok"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.525.02c1.31.01 2.61-.01 3.91.02.08 1.53.63 3.01 1.62 4.16.89.96 2.09 1.61 3.37 1.87v3.83c-1.32-.08-2.61-.53-3.72-1.29-.71-.5-1.33-1.12-1.83-1.84v6.86c.03 2.21-.83 4.38-2.42 5.92-1.9 1.88-4.71 2.66-7.34 2.03-2.58-.61-4.74-2.56-5.59-5.11-.97-2.88-.13-6.28 2.09-8.32 1.63-1.52 3.91-2.22 6.13-1.9v3.8c-1.23-.22-2.54.14-3.41 1.04-.99 1.01-1.2 2.68-.48 3.9.72 1.23 2.21 1.95 3.63 1.72 1.23-.19 2.22-1.18 2.45-2.41.05-.28.03-.57.03-.85V0h1.65z"/>
            </svg>
            <span className="text-[9px] uppercase tracking-widest mt-1 text-cream-200/50">TikTok</span>
          </a>

          {/* Line */}
          <a
            href="https://line.me"
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link text-cream-200 hover:text-gold-500 transition-colors flex flex-col items-center space-y-1"
            aria-label="Line"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 5.58 2 10c0 3.96 3.63 7.37 8.52 7.97.33.07.78.22.9.51.11.27.07.69.03.96l-.16.99c-.05.3-.23 1.18.99.64 1.22-.54 6.58-3.87 8.98-6.62C20.1 12.38 22 10 22 10c0-4.42-4.48-8-10-8zm-4.63 11.25H6.12c-.2 0-.37-.17-.37-.37V8.88c0-.2.17-.37.37-.37h1.25c.2 0 .37.17.37.37v4c0 .2-.17.37-.37.37zm3.17 0H9.29c-.2 0-.37-.17-.37-.37V8.88c0-.2.17-.37.37-.37h1.25c.2 0 .37.17.37.37v4c0 .2-.17.37-.37.37zm4.27-.37c0 .2-.17.37-.37.37h-2.12c-.2 0-.37-.17-.37-.37V8.88c0-.2.17-.37.37-.37h.88v2.87h.87c.2 0 .37.17.37.37v.88zm4.26 0c0 .2-.17.37-.37.37h-2.12c-.2 0-.37-.17-.37-.37V8.88c0-.2.17-.37.37-.37h2.12c.2 0 .37.17.37.37v.88c0 .2-.17.37-.37.37h-.88v.5h.88c.2 0 .37.17.37.37v.88c0 .2-.17.37-.37.37h-.88v.5h.88c.2 0 .37.17.37.37v.88z" />
            </svg>
            <span className="text-[9px] uppercase tracking-widest mt-1 text-cream-200/50">Line Official</span>
          </a>
        </div>

        {/* Copyright text */}
        <div className="flex flex-col sm:flex-row justify-between items-center w-full max-w-5xl border-t border-charcoal-900 pt-8 text-[11px] text-cream-300/40 tracking-wider space-y-4 sm:space-y-0">
          <p>&copy; {new Date().getFullYear()} Aurelia Beau. All rights reserved.</p>
          <p>Handcrafted Luxury by Antigravity</p>
          <a href="#home" className="hover-link flex items-center space-x-1.5 hover:text-gold-500 transition-colors">
            <span>กลับสู่ด้านบน</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
