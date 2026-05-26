'use client';

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [mounted, setMounted] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  
  const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      if (isTouch) {
        cursorX.set(-100);
        cursorY.set(-100);
      }
    };
    checkMobile();

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    const handleHover = (e: any) => {
      const target = e.target.closest('a, button, .interactive, input, textarea');
      if (target) {
        if (target.getAttribute('data-cursor') === 'none') {
          setIsHovering(false);
          setCursorLabel('');
          return;
        }

        setIsHovering(true);
        if (target.getAttribute('data-cursor-label') === 'none') {
          setCursorLabel('');
        } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
          setCursorLabel('TYPE');
        } else {
          setCursorLabel('VIEW');
        }
      } else {
        setIsHovering(false);
        setCursorLabel('');
      }
    };
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [cursorX, cursorY]);

  if (!mounted) return null;

  return (
    <motion.div 
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
    >
      <motion.div 
        animate={{ 
          width: isHovering ? 80 : 12,
          height: isHovering ? 80 : 12,
          backgroundColor: isHovering ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.8)',
          border: isHovering ? '1px solid rgba(0,0,0,0.1)' : 'none'
        }}
        className="rounded-full flex items-center justify-center backdrop-blur-[4px] transition-colors duration-300"
      >
        <AnimatePresence>
          {isHovering && cursorLabel && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="text-[10px] font-black uppercase text-black tracking-tighter"
              >
                {cursorLabel}
              </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-accent rounded-full transition-opacity duration-300 ${isHovering ? 'opacity-0' : 'opacity-100'}`} />
    </motion.div>
  );
};

export default CustomCursor;
