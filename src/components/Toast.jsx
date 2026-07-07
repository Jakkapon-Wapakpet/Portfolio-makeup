import React from 'react';

const Toast = ({ show }) => {
  return (
    <div
      id="toast"
      className={`fixed bottom-6 right-6 z-50 bg-brown-950 text-cream-100 border border-gold-400/50 p-5 shadow-2xl rounded-sm max-w-sm flex items-start space-x-4 transition-all duration-500 ${
        show
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <div className="p-1 bg-gold-500 rounded-full text-white mt-0.5 shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>
      <div className="text-left">
        <h6 className="text-xs uppercase tracking-widest font-semibold text-gold-400">ส่งข้อมูลเรียบร้อย</h6>
        <p className="text-[11px] text-cream-200/80 font-light mt-1 leading-relaxed">
          ขอบคุณค่ะ! Aurelia Beau ได้รับข้อมูลของคุณแล้ว เราจะติดต่อกลับเพื่อยืนยันคิวงานโดยเร็วที่สุด
        </p>
      </div>
    </div>
  );
};

export default Toast;
