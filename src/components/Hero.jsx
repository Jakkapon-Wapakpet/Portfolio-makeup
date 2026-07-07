import React from 'react';

const Hero = () => {
  return (
    <section id="home" class="h-screen w-full relative flex items-center justify-center overflow-hidden bg-charcoal-950">
      {/* Full screen background image */}
      <div class="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="Aurelia Beau Signature Makeup Portrait"
          class="w-full h-full object-cover object-center scale-105 animate-fade-in"
        />
        {/* Luxury Dark Overlay with warm gold/brown accents */}
        <div class="absolute inset-0 bg-gradient-to-t from-brown-950/95 via-charcoal-950/40 to-charcoal-950/60 z-10"></div>
      </div>

      {/* Magazine Text Content Overlay */}
      <div class="relative z-20 max-w-4xl mx-auto px-6 text-center text-white flex flex-col items-center justify-center h-full space-y-6 md:space-y-8 animate-slide-up">
        <div class="inline-flex items-center space-x-3">
          <span class="h-[1px] w-12 bg-gold-500"></span>
          <span class="text-[10px] md:text-xs uppercase tracking-[0.4em] font-semibold text-gold-400">
            Premium Makeup Artistry
          </span>
          <span class="h-[1px] w-12 bg-gold-500"></span>
        </div>
        
        <h1 class="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-wider font-serif">
          AURELIA BEAU
        </h1>
        
        <p class="text-gold-100/90 text-sm sm:text-lg md:text-xl font-light tracking-[0.2em] max-w-2xl font-serif italic">
          "ศิลปะแห่งการรังสรรค์ความงามอันประณีต สะท้อนเสน่ห์อันแท้จริงของคุณ"
        </p>

        <p class="text-cream-200/70 text-xs sm:text-sm font-light leading-relaxed max-w-xl">
          สัมผัสประสบการณ์แต่งหน้าระดับลักชัวรีที่ใส่ใจในรายละเอียด รังสรรค์ผลงานชิ้นเอกบนใบหน้าสำหรับวันสำคัญของคุณ ถ่ายแบบแฟชั่น และโอกาสพิเศษ
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full max-w-md">
          <a
            href="#contact"
            class="hover-link text-center w-full sm:w-auto px-10 py-4 bg-gold-500 hover:bg-white text-brown-950 hover:text-brown-950 text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg shadow-gold-500/20 rounded-sm"
          >
            จองคิวงาน
          </a>
          <a
            href="#gallery"
            class="hover-link text-center w-full sm:w-auto px-10 py-4 border border-white/40 hover:border-gold-500 text-white hover:text-gold-400 text-xs uppercase tracking-widest font-medium transition-all duration-300 rounded-sm bg-black/10 backdrop-blur-sm"
          >
            ชมแกลเลอรีผลงาน
          </a>
        </div>
      </div>

      {/* Scroll down indicator */}
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 opacity-60">
        <span class="text-[9px] uppercase tracking-[0.3em] text-cream-200">Scroll</span>
        <div class="w-[1px] h-10 bg-gradient-to-b from-gold-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
