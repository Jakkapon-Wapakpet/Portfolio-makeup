import React, { useState, useEffect } from 'react';

const TESTIMONIALS = [
  {
    id: 0,
    quote: '"คุณออเรเลียช่วยเสกลุคเจ้าสาวให้ฉันสวยมั่นใจที่สุดในชีวิต งานผิวฉ่ำธรรมชาติและแอร์บรัชทนน้ำตา ทนความชื้นและการเต้นรำได้ดีมาก ถ่ายรูปออกมาสวยไร้ที่ติประทับใจมากค่ะ"',
    name: 'Sophia Rose',
    role: 'คุณเจ้าสาวแต่งหน้างานวิวาห์',
  },
  {
    id: 1,
    quote: '"ได้ร่วมงานกับคุณออเรเลียสำหรับงานแคมเปญแฟชั่นคอลเลกชันใหม่ ความแม่นยำในการเขียนลายเส้นอายไลเนอร์สีทองและความรู้เกี่ยวกับองศาแสงและการถ่ายรูปยอดเยี่ยมมาก เป็นศิลปินตัวจริงครับ"',
    name: 'Liam Kenneth',
    role: 'ผู้อำนวยการฝ่ายศิลป์ นิตยสาร Vane',
  },
  {
    id: 2,
    quote: '"มาเรียนเวิร์กช็อปแต่งหน้าเดี่ยวกับคุณออเรเลีย คุ้มค่าและประทับใจมากค่ะ ได้รู้จุดเด่นของโครงหน้าตัวเอง วิธีเลือกเฉดสียอดเยี่ยม และสเต็ปแต่งหน้าง่ายๆ ในชีวิตประจำวัน แนะนำเลยค่ะ"',
    name: 'Emily Taylor',
    role: 'ผู้เรียนเวิร์กช็อปส่วนตัว',
  },
];

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handleDotClick = (idx) => {
    setCurrentSlide(idx);
  };

  return (
    <section className="py-28 bg-cream-50 border-t border-cream-200 overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-6 text-center reveal">
        <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600 mb-2">Kind Words</p>
        <h2 className="text-3xl md:text-4xl font-light text-brown-950 tracking-wide font-serif mb-12">ความประทับใจจากลูกค้า</h2>
        
        {/* Slider Container */}
        <div className="relative min-h-[220px] sm:min-h-[180px] flex items-center justify-center">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={item.id}
              className={`testimonial-slide transition-all duration-500 space-y-6 absolute inset-0 flex flex-col justify-center items-center ${
                currentSlide === idx
                  ? 'opacity-100 pointer-events-auto scale-100'
                  : 'opacity-0 pointer-events-none scale-95'
              }`}
            >
              <p className="text-base md:text-xl font-light italic text-brown-850 leading-relaxed max-w-2xl mx-auto">
                {item.quote}
              </p>
              <div>
                <h5 className="text-sm font-semibold tracking-wider text-brown-950 uppercase">{item.name}</h5>
                <p className="text-[10px] tracking-widest text-gold-600 uppercase mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation indicators */}
        <div className="flex justify-center items-center space-x-3 mt-8">
          <button
            onClick={handlePrev}
            id="prev-testimonial"
            className="text-brown-800 hover:text-gold-500 p-2 transition-colors focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          
          <div className="flex space-x-1.5" id="testimonial-dots">
            {TESTIMONIALS.map((item, idx) => (
              <span
                key={item.id}
                onClick={() => handleDotClick(idx)}
                className={`testimonial-dot w-2 h-2 rounded-full cursor-pointer transition-colors ${
                  currentSlide === idx
                    ? 'bg-gold-500'
                    : 'bg-brown-200 hover:bg-gold-300'
                }`}
              ></span>
            ))}
          </div>

          <button
            onClick={handleNext}
            id="next-testimonial"
            className="text-brown-800 hover:text-gold-500 p-2 transition-colors focus:outline-none"
            aria-label="Next Testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
