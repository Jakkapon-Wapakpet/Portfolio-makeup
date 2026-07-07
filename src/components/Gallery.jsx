import React, { useState, useEffect } from 'react';

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'bridal',
    src: '/images/bridal.jpg',
    alt: 'แต่งหน้าเจ้าสาวลักชัวรี',
    title: 'แต่งหน้าเจ้าสาวสุดคลาสสิก',
    subtitle: 'Bridal Artistry',
    hoverTitle: 'Timeless Elegance',
    hoverDesc: 'ความสง่างามที่ไร้กาลเวลา สำหรับวันสำคัญเพียงครั้งเดียวในชีวิตของคุณ',
    desc: 'ลุคเจ้าสาวที่มีความสง่างามเหนือกาลเวลา เน้นผิวพรรณที่ดูเนียนเปล่งประกายชุ่มชื้น แต่งแต้มเปลือกตาด้วยโทนสีแชมเปญผสมชิมเมอร์เนื้อละเอียด ปัดขนตาเส้นต่อเส้นดูเป็นธรรมชาติ และทาริมฝีปากด้วยสีพีชนู้ดเนื้อซาตินหรูหรา เพื่อความสวยโดดเด่นตลอดทั้งวันสำคัญ',
    serviceValue: 'bridal'
  },
  {
    id: 2,
    category: 'editorial',
    src: '/images/editorial.jpg',
    alt: 'ถ่ายแบบแฟชั่นโกลด์',
    title: 'แฟชั่นโกลด์ล้ำสมัย',
    subtitle: 'Editorial / Runway',
    hoverTitle: 'Gold Avant-Garde',
    hoverDesc: 'ศิลปะการเน้นลายเส้นเมทัลลิกและผิวโกลด์ฉ่ำน้ำ ออกแบบมาสำหรับนิตยสารแฟชั่น',
    desc: 'คอนเซ็ปต์การแต่งหน้าระดับแฟชั่นรันเวย์และการถ่ายแบบไฮแฟชั่น ผสมผสานดีเทลอายไลเนอร์สีทองเมทัลลิกกราฟิกสะดุดตา เข้าคู่กับงานผิวกลาสสกินที่ดูฉ่ำน้ำแบบสุขภาพดี บล็อกคิ้วตั้งเรียงเส้น และทาริมฝีปากด้วยสีนู้ดเนื้อเวลเวทนุ่มละมุน',
    serviceValue: 'editorial'
  },
  {
    id: 3,
    category: 'special-events',
    src: '/images/special_event.jpg',
    alt: 'แต่งหน้าออกงานบรอนซ์',
    title: 'แต่งหน้าออกงานโทนบรอนซ์หรูหรา',
    subtitle: 'Special Events',
    hoverTitle: 'Sultry Bronze',
    hoverDesc: 'ความหรูหราและดึงดูดใจในการออกงานปาร์ตี้สำคัญ ค่ำคืนกาล่าดินเนอร์',
    desc: 'ลุคแต่งหน้าออกงานกาล่าและพรมแดงที่เป็นเอกลักษณ์ บล็อกตาสีบรอนซ์ทองและทองแดงวอร์มโทน ฟุ้งๆ สโมกกี้อายเบาๆ เขียนอินไลเนอร์และติดขนตาแผ่หนาช่วยขับดวงตาให้มีเสน่ห์ลุ่มลึก พร้อมเชดดิ้งไฮไลท์เน้นความคมชัดของโหนกแก้ม',
    serviceValue: 'event'
  },
  {
    id: 4,
    category: 'special-events',
    src: '/images/natural_glam.jpg',
    alt: 'แต่งหน้างานผิวธรรมชาติ',
    title: 'ผิวฉ่ำวาวเน้นงานผิวธรรมชาติ',
    subtitle: 'Natural Glam',
    hoverTitle: 'Dewy Radiance',
    hoverDesc: 'ลุคเบาๆ แต่ดูแพง เหมาะสำหรับวันทำงาน ออกเดท หรือนัดหมายพิเศษทั่วไป',
    desc: 'สไตล์การแต่งหน้าในแนว \'Clean Girl Aesthetic\' ที่เน้นการเผยผิวจริงที่ดูเปล่งปลั่งสุขภาพดีจากภายใน แต่งเติมคิ้วด้วยเจลปัดธรรมชาติ ปัดแก้มสีพีชระเรื่อเนื้อครีม ไฮไลท์เฉพาะจุดตกกระทบแสง และเคลือบริมฝีปากด้วยลิปกลอสสีใสชุ่มชื่น',
    serviceValue: 'event'
  }
];

const Gallery = ({ onInquire }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItemIndex, setSelectedItemIndex] = useState(null); // Index in the activeItems list

  // Filter items based on activeFilter
  const activeItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  // Manage body scroll locking when lightbox is open
  useEffect(() => {
    if (selectedItemIndex !== null) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [selectedItemIndex]);

  // Keydown controls for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedItemIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemIndex, activeItems.length]);

  const closeLightbox = () => {
    setSelectedItemIndex(null);
  };

  const nextImage = () => {
    setSelectedItemIndex((prevIndex) => (prevIndex + 1) % activeItems.length);
  };

  const prevImage = () => {
    setSelectedItemIndex((prevIndex) => (prevIndex - 1 + activeItems.length) % activeItems.length);
  };

  const handleCtaClick = (serviceValue) => {
    closeLightbox();
    if (onInquire && serviceValue) {
      onInquire(serviceValue);
    }
  };

  const currentItem = selectedItemIndex !== null ? activeItems[selectedItemIndex] : null;

  return (
    <section id="gallery" className="py-28 md:py-36 bg-cream-50 border-t border-cream-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20 reveal">
          <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600">Visual Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-light text-brown-950 tracking-wide font-serif">แกลเลอรีผลงาน</h2>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-2"></div>
          <p className="text-brown-700 text-sm font-light leading-relaxed">
            รวบรวมผลงานรังสรรค์ความงามหลากสไตล์ คัดกรองตามหมวดหมู่เพื่อค้นหาลุคที่เป็นแรงบันดาลใจสำหรับคุณ
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 mb-14 reveal">
          {[
            { id: 'all', label: 'ทุกลุค (All Looks)' },
            { id: 'bridal', label: 'แต่งหน้าเจ้าสาว (Bridal)' },
            { id: 'editorial', label: 'ถ่ายแบบ/แฟชั่น (Editorial)' },
            { id: 'special-events', label: 'ออกงานทั่วไป (Special Events)' },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`hover-link text-xs uppercase tracking-widest py-2 px-5 border-b-2 transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'border-gold-500 text-gold-600 font-semibold'
                  : 'border-transparent text-brown-700 hover:text-gold-500 font-medium'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div id="gallery-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
          {activeItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedItemIndex(idx)}
              className="gallery-item group relative aspect-[3/4] overflow-hidden bg-cream-200 cursor-pointer shadow-md rounded-sm transition-all duration-500 transform hover:scale-[1.02]"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-cream-100/95 flex flex-col justify-between p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[10px] tracking-widest uppercase text-gold-600 font-semibold">
                  {item.subtitle}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl font-light text-brown-950 font-serif">
                    {item.hoverTitle}
                  </h3>
                  <p className="text-xs text-brown-700 leading-relaxed font-light">
                    {item.hoverDesc}
                  </p>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-brown-950 underline underline-offset-4 decoration-gold-500 font-medium">
                  คลิกเพื่อขยายดู
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {currentItem && (
        <div
          onClick={(e) => e.target.id === 'lightbox' && closeLightbox()}
          id="lightbox"
          className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-sm transition-all duration-300 flex items-center justify-center p-4"
        >
          <button
            onClick={closeLightbox}
            id="lightbox-close"
            className="absolute top-6 right-6 text-white hover:text-gold-400 text-3xl focus:outline-none transition-colors"
            aria-label="Close Lightbox"
          >
            &times;
          </button>
          
          <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 bg-cream-100 rounded-sm overflow-hidden shadow-2xl relative">
            {/* Image area */}
            <div className="md:col-span-8 flex justify-center items-center bg-charcoal-900 relative p-4 min-h-[300px] md:min-h-[500px]">
              <img
                id="lightbox-img"
                src={currentItem.src}
                alt={currentItem.title}
                className="max-h-[60vh] md:max-h-[600px] w-auto object-contain"
              />
              
              {/* Navigation Buttons inside modal */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                id="lightbox-prev"
                className="absolute left-4 text-white/70 hover:text-white bg-charcoal-950/30 hover:bg-charcoal-950/50 p-3 rounded-full transition-all focus:outline-none"
                aria-label="Previous image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                id="lightbox-next"
                className="absolute right-4 text-white/70 hover:text-white bg-charcoal-950/30 hover:bg-charcoal-950/50 p-3 rounded-full transition-all focus:outline-none"
                aria-label="Next image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
            
            {/* Details area */}
            <div className="md:col-span-4 p-8 md:p-12 flex flex-col justify-between text-left space-y-6">
              <div>
                <span id="lightbox-category" className="text-[10px] tracking-widest uppercase text-gold-600 font-semibold block mb-2">
                  {currentItem.subtitle}
                </span>
                <h3 id="lightbox-title" className="text-2xl font-light text-brown-950 font-serif mb-4">
                  {currentItem.title}
                </h3>
                <div className="w-10 h-[1px] bg-gold-400 mb-6"></div>
                <p id="lightbox-desc" className="text-brown-700 text-xs md:text-sm font-light leading-relaxed">
                  {currentItem.desc}
                </p>
              </div>
              
              <div>
                <button
                  onClick={() => handleCtaClick(currentItem.serviceValue)}
                  id="lightbox-cta"
                  className="w-full text-center px-6 py-3 bg-brown-950 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-semibold transition-colors duration-300 rounded-sm"
                >
                  สอบถามคิวงานสำหรับลุคนี้
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
