import React from 'react';

const Brands = () => {
  const BRANDS = [
    { name: 'CHANEL' },
    { name: 'DIOR' },
    { name: 'YSL' },
    { name: 'CHARLOTTE TILBURY', isSmall: true },
    { name: 'TOM FORD' },
    { name: 'NARS' },
    { name: 'HOURGLASS' },
    { name: 'M·A·C' },
  ];

  return (
    <section className="py-20 bg-cream-100 border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <div className="reveal max-w-3xl mx-auto space-y-4 mb-12">
          <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600">Premium Makeup Kit</p>
          <h3 className="text-2xl md:text-3xl font-light text-brown-950 font-serif">แบรนด์ระดับเคาน์เตอร์แบรนด์ที่เลือกใช้</h3>
          <p className="text-brown-700 text-xs md:text-sm font-light leading-relaxed">
            เราใช้เฉพาะเครื่องสำอางระดับไฮเอนด์และผลิตภัณฑ์ถนอมผิวชั้นนำ เพื่อความบางเบา ปลอดภัย และคงอยู่ทนนานอย่างไร้ที่ติ
          </p>
        </div>

        {/* Brands Minimalist Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 items-center justify-items-center max-w-5xl mx-auto opacity-75 select-none reveal">
          {BRANDS.map((brand, idx) => (
            <div
              key={idx}
              className="p-6 border border-brown-200/50 hover:border-gold-500 hover:bg-cream-50 transition-all duration-300 w-full rounded-sm text-center"
            >
              <span
                className={`font-serif tracking-[0.25em] font-medium text-brown-900 block ${
                  brand.isSmall ? 'text-xs' : 'text-sm'
                }`}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
