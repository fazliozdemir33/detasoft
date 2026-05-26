'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Magnetic from './Magnetic';
import { Menu, X } from 'lucide-react';

import { useSettings } from './RootLayoutClient';

const Header = () => {
  const settings = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  const isProjects = pathname === '/projects';
  const isProjectDetail = pathname.startsWith('/projects/');
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const menuLinks = [
    { label: 'ANA SAYFA', href: '/' },
    { label: 'HİZMETLER', href: '/#hizmetler' },
    { label: 'BLOG', href: '/blog' },
    { label: 'PROJELER', href: '/projects' },
    { label: 'İLETİŞİM', href: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled || (isProjects && !isProjectDetail) || mobileMenuOpen ? 'py-4 bg-white/95 backdrop-blur-xl border-b border-black/5 shadow-sm' : 'py-8 bg-transparent'}`}>
      <div className={`max-w-[1400px] mx-auto px-6 flex justify-between items-center transition-colors duration-500 ${!scrolled && isProjectDetail && !mobileMenuOpen ? 'text-white' : 'text-black'}`}>
        <Link href="/" className="cursor-pointer flex items-center gap-2 group z-[101]" onClick={closeMenu} title="Ana Sayfa">
          <Image 
            src="/nobgblack.png" 
            alt={settings?.siteTitle || "DetaSoft Logo"} 
            width={180} 
            height={45} 
            priority
            className={`h-8 md:h-10 w-auto object-contain transition-transform group-hover:scale-105 ${!scrolled && isProjectDetail && !mobileMenuOpen ? 'invert brightness-0' : ''}`}
          />
          <div className="w-px h-8 bg-black/10 hidden md:block" />
          <span className="text-[8px] md:text-[10px] text-secondary tracking-[0.5em] font-black uppercase hidden md:block opacity-40" title="Geleceği Kodluyoruz">
            GELECEĞİ KODLUYORUZ
          </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          {menuLinks.slice(0, 4).map((item, idx) => (
            <Link 
              key={idx}
              href={item.href} 
              title={item.label}
              className={`text-[10px] font-black tracking-widest transition-colors underline-offset-4 hover:underline ${pathname === item.href ? 'text-accent underline' : 'hover:text-accent'}`}
            >
              {item.label}
            </Link>
          ))}
          
          <Magnetic strength={0.1}>
            <Link href="/contact" title="İletişim">
              <button className="bg-primary text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest interactive hover:bg-accent transition-colors">
                İletişim
              </button>
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          className="md:hidden z-[101] p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menüyü Aç/Kapat"
          title="Menü"
        >
          {mobileMenuOpen ? (
            <X className={`w-8 h-8 ${!scrolled && isProjectDetail && !mobileMenuOpen ? 'text-white' : 'text-black'}`} />
          ) : (
            <Menu className={`w-8 h-8 ${!scrolled && isProjectDetail && !mobileMenuOpen ? 'text-white' : 'text-black'}`} />
          )}
        </button>
      </div>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed top-0 left-0 w-screen h-[100dvh] bg-white z-[90] flex flex-col pt-28 px-8 pb-12 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 flex-grow">
              {menuLinks.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (idx * 0.1), duration: 0.5 }}
                  className="border-b border-black/5 pb-4"
                >
                  <Link 
                    href={item.href} 
                    title={item.label}
                    className={`text-3xl font-black uppercase tracking-tighter ${pathname === item.href ? 'text-accent' : 'text-black hover:text-accent'} transition-colors block`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 pt-6 border-t border-black/10 flex flex-col gap-2"
            >
              <div className="text-[10px] font-black tracking-widest uppercase text-black/40 mb-2">BİZE ULAŞIN</div>
              <a href={`mailto:${settings?.email || "info@detasoft.com.tr"}`} className="text-lg font-bold">{settings?.email || "info@detasoft.com.tr"}</a>
              <a href={`tel:${settings?.phone || "+90 555 555 55 55"}`} className="text-lg font-bold">{settings?.phone || "+90 555 555 55 55"}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;

