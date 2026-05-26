'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from './RootLayoutClient';
import Magnetic from './Magnetic';

const WhatsAppLogo = () => (
  <svg width="28" height="28" viewBox="0 0 448 512" fill="currentColor">
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.3 2.5-2.6 5.6-6.5 8.3-9.7 2.8-3.3 3.7-5.7 5.5-9.4 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
  </svg>
);

const WhatsAppButton = () => {
  const settings = useSettings();
  const phoneNumber = settings?.phone || "905000000000"; // Fallback
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}`;

  return (
    <div className="fixed bottom-10 right-10 z-[100] pointer-events-none">
      <Magnetic strength={0.3}>
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 1.5 
          }}
          className="pointer-events-auto"
        >
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="none"
            className="group relative flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-500 hover:shadow-[0_25px_60px_rgba(0,0,0,0.25)] overflow-visible"
          >
            {/* Background Layer with Gradient */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Hover Content */}
            <div className="relative z-10 flex items-center justify-center text-[#25D366] group-hover:text-white transition-colors duration-500">
              <WhatsAppLogo />
            </div>

            {/* Premium Pulse Effect */}
            <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-[ping_3s_linear_infinite] opacity-30 pointer-events-none group-hover:opacity-0 transition-opacity" />
            
            {/* Label / Tooltip */}
            <div className="absolute right-[110%] top-1/2 -translate-y-1/2 flex items-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 pointer-events-none">
              <div className="bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] py-3 px-6 rounded-full whitespace-nowrap shadow-2xl">
                BİZE ULAŞIN
              </div>
              {/* Arrow for tooltip */}
              <div className="w-4 h-[1px] bg-black origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          </motion.a>
        </motion.div>
      </Magnetic>
    </div>
  );
};

export default WhatsAppButton;
