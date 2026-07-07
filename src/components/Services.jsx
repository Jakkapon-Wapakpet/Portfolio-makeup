import React from 'react';

const Services = ({ onInquire }) => {
  const SERVICES = [
    {
      id: 'bridal',
      category: 'Bridal',
      price: '฿12,000',
      title: 'แต่งหน้า & ทำผมเจ้าสาว',
      features: [
        'รวมบริการทดลองแต่งหน้า & ให้คำปรึกษา',
        'เตรียมนวดบำรุงผิวหน้าและสปาผิวก่อนแต่ง',
        'ขนตาปลอมระดับพรีเมียมจัดแต่งเฉพาะบุคคล',
        'ชุดอุปกรณ์ Touch-Up พกพาในวันงานจริง',
      ],
      featured: false,
    },
    {
      id: 'event',
      category: 'Event Glam',
      price: '฿4,500',
      title: 'แต่งหน้าออกงานทั่วไป / Glam',
      features: [
        'การแรเงาและแก้ไขไฮไลท์ปรับโครงหน้า',
        'ขนตาปลอมคุณภาพสูงแบบช่อพิเศษ',
        'งานผิวแอร์บรัชฟินิชสวยพร้อมออกกล้อง',
        'ลงสเปรย์เซ็ตอัพล็อคเมคอัพยาวนาน',
      ],
      featured: true,
      badgeText: 'ได้รับความนิยม',
    },
    {
      id: 'editorial',
      category: 'Fashion',
      price: '฿6,000',
      priceSuffix: '/คิว',
      title: 'ถ่ายแบบ / แฟชั่น / โฆษณา',
      features: [
        'วางแผนงานดีไซน์ลุคร่วมกับทีมงาน',
        'สไตล์แต่งหน้าสร้างสรรค์สไตล์อาวองการ์ด',
        'ช่างสแตนด์บายเฝ้าดูแลผิวเมคอัพในกองถ่าย',
        'ลงเมคอัพผิวตัว คอ บ่า ไหล่ เพื่อความโกลว์',
      ],
      featured: false,
    },
    {
      id: 'workshop',
      category: 'Education',
      price: '฿3,500',
      title: 'เวิร์กช็อปสอนแต่งหน้า',
      features: [
        'เรียนสอนตัวต่อตัวเวลา 90 นาทีเต็ม',
        'เปิดกระเป๋าเครื่องสำอางวิเคราะห์การแต่งตัว',
        'สอนเทคนิคการแต่งหน้าจากกลางวันสู่กลางคืน',
        'แจกแผ่นโครงหน้าวิเคราะห์การลงไฮไลท์ส่วนตัว',
      ],
      featured: false,
    },
  ];

  return (
    <section id="services" className="py-28 md:py-36 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20 reveal">
          <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-light text-brown-950 tracking-wide font-serif">บริการ & อัตราค่าบริการ</h2>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-2"></div>
          <p className="text-brown-700 text-sm font-light leading-relaxed">
            ตารางอัตราค่าบริการแต่งหน้าแบบมืออาชีพสำหรับวันสำคัญและโอกาสพิเศษ รังสรรค์ความงามเฉพาะตัวเพื่อคุณ
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={`flex flex-col justify-between h-full p-8 transition-all duration-500 group rounded-sm ${
                service.featured
                  ? 'bg-brown-50 border-2 border-gold-400/50 shadow-lg relative hover:shadow-xl'
                  : 'bg-cream-50 border border-brown-200/50 hover:border-gold-500/50 hover:shadow-xl hover:shadow-gold-500/5'
              }`}
            >
              {service.featured && service.badgeText && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold-500 text-white text-[9px] uppercase tracking-[0.2em] font-semibold py-1 px-4 shadow-md rounded-full">
                  {service.badgeText}
                </div>
              )}
              
              <div className="space-y-6">
                <div className="flex justify-between items-start mt-2">
                  <span className="text-xs uppercase tracking-widest text-gold-600 font-semibold">
                    {service.category}
                  </span>
                  <span className="text-xl font-light text-brown-950 font-serif">
                    {service.price}
                    {service.priceSuffix && (
                      <span className="text-xs text-brown-700">{service.priceSuffix}</span>
                    )}
                  </span>
                </div>
                
                <h3
                  className={`text-lg font-light text-brown-950 font-serif transition-colors ${
                    service.featured
                      ? 'group-hover:text-gold-600'
                      : 'group-hover:text-gold-500'
                  }`}
                >
                  {service.title}
                </h3>
                
                <div className="w-8 h-[1px] bg-gold-400"></div>
                
                <ul className="space-y-3 text-xs text-brown-700 font-light leading-relaxed">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1 h-1 bg-gold-500 rounded-full shrink-0"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onInquire && onInquire(service.id)}
                className={`hover-link mt-8 w-full py-3 transition-all duration-300 text-xs uppercase tracking-widest font-semibold rounded-sm ${
                  service.featured
                    ? 'bg-brown-950 hover:bg-gold-500 text-white'
                    : 'border border-brown-200 group-hover:border-gold-500 text-brown-800 group-hover:bg-gold-500 group-hover:text-white'
                }`}
              >
                สอบถามคิวงาน
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
