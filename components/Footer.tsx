'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Globe, Mail, MapPin } from 'lucide-react';
import Magnetic from './Magnetic';

// Custom Brand SVGs for Elite Aesthetic
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

import { useSettings } from './RootLayoutClient';

const Footer = () => {
  const settings = useSettings();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <footer ref={containerRef} className="relative w-full bg-white overflow-hidden pt-20">
      
      {/* Premium CTA Reveal Section */}
      <div className="relative h-[80vh] w-full bg-accent flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale, rotate, opacity }}
          className="text-center text-white px-6 relative z-10"
        >
          <div className="flex justify-center mb-12">
            <Image 
              src="/nobgwhite.png" 
              alt="DetaSoft Logo" 
              width={240} 
              height={60} 
              className="h-16 w-auto object-contain"
            />
          </div>
          <span className="text-xs font-black tracking-[0.5em] uppercase mb-8 block opacity-80">Değişime hazır mısınız?</span>
          <h2 className="text-[12vw] font-black uppercase leading-[0.8] tracking-tighter mb-12">
            Geleceğinizi <br /> İnşa Edin.
          </h2>
          <Magnetic strength={0.2}>
            <Link href="/contact" title="Projeyi Başlat">
              <button className="px-12 py-5 bg-white text-accent rounded-full text-sm font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all transform hover:scale-105">
                Projeyi Başlat
              </button>
            </Link>
          </Magnetic>
        </motion.div>

        {/* Ambient background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-b from-transparent via-black/10 to-transparent rotate-12 pointer-events-none" />
      </div>

      {/* Info Section */}
      <div className="relative bg-white py-32 px-6 z-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-12 pb-24 border-t border-black/10 pt-24">
            <div className="col-span-12 md:col-span-6">
              <Image 
                src="/nobgblack.png" 
                alt="DetaSoft Logo" 
                width={180} 
                height={45} 
                className="h-10 w-auto object-contain mb-8"
              />
              <p className="text-2xl font-medium text-secondary max-w-sm leading-tight">
                {settings?.address || "Mersin, Türkiye'de hassasiyetle işlenen dijital evrim."}
              </p>
            </div>
            
            <div className="col-span-12 md:col-span-6 grid grid-cols-2 gap-8">
              <div className="space-y-16">
                <span className="text-[10px] font-black tracking-[0.3em] text-black/30 uppercase">Site Haritası</span>
                <nav className="flex flex-col gap-4">
                  {[
                    { label: 'HİZMETLER', id: 'hizmetler' },
                    { label: 'STÜDYO', id: 'studyo' },
                    { label: 'BLOG', id: 'blog' },
                    { label: 'PROJELER', id: 'projects' },
                    { label: 'İLETİŞİM', id: 'contact' },
                    { label: 'HİZMET İLLERİMİZ', id: 'hizmet-illerimiz' }
                  ].map((item) => (
                    <Link 
                      key={item.id} 
                      href={['contact', 'projects', 'blog', 'hizmet-illerimiz'].includes(item.id) ? `/${item.id}` : `/#${item.id}`} 
                      title={item.label}
                      className="text-sm font-bold hover:text-accent transition-colors w-fit"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
              <div className="space-y-16">
                <span className="text-[10px] font-black tracking-[0.3em] text-black/30 uppercase">Sosyal</span>
                <nav className="flex flex-col gap-6">
                  {settings?.instagram && (
                    <a href={settings.instagram} target="_blank" className="flex items-center gap-3 group text-sm font-bold hover:text-accent transition-colors">
                      <InstagramIcon /> INSTAGRAM <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  )}
                  {settings?.linkedin && (
                    <a href={settings.linkedin} target="_blank" className="flex items-center gap-3 group text-sm font-bold hover:text-accent transition-colors">
                      <LinkedinIcon /> LINKEDIN <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  )}
                  {settings?.twitter && (
                    <a href={settings.twitter} target="_blank" className="flex items-center gap-3 group text-sm font-bold hover:text-accent transition-colors">
                      <TwitterIcon /> TWITTER <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  )}
                  {settings?.github && (
                    <a href={settings.github} target="_blank" className="flex items-center gap-3 group text-sm font-bold hover:text-accent transition-colors">
                      <GithubIcon /> GITHUB <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  )}
                </nav>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-black/5 text-[10px] font-black tracking-widest text-black/20 uppercase">
            <span>© 2026 {settings?.siteTitle || "DetaSoft"} Yazılım</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-black transition-colors">Gizlilik Politikası</a>
              <a href="#" className="hover:text-black transition-colors">Kullanım Koşulları</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
