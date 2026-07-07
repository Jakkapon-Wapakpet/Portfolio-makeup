import React, { useState } from 'react';

const BeforeAfter = () => {
  const [position, setPosition] = useState(50);

  const handleSliderChange = (e) => {
    setPosition(e.target.value);
  };

  return (
    <section id="transformation" className="py-28 md:py-36 bg-cream-100 border-t border-cream-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20 reveal">
          <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600">The Art of Transformation</p>
          <h2 className="text-3xl md:text-4xl font-light text-brown-950 tracking-wide font-serif">ก่อนแต่ง & หลังแต่ง (Before / After)</h2>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-2"></div>
          <p className="text-brown-700 text-sm font-light leading-relaxed">
            ชมพลังแห่งศิลปะการแต่งหน้าเพื่อปรับแก้ไขรูปหน้าและงานผิวอย่างประณีต ดึงประกายความงดงามและเสน่ห์ของผิวพรรณจริงให้โดดเด่นสมบูรณ์แบบ
          </p>
        </div>

        {/* Before/After Slider Component */}
        <div className="reveal max-w-4xl mx-auto">
          <div
            className="before-after-slider relative overflow-hidden select-none w-full aspect-[3/2] shadow-2xl border border-gold-200/30 rounded-sm"
            id="ba-slider"
            style={{ '--position': `${position}%` }}
          >
            {/* Base Layer: After (หลังแต่ง) */}
            <img
              src="/images/after.jpg"
              alt="After Makeup"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
            />
            
            {/* Top Layer: Before (ก่อนแต่ง) - Clipped from the right side */}
            <img
              src="/images/before.jpg"
              alt="Before Makeup"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            />
            
            {/* Slider Split Bar */}
            <div
              className="absolute inset-y-0 w-[1.5px] bg-gold-500 pointer-events-none"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-cream-100 border border-gold-500 rounded-full flex items-center justify-center shadow-lg text-gold-600 hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" className="rotate-90 origin-center" />
                </svg>
              </div>
            </div>

            {/* Range Input Overlay (covers full container for drag and touch) */}
            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              id="ba-range"
              aria-label="เลื่อนสไลเดอร์ดูเปรียบเทียบก่อนแต่งและหลังแต่ง"
            />
          </div>
          
          {/* Label Indicators */}
          <div className="flex justify-between items-center max-w-4xl mx-auto mt-4 px-2 text-xs uppercase tracking-widest text-brown-700 font-medium">
            <span>ก่อนแต่ง (Before)</span>
            <span className="text-gold-600 hidden sm:inline text-[11px] normal-case tracking-normal">
              เลื่อนแผงควบคุมไปทางซ้าย-ขวาเพื่อเปรียบเทียบผลลัพธ์
            </span>
            <span>หลังแต่ง (After)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
