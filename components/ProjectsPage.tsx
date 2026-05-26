'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue, useInView } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const ProjectItem = ({ client, index, onHover }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <Link href={`/projects/${client.slug || client.id}`} className="block">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => onHover(client.image)}
        onMouseLeave={() => onHover(null)}
        className="group relative w-full border-b border-black/10 py-12 md:py-24 cursor-pointer"
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-12">
          <div className="flex items-center gap-4 md:gap-12">
            <span className="text-[10px] md:text-xs font-black text-accent">0{index + 1}</span>
            <h2 className="text-4xl md:text-[8vw] font-black uppercase tracking-tighter leading-none transition-all group-hover:pl-4 md:group-hover:pl-8">
              {client.name}
            </h2>
          </div>
          
          {/* Mobile View Image (Only visible on mobile) */}
          <div className="md:hidden w-full h-48 mt-6 overflow-hidden rounded-xl relative">
             <Image 
               src={`${client.image}?auto=format&fit=crop&q=60&w=600`} 
               alt={client.name}
               fill
               className="object-cover"
             />
          </div>

          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">{client.type}</span>
            <div className="w-10 h-10 md:w-16 md:h-16 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all transform group-hover:rotate-45">
              <ArrowUpRight className="w-5 h-5 md:w-8 md:h-8" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default function ProjectsPage({ initialProjects }: { initialProjects: any[] }) {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 120, damping: 20, mass: 0.1 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile) {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile, mouseX, mouseY]);

  return (
    <div className="noise min-h-screen bg-[#fafafa] selection:bg-accent selection:text-white pb-40 overflow-x-hidden">
      {/* Desktop Floating Image (Disabled on Mobile) */}
      {!isMobile && (
        <AnimatePresence>
          {hoveredImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
              style={{ 
                x: springX, 
                y: springY, 
                left: 0, 
                top: 0,
                translateX: '-50%',
                translateY: '-50%'
              }}
              className="fixed z-50 w-[450px] h-[300px] pointer-events-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image 
                src={`${hoveredImage}?auto=format&fit=crop&q=80&w=1000`} 
                alt="Proje Önizleme"
                fill
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Header Section */}
      <section className="pt-32 md:pt-48 pb-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="max-w-[800px]">
               <h1 className="text-6xl md:text-[10vw] font-black uppercase tracking-tighter leading-[1.1] mb-12 py-2">
                 PROJE <br /> <span className="text-accent">GALERİSİ</span>
               </h1>
               <p className="text-xl md:text-3xl text-secondary font-medium max-w-[600px] leading-tight">
                 Yüksek performanslı web yazılım, profesyonel mobil uygulama ve kurumsal dijital çözümlerle hayata geçirdiğimiz başarı hikayelerimizi keşfedin.
               </p>
            </div>
            <div className="hidden md:block pb-4">
              <div className="flex flex-col items-end gap-3">
                <span className="text-[10px] font-black tracking-[0.5em] text-accent uppercase">KEŞFEDİN</span>
                <motion.div
                  animate={{ height: [40, 80, 40] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-[2px] bg-accent origin-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="mt-20">
        {initialProjects.map((client, index) => (
          <ProjectItem 
            key={client.name} 
            client={client} 
            index={index} 
            onHover={setHoveredImage}
          />
        ))}
      </section>

      {/* CTA Section */}
      <section className="mt-40 px-6 md:px-12">
        <div className="bg-black text-white rounded-[3rem] p-12 md:p-32 relative overflow-hidden group">
           <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
              <h2 className="text-4xl md:text-[6vw] font-black uppercase tracking-tighter leading-none text-center md:text-left">
                Kendi geleceğinizi <br /> inşa edin.
              </h2>
              <Link href="/contact">
                <button className="px-12 py-6 bg-accent text-white rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-accent transition-all transform hover:scale-110 active:scale-95">
                  İletişimi Başlat
                </button>
              </Link>
           </div>
           
           {/* Decorative Elements */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 blur-[120px] rounded-full group-hover:scale-150 transition-transform duration-700" />
           <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/10 blur-[120px] rounded-full group-hover:scale-150 transition-transform duration-700 delay-100" />
        </div>
      </section>
    </div>
  );
}
