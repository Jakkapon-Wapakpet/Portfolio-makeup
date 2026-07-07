import React, { useState } from 'react';

const Contact = ({ selectedService, setSelectedService, triggerToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      // Reset form states
      setName('');
      setEmail('');
      setDate('');
      setMessage('');
      setSelectedService('');
      
      // Trigger success Toast
      if (triggerToast) {
        triggerToast();
      }
    }, 1200);
  };

  return (
    <section id="contact" className="py-28 md:py-36 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Side: Policies & Info */}
          <div className="lg:col-span-5 space-y-8 text-left reveal">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-600">Get In Touch</p>
              <h2 className="text-3xl md:text-4xl font-light text-brown-950 tracking-wide font-serif">จองคิวงานแต่งหน้า</h2>
              <div className="w-12 h-[1px] bg-gold-500 mt-2"></div>
            </div>
            
            <p className="text-brown-850 text-sm font-light leading-relaxed">
              พร้อมจองวันและพูดคุยรายละเอียดงานเมคอัพของคุณหรือยังคะ? สามารถกรอกแบบฟอร์มเพื่อส่งรายละเอียดงานของคุณ แล้วฉันจะติดต่อกลับภายใน 24-48 ชั่วโมงเพื่อยืนยันคิวงานค่ะ
            </p>

            <div className="space-y-6 pt-4 border-t border-brown-200">
              {/* Studio Location */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-cream-200 border border-gold-200/50 rounded-sm text-gold-600 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h5 className="text-xs uppercase tracking-widest text-brown-900 font-semibold">ที่ตั้งสตูดิโอ</h5>
                  <p className="text-xs text-brown-800 font-light mt-1">ซอยร่วมฤดี ถนนวิทยุ ปทุมวัน กรุงเทพมหานคร</p>
                </div>
              </div>

              {/* Email & Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-cream-200 border border-gold-200/50 rounded-sm text-gold-600 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <h5 className="text-xs uppercase tracking-widest text-brown-900 font-semibold">อีเมล & เบอร์โทร</h5>
                  <p className="text-xs text-brown-800 font-light mt-1">hello@aureliabeau.com</p>
                  <p className="text-xs text-brown-800 font-light">+66 (0) 89 123 4567</p>
                </div>
              </div>

              {/* Booking Policies */}
              <div className="p-5 bg-brown-50 border border-brown-200 rounded-sm space-y-2">
                <h5 className="text-xs uppercase tracking-widest text-brown-900 font-semibold">ข้อตกลงการจองคิว</h5>
                <ul className="space-y-1.5 text-xs text-brown-800 font-light list-disc pl-4">
                  <li>บริการแต่งหน้าเจ้าสาวต้องวางเงินมัดจำล่วงหน้า 30% เพื่อจองคิว</li>
                  <li>การจองคิวทดลองแต่งหน้า สามารถนัดหมายทำนัดล่วงหน้าที่สตูดิโอ</li>
                  <li>ยินดีให้บริการต่างจังหวัดและต่างประเทศ กรุณาสอบถามแพ็คเกจเดินทางเพิ่มเติม</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 bg-cream-50 border border-brown-200/40 p-8 md:p-12 shadow-lg rounded-sm reveal">
            <form id="booking-form" onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-brown-900 font-semibold">ชื่อ-นามสกุล *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-100 border border-brown-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-400 focus:outline-none text-xs text-brown-950 transition-colors rounded-sm"
                    placeholder="เช่น คุณเมธาวี สันติประเสริฐ"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-brown-900 font-semibold">ที่อยู่อีเมล *</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-100 border border-brown-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-400 focus:outline-none text-xs text-brown-950 transition-colors rounded-sm"
                    placeholder="เช่น maythavee@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Event Date */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="date" className="text-[10px] uppercase tracking-widest text-brown-900 font-semibold">วันที่รับบริการ</label>
                  <input
                    type="date"
                    id="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-100 border border-brown-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-400 focus:outline-none text-xs text-brown-950 transition-colors rounded-sm"
                  />
                </div>

                {/* Service Dropdown */}
                <div className="flex flex-col space-y-1.5 text-left">
                  <label htmlFor="service" className="text-[10px] uppercase tracking-widest text-brown-900 font-semibold">บริการที่ต้องการจอง *</label>
                  <select
                    id="service"
                    required
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-100 border border-brown-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-400 focus:outline-none text-xs text-brown-950 transition-colors rounded-sm"
                  >
                    <option value="" disabled>เลือกบริการ...</option>
                    <option value="bridal">แต่งหน้า & ทำผมเจ้าสาว</option>
                    <option value="event">แต่งหน้าออกงานทั่วไป / Glam</option>
                    <option value="editorial">ถ่ายแบบ / แฟชั่น / โฆษณา</option>
                    <option value="workshop">เวิร์กช็อปสอนแต่งหน้า</option>
                    <option value="other">อื่น ๆ สอบถามข้อมูลเพิ่มเติม</option>
                  </select>
                </div>
              </div>

              {/* Message Details */}
              <div className="flex flex-col space-y-1.5 text-left">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-brown-900 font-semibold">รายละเอียดงาน & สไตล์แต่งหน้าที่ต้องการ *</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-cream-100 border border-brown-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-400 focus:outline-none text-xs text-brown-950 transition-colors rounded-sm resize-none"
                  placeholder="โปรดระบุรายละเอียด เช่น สถานที่จัดงาน เวลาที่ต้องการให้แต่งหน้าเสร็จ จำนวนผู้รับบริการ หรือข้อกำหนดอื่นๆ ของคุณ..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="hover-link w-full py-4 bg-brown-950 hover:bg-gold-500 text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md shadow-brown-950/10 hover:shadow-gold-500/10 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'กำลังส่งข้อมูล...' : 'ส่งแบบฟอร์มจองคิวงาน'}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
