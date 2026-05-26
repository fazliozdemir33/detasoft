'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Magnetic from './Magnetic';
import {
  ArrowUpRight,
  Plus,
  ArrowRight,
  Send,
  Monitor,
  Cpu,
  Fingerprint,
  Globe
} from 'lucide-react';


import { useSettings } from './RootLayoutClient';


const Hero = () => {
  const settings = useSettings();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -120]);
  const y2 = useTransform(scrollY, [0, 500], [0, -40]);
  const y3 = useTransform(scrollY, [0, 500], [0, -200]);

  return (
    <section className="h-screen flex flex-col justify-center px-6 pt-20 pb-10 relative overflow-hidden bg-white">
      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col h-full justify-between py-20">
        <h1 className="flex flex-col m-0 p-0 font-normal">
          <div className="reveal-text-container">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y1 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className="block text-[11vw] md:text-[8.5vw] leading-[1] font-black uppercase tracking-tighter py-2"
            >
              Dijitalde
            </motion.span>
          </div>
          <div className="reveal-text-container flex justify-end">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y2 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
              className="block text-[10vw] md:text-[8.5vw] leading-[1] font-black uppercase tracking-tighter text-accent italic py-2 pr-4 md:pr-12"
            >
              Mükemmelliği
            </motion.span>
          </div>
          <div className="reveal-text-container">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y3 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
              className="block text-[11vw] md:text-[8.5vw] leading-[1] font-black uppercase tracking-tighter py-2"
            >
              Tasarlıyoruz.
            </motion.span>
          </div>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-12 gap-8 items-end"
        >
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <p className="text-lg md:text-xl text-secondary font-medium leading-tight">
              {settings?.siteTitle || "DetaSoft"}, yüksek performanslı bir yazılım stüdyosudur. Hassasiyet ve insan odaklı tasarımla karmaşık dijital ürünler inşa ediyoruz.
            </p>
          </div>
          <div className="col-span-12 md:col-span-7 flex justify-end pb-4">
            <div className="flex flex-col items-end gap-3">
              <span className="text-[10px] font-black tracking-[0.5em] text-accent uppercase">KEŞFEDİN</span>
              <motion.div
                animate={{ height: [40, 80, 40] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-[2px] bg-accent origin-top"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {mounted && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.015] select-none pointer-events-none whitespace-nowrap">
          <motion.span
            style={{ y: y2 }}
            className="text-[35vw] font-black leading-none tracking-tighter block"
          >
            {(settings?.siteTitle || "DETASOFT").toUpperCase()}
          </motion.span>
        </div>
      )}
    </section>
  );
};

const InfiniteMarquee = () => {
  const settings = useSettings();
  let items = ['Modern Mühendislik', 'Mükemmel Hassasiyet'];
  
  if (settings?.marqueeText) {
    try {
      const parsed = JSON.parse(settings.marqueeText);
      if (Array.isArray(parsed) && parsed.length > 0) {
        items = parsed;
      }
    } catch (e) {
      console.error("Marquee parse error", e);
    }
  }

  const duration = Math.max(30, items.length * 15);

  return (
    <div id="studyo" className="py-16 bg-white text-black overflow-hidden whitespace-nowrap border-y border-black/5">
      <div 
        className="animate-marquee flex gap-24 items-center"
        style={{ animationDuration: `${duration}s` }}
      >
        {[...Array(8)].map((_, i) => (
          <React.Fragment key={i}>
            {items.map((text, idx) => (
              <React.Fragment key={idx}>
                <span className={`text-4xl md:text-5xl font-black uppercase tracking-tighter ${idx % 2 === 1 ? 'opacity-30 italic' : ''}`}>
                  {text}
                </span>
                <div className="w-3 h-3 bg-accent rounded-full" />
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const CapabilitiesSection = ({ initialServices }: { initialServices: any[] }) => {
  const [activeTab, setActiveTab] = useState(0);

  const defaultServices = [
    {
      title: "UI/UX Mimarisi",
      description: "İnsan sezgisi ile dijital karmaşıklık arasındaki boşluğu kapatan yaşayan tasarım sistemleri oluşturuyoruz.",
      icon: "Monitor",
    },
    {
      title: "Çekirdek Mühendislik",
      description: "Kararlılıktan ödün vermeden küresel ölçekte büyüyen yüksek performanslı arka uç altyapıları oluşturuyoruz.",
      icon: "Cpu",
    },
    {
      title: "Kurumsal Kimlik",
      description: "Markanızın benzersiz DNA'sını son teknoloji hareket, renk ve etkileşim modelleriyle tanımlıyoruz.",
      icon: "Fingerprint",
    }
  ];

  const services = initialServices && initialServices.length > 0 ? initialServices : defaultServices;

  const IconMap: any = {
    Monitor: Monitor,
    Cpu: Cpu,
    Fingerprint: Fingerprint,
    Globe: Globe
  };

  return (
    <section id="hizmetler" className="py-40 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-12 gap-12 items-start">
          <div className="col-span-12 md:col-span-6 md:sticky md:top-40 z-10">
            <h2 className="text-4xl md:text-[6vw] font-black uppercase tracking-tighter leading-none mb-12">HİZMETLERİMİZ</h2>
            <div className="space-y-4">
              {services.map((item, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setActiveTab(i)}
                  onClick={() => setActiveTab(i)}
                  className={`cursor-pointer group relative py-6 md:py-8 border-t border-black/5 last:border-b transition-all duration-500 ${activeTab === i ? 'pl-4 md:pl-8' : 'pl-0 opacity-40'}`}
                >
                  {activeTab === i && (
                    <motion.div
                      layoutId="cap-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-accent"
                    />
                  )}
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 group-hover:text-accent transition-colors break-words">
                    {item.title}
                  </h3>
                  <AnimatePresence mode="wait">
                    {activeTab === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className="text-base md:text-lg text-secondary font-medium max-w-md leading-relaxed overflow-hidden"
                      >
                        {item.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 h-[300px] md:h-[600px] relative rounded-3xl overflow-hidden bg-black flex items-center justify-center group/visual mt-4 md:mt-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ scale: 0.8, opacity: 0, rotate: 10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.2, opacity: 0, rotate: -10 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-white flex flex-col items-center gap-6"
              >
                <div className={`p-8 md:p-12 rounded-full border border-white/20 relative`}>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-t-2 border-accent rounded-full"
                  />
                  {(() => {
                    const Icon = IconMap[services[activeTab].icon] || Monitor;
                    return <Icon className="w-12 h-12" />;
                  })()}
                </div>
                <div className="text-center">
                  <span className="text-[10px] font-black tracking-[0.5em] uppercase text-white/40">YETENEK 0{activeTab + 1}</span>
                  <p className="text-2xl font-black uppercase mt-2 tracking-tighter">{services[activeTab].title}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className={`absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent blur-3xl pointer-events-none`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const WorkSection = ({ initialProjects }: { initialProjects: any[] }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  const defaultProjects = [
    { name: "NEBULA DASHBOARD", type: "Fintech", year: "24", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe" },
    { name: "LUMINA MOBILE", type: "E-Health", year: "23", image: "https://images.unsplash.com/photo-1551288049-bbda38a5f9a2" },
    { name: "ZENITH PLATFORM", type: "E-Commerce", year: "24", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f" },
    { name: "AURA DESIGN", type: "Branding", year: "24", image: "https://images.unsplash.com/photo-1558655146-d09347e92766" }
  ];

  const projects = initialProjects && initialProjects.length > 0 ? initialProjects : defaultProjects;

  return (
    <section ref={sectionRef} className="relative h-[400vh] bg-black text-white z-10">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <motion.div style={{ x }} className="flex gap-8 md:gap-20 px-6 md:px-24">
          <div className="flex flex-col justify-center min-w-[90vw] md:min-w-[40vw]">
            <h2 className="text-5xl md:text-[7vw] font-black uppercase leading-none tracking-tighter">Geleceği Şekillendiren <br/> Dijital Deneyimler</h2>
            <p className="text-lg md:text-xl text-white/90 max-w-sm mt-8">Yüksek performanslı web yazılım, mobil uygulama ve kurumsal çözümlerle hayata geçirdiğimiz projelerimizi keşfedin.</p>
          </div>
          {projects.map((project, i) => (
            <Link key={i} href={`/projects/${project.slug || project.id}`} className="block">
              <motion.div
                className="min-w-[90vw] md:min-w-[45vw] group cursor-pointer interactive"
              >
                <div className="aspect-[16/10] relative overflow-hidden rounded-lg bg-white/5">
                  <Image
                    src={`${project.image}?auto=format&fit=crop&q=80&w=1200`}
                    alt={`${project.name} - ${project.type} Projesi`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale md:group-hover:grayscale-0 transition-all duration-700 opacity-90 md:opacity-60 md:group-hover:opacity-100 group-hover:scale-105"
                  />
                  <div className="absolute bottom-8 left-8">
                    <span className="text-[10px] font-black tracking-widest uppercase text-accent mb-2 block">{project.type}</span>
                    <h3 className="text-4xl font-black uppercase tracking-tighter">{project.name}</h3>
                  </div>
                  <div className="absolute top-8 right-8 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all transform group-hover:rotate-45">
                    <ArrowUpRight className="w-8 h-8" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
          <div className="min-w-[85vw] md:min-w-[40vw] flex flex-col justify-center items-start">
            <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">SIRADAKİ SİZİN <br /> <span className="text-accent italic">PROJENİZ Mİ?</span></h3>
            <button className="mt-12 flex items-center gap-4 text-lg md:text-xl font-bold group interactive">
              Konuşalım <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all"><ArrowRight /></div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


const LandingPage = ({ 
  initialProjects = [], 
  initialServices = [],
  settings = null
}: { 
  initialProjects?: any[], 
  initialServices?: any[],
  settings?: any
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="noise bg-white selection:bg-accent selection:text-white">
      <main>
        <Hero />
        <InfiniteMarquee />
        <CapabilitiesSection initialServices={initialServices} />
        <WorkSection initialProjects={initialProjects} />
      </main>
    </div>
  );
};

export default LandingPage;
