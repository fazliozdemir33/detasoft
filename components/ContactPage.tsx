'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Send, ArrowRight, Check, Sparkles, Globe, Cpu, Fingerprint, Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import Magnetic from './Magnetic';

const ServiceTag = ({ name, selected, onClick }: { name: string, selected: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    type="button"
    className={`px-6 py-3 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
      selected ? 'bg-accent border-accent text-white scale-105 shadow-[0_10px_30px_rgba(255,107,0,0.3)]' : 'bg-transparent border-black/10 text-black/40 hover:border-black/30 hover:text-black'
    }`}
  >
    {name}
  </button>
);

import { useSettings } from './RootLayoutClient';

const ContactPage = ({ initialServices = [] }: { initialServices?: any[] }) => {
  const settings = useSettings();
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 2]);

  const defaultServiceList = ['Özel Yazılım', 'Elit Markalama', 'Next.js Sistemleri', 'Dijital Strateji', 'UI/UX Tasarımı', 'Yapay Zeka Entegrasyonu'];
  const services = initialServices.length > 0 ? initialServices.map(s => s.title) : defaultServiceList;

  const toggleService = (s: string) => {
    setSelectedServices(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
      services: selectedServices
    };

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (res.ok) {
        setFormState('sent');
      } else {
        setFormState('idle');
        alert('Mesaj gönderilirken bir hata oluştu.');
      }
    } catch (error) {
      setFormState('idle');
      alert('Bir hata oluştu.');
    }
  };

  return (
    <div ref={containerRef} className="noise min-h-screen bg-[#fafafa] selection:bg-accent selection:text-white pt-32 md:pt-48 pb-20 overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-secondary/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="grid grid-cols-12 gap-12 mb-32 md:mb-48">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 md:col-span-8"
          >
            <span className="text-[10px] font-black tracking-[1em] text-accent uppercase mb-12 block">İLETİŞİM MERKEZİ</span>
            <h1 className="text-[14vw] md:text-[10vw] font-black uppercase tracking-tighter leading-[1.1] mb-12 py-2">
              BİRLİKTE <br /> <span className="text-accent italic font-serif">BAŞLAYALIM.</span>
            </h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="col-span-12 md:col-span-4 flex flex-col justify-end pb-8"
          >
            <p className="text-lg md:text-xl text-secondary font-medium leading-tight max-w-sm">
              Sadece web sitesi yapmıyoruz. Markanızı geleceğe taşıyacak dijital deneyimler tasarlıyoruz.
            </p>
          </motion.div>
        </div>

        {/* Interactive Form Section */}
        <div className="grid grid-cols-12 gap-12 md:gap-24 items-start">
          
          {/* Left: Project Briefing */}
          <div className="col-span-12 md:col-span-5 space-y-24 sticky top-48">
            <div className="space-y-8">
              <h3 className="text-[10px] font-black tracking-[0.4em] text-black/30 uppercase">01. Hizmet Seçimi</h3>
              <div className="flex flex-wrap gap-4">
                {services.map(s => (
                  <ServiceTag key={s} name={s} selected={selectedServices.includes(s)} onClick={() => toggleService(s)} />
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-[10px] font-black tracking-[0.4em] text-black/30 uppercase">02. Doğrudan Kanallar</h3>
              <div className="space-y-6">
                <Magnetic strength={0.05}>
                  <a href={`mailto:${settings?.email || 'hello@detasoft.com.tr'}`} className="group flex items-center gap-6 cursor-pointer">
                    <div className="w-16 h-16 rounded-full border border-black/5 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                      <Mail className="w-6 h-6 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <span className="text-[8px] font-black uppercase text-black/30 block tracking-widest">Genel Sorular</span>
                      <p className="text-xl font-medium">{settings?.email || 'hello@detasoft.com.tr'}</p>
                    </div>
                  </a>
                </Magnetic>

                <Magnetic strength={0.05}>
                  <div className="group flex items-center gap-6 cursor-pointer">
                    <div className="w-16 h-16 rounded-full border border-black/5 flex items-center justify-center group-hover:bg-black transition-all duration-500">
                      <Globe className="w-6 h-6 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <span className="text-[8px] font-black uppercase text-black/30 block tracking-widest">Genel Merkez</span>
                      <p className="text-xl font-medium">{settings?.address || 'Mersin, Türkiye'}</p>
                    </div>
                  </div>
                </Magnetic>

                {settings?.phone && (
                  <Magnetic strength={0.05}>
                    <a href={`tel:${settings.phone}`} className="group flex items-center gap-6 cursor-pointer">
                      <div className="w-16 h-16 rounded-full border border-black/5 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                        <Phone className="w-6 h-6 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <span className="text-[8px] font-black uppercase text-black/30 block tracking-widest">Hızlı Erişim</span>
                        <p className="text-xl font-medium">{settings.phone}</p>
                      </div>
                    </a>
                  </Magnetic>
                )}
              </div>
            </div>
          </div>

          {/* Right: Modern Form */}
          <motion.div 
            style={{ y, rotate }}
            className="col-span-12 md:col-span-7 bg-white p-12 md:p-20 rounded-[3rem] shadow-[0_60px_120px_-20px_rgba(0,0,0,0.06)] border border-black/[0.03] relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="space-y-16 relative z-10">
              <div className="space-y-4 group">
                <span className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Ortak / Müşteri</span>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="ADINIZ VEYA KURUM ADI" 
                  className="w-full bg-transparent border-b-2 border-black/5 py-6 text-3xl font-black tracking-tighter uppercase focus:outline-none focus:border-accent transition-all placeholder:text-black/[0.05]"
                />
              </div>

              <div className="space-y-4 group">
                <span className="text-[10px] font-black tracking-widest text-black/30 uppercase block">İletişim Kanalı</span>
                <input 
                  required
                  name="email"
                  type="email" 
                  placeholder="E-POSTA ADRESİ" 
                  className="w-full bg-transparent border-b-2 border-black/5 py-6 text-3xl font-black tracking-tighter uppercase focus:outline-none focus:border-accent transition-all placeholder:text-black/[0.05]"
                />
              </div>

              <div className="space-y-4 group">
                <span className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Telefon Numarası</span>
                <input 
                  name="phone"
                  type="tel" 
                  placeholder="TELEFON NUMARANIZ" 
                  className="w-full bg-transparent border-b-2 border-black/5 py-6 text-3xl font-black tracking-tighter uppercase focus:outline-none focus:border-accent transition-all placeholder:text-black/[0.05]"
                />
              </div>

              <div className="space-y-4 group">
                <span className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Proje Detayları</span>
                <textarea 
                  rows={4}
                  name="message"
                  placeholder="PROJENİZİ KISACA ÖZETLEYİN..." 
                  className="w-full bg-transparent border-b-2 border-black/5 py-6 text-3xl font-black tracking-tighter uppercase focus:outline-none focus:border-accent transition-all placeholder:text-black/[0.05] resize-none"
                />
              </div>

              <div className="pt-10">
                <Magnetic strength={0.1}>
                  <button 
                    type="submit"
                    disabled={formState !== 'idle'}
                    className="w-full h-32 rounded-[2rem] bg-black text-white flex items-center justify-center gap-8 overflow-hidden group relative"
                  >
                    <AnimatePresence mode="wait">
                      {formState === 'idle' && (
                        <motion.div 
                          key="idle" 
                          initial={{ y: 50, opacity: 0 }} 
                          animate={{ y: 0, opacity: 1 }} 
                          exit={{ y: -50, opacity: 0 }}
                          className="flex items-center gap-8"
                        >
                          <span className="text-2xl font-black uppercase tracking-[0.2em]">Projeyi Başlat</span>
                          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-accent transition-colors duration-500">
                             <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                          </div>
                        </motion.div>
                      )}
                      {formState === 'sending' && (
                        <motion.div 
                          key="sending" 
                          initial={{ scale: 0.8, opacity: 0 }} 
                          animate={{ scale: 1, opacity: 1 }} 
                          className="flex items-center gap-6"
                        >
                          <Cpu className="w-10 h-10 animate-spin" />
                          <span className="text-2xl font-black uppercase tracking-[0.2em]">İletiliyor...</span>
                        </motion.div>
                      )}
                      {formState === 'sent' && (
                        <motion.div 
                          key="sent" 
                          initial={{ y: 50, opacity: 0 }} 
                          animate={{ y: 0, opacity: 1 }} 
                          className="flex items-center gap-6"
                        >
                          <Check className="w-12 h-12 text-accent" />
                          <span className="text-2xl font-black uppercase tracking-[0.2em]">Süreç Başladı.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </Magnetic>
              </div>
            </form>

            {/* Form Background Pattern */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.03] pointer-events-none">
               <Fingerprint className="w-full h-full text-black" />
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default ContactPage;
