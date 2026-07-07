import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-28 md:py-36 bg-cream-50 border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Portrait Side (Left on desktop) */}
          <div className="lg:col-span-5 flex justify-center relative reveal">
            <div className="relative w-full max-w-sm aspect-[3/4] group">
              {/* Decorative Border */}
              <div className="absolute -inset-4 border border-gold-400/40 -translate-x-4 -translate-y-4 -z-10 transition-transform duration-500 group-hover:-translate-x-2 group-hover:-translate-y-2"></div>
              
              <div className="w-full h-full overflow-hidden shadow-xl rounded-sm">
                <img
                  src="/images/artist.jpg"
                  alt="Aurelia Beau - Professional Makeup Artist"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-cream-100 border border-gold-200/50 p-4 shadow-lg text-center hidden sm:block animate-float">
                <span className="block text-2xl font-light text-brown-950 font-serif">3+</span>
                <span className="text-[9px] uppercase tracking-wider text-brown-700">ปีในวงการบิวตี้</span>
              </div>
            </div>
          </div>

          {/* Bio Side (Right on desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8 text-left reveal">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600">The Artist</p>
              <h2 className="text-3xl md:text-4xl font-light text-brown-950 tracking-wide font-serif">รู้จักกับ Aurelia Beau</h2>
              <div className="w-12 h-[1px] bg-gold-500 mt-2"></div>
            </div>

            <h3 className="text-lg md:text-xl font-light text-gold-600 italic font-serif">
              "การแต่งหน้าไม่ใช่การพรางตัวตน แต่คือการเปิดเผยประกายความงามตามธรรมชาติของคุณ"
            </h3>

            <div className="space-y-4 text-brown-800 text-sm md:text-base font-light leading-relaxed">
              <p>
                ตลอดการทำงานเป็นช่างแต่งหน้าอาชีพ ฉันยึดมั่นในการแต่งหน้าที่เน้นงานผิวที่โกลว์ใสเป็นธรรมชาติ (Skin-Focused Glow) และการปรับแต่งสัดส่วนอย่างประณีตเพื่อให้เหมาะกับโครงหน้าของแต่ละคน ลุคแต่งหน้าจึงไม่ใช่แค่สวยในวันงานจริง แต่ยังดูสมบูรณ์แบบเป็นธรรมชาติเมื่อมองผ่านกล้องถ่ายภาพความละเอียดสูง (HD Camera-Ready)
              </p>
              <p>
                ด้วยเหตุนี้ ฉันจึงเลือกสรรผลิตภัณฑ์เฉพาะกลุ่มเครื่องสำอางและสกินแคร์ระดับเคาน์เตอร์แบรนด์ไฮเอนด์เท่านั้น เพื่อประสิทธิภาพการติดทนนาน มอบสัมผัสที่บางเบาสบายผิว และความพึงพอใจสูงสุดในทุกโอกาสพิเศษของคุณ
              </p>
            </div>

            {/* Professional Certifications list */}
            <div className="pt-6 border-t border-cream-300">
              <h4 className="text-xs uppercase tracking-widest text-brown-900 font-semibold mb-3">ใบรับรอง & ประสบการณ์</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-brown-800 font-light">
                {[
                  'สถาบันแต่งหน้าชั้นนำ Elite London Academy',
                  'ผ่านการอบรมเทคนิคพิเศษ Masterclass by Mario',
                  'ผู้ออกแบบความงามงานถ่ายแบบนิตยสารแฟชั่น',
                  'ประกาศนียบัตรผู้เชี่ยวชาญแต่งหน้าเจ้าสาวลักชัวรี',
                ].map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-gold-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
