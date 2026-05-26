'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useSettings } from './RootLayoutClient';

const Hero = () => {
  const settings = useSettings();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -120]);
  const y2 = useTransform(scrollY, [0, 500], [0, -40]);

  return (
    <section className="min-h-[70vh] flex flex-col justify-center px-6 pt-32 pb-20 relative overflow-hidden bg-white border-b border-black/5">
      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col justify-center h-full">
        <h1 className="flex flex-col m-0 p-0 font-normal">
          <div className="reveal-text-container">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y1 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className="block text-[10vw] md:text-[7vw] leading-[1] font-black uppercase tracking-tighter py-2"
            >
              HİZMET
            </motion.span>
          </div>
          <div className="reveal-text-container flex items-center gap-8">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y2 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
              className="block text-[10vw] md:text-[7vw] leading-[1] font-black uppercase tracking-tighter text-accent italic py-2"
            >
              BÖLGELERİMİZ
            </motion.span>
          </div>
        </h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl text-secondary font-medium max-w-2xl mt-8"
        >
          Türkiye'nin dört bir yanındaki işletmeler için yerele özel stratejiler, %100 SEO uyumlu kurumsal web siteleri ve dijital dönüşüm çözümleri üretiyoruz.
        </motion.p>
      </div>

      {mounted && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.015] select-none pointer-events-none whitespace-nowrap">
          <motion.span
            style={{ y: y2 }}
            className="text-[25vw] font-black leading-none tracking-tighter block"
          >
            LOKASYON
          </motion.span>
        </div>
      )}
    </section>
  );
};

const CitiesList = () => {
  const cities = [
    { name: 'Adana', slug: 'adana-web-tasarim', desc: 'Adana Web Tasarım & Mobil Uygulama' },
    { name: 'Adıyaman', slug: 'adiyaman-web-tasarim', desc: 'Adıyaman Web Tasarım & Mobil Uygulama' },
    { name: 'Afyonkarahisar', slug: 'afyonkarahisar-web-tasarim', desc: 'Afyonkarahisar Web Tasarım & Mobil Uygulama' },
    { name: 'Ağrı', slug: 'agri-web-tasarim', desc: 'Ağrı Web Tasarım & Mobil Uygulama' },
    { name: 'Aksaray', slug: 'aksaray-web-tasarim', desc: 'Aksaray Web Tasarım & Mobil Uygulama' },
    { name: 'Amasya', slug: 'amasya-web-tasarim', desc: 'Amasya Web Tasarım & Mobil Uygulama' },
    { name: 'Ankara', slug: 'ankara-web-tasarim', desc: 'Ankara Web Tasarım & Mobil Uygulama' },
    { name: 'Antalya', slug: 'antalya-web-tasarim', desc: 'Antalya Web Tasarım & Mobil Uygulama' },
    { name: 'Ardahan', slug: 'ardahan-web-tasarim', desc: 'Ardahan Web Tasarım & Mobil Uygulama' },
    { name: 'Artvin', slug: 'artvin-web-tasarim', desc: 'Artvin Web Tasarım & Mobil Uygulama' },
    { name: 'Aydın', slug: 'aydin-web-tasarim', desc: 'Aydın Web Tasarım & Mobil Uygulama' },
    { name: 'Balıkesir', slug: 'balikesir-web-tasarim', desc: 'Balıkesir Web Tasarım & Mobil Uygulama' },
    { name: 'Bartın', slug: 'bartin-web-tasarim', desc: 'Bartın Web Tasarım & Mobil Uygulama' },
    { name: 'Batman', slug: 'batman-web-tasarim', desc: 'Batman Web Tasarım & Mobil Uygulama' },
    { name: 'Bayburt', slug: 'bayburt-web-tasarim', desc: 'Bayburt Web Tasarım & Mobil Uygulama' },
    { name: 'Bilecik', slug: 'bilecik-web-tasarim', desc: 'Bilecik Web Tasarım & Mobil Uygulama' },
    { name: 'Bingöl', slug: 'bingol-web-tasarim', desc: 'Bingöl Web Tasarım & Mobil Uygulama' },
    { name: 'Bitlis', slug: 'bitlis-web-tasarim', desc: 'Bitlis Web Tasarım & Mobil Uygulama' },
    { name: 'Bolu', slug: 'bolu-web-tasarim', desc: 'Bolu Web Tasarım & Mobil Uygulama' },
    { name: 'Burdur', slug: 'burdur-web-tasarim', desc: 'Burdur Web Tasarım & Mobil Uygulama' },
    { name: 'Bursa', slug: 'bursa-web-tasarim', desc: 'Bursa Web Tasarım & Mobil Uygulama' },
    { name: 'Çanakkale', slug: 'canakkale-web-tasarim', desc: 'Çanakkale Web Tasarım & Mobil Uygulama' },
    { name: 'Çankırı', slug: 'cankiri-web-tasarim', desc: 'Çankırı Web Tasarım & Mobil Uygulama' },
    { name: 'Çorum', slug: 'corum-web-tasarim', desc: 'Çorum Web Tasarım & Mobil Uygulama' },
    { name: 'Denizli', slug: 'denizli-web-tasarim', desc: 'Denizli Web Tasarım & Mobil Uygulama' },
    { name: 'Diyarbakır', slug: 'diyarbakir-web-tasarim', desc: 'Diyarbakır Web Tasarım & Mobil Uygulama' },
    { name: 'Düzce', slug: 'duzce-web-tasarim', desc: 'Düzce Web Tasarım & Mobil Uygulama' },
    { name: 'Edirne', slug: 'edirne-web-tasarim', desc: 'Edirne Web Tasarım & Mobil Uygulama' },
    { name: 'Elazığ', slug: 'elazig-web-tasarim', desc: 'Elazığ Web Tasarım & Mobil Uygulama' },
    { name: 'Erzincan', slug: 'erzincan-web-tasarim', desc: 'Erzincan Web Tasarım & Mobil Uygulama' },
    { name: 'Erzurum', slug: 'erzurum-web-tasarim', desc: 'Erzurum Web Tasarım & Mobil Uygulama' },
    { name: 'Eskişehir', slug: 'eskisehir-web-tasarim', desc: 'Eskişehir Web Tasarım & Mobil Uygulama' },
    { name: 'Gaziantep', slug: 'gaziantep-web-tasarim', desc: 'Gaziantep Web Tasarım & Mobil Uygulama' },
    { name: 'Giresun', slug: 'giresun-web-tasarim', desc: 'Giresun Web Tasarım & Mobil Uygulama' },
    { name: 'Gümüşhane', slug: 'gumushane-web-tasarim', desc: 'Gümüşhane Web Tasarım & Mobil Uygulama' },
    { name: 'Hakkari', slug: 'hakkari-web-tasarim', desc: 'Hakkari Web Tasarım & Mobil Uygulama' },
    { name: 'Hatay', slug: 'hatay-web-tasarim', desc: 'Hatay Web Tasarım & Mobil Uygulama' },
    { name: 'Iğdır', slug: 'igdir-web-tasarim', desc: 'Iğdır Web Tasarım & Mobil Uygulama' },
    { name: 'Isparta', slug: 'isparta-web-tasarim', desc: 'Isparta Web Tasarım & Mobil Uygulama' },
    { name: 'İstanbul', slug: 'istanbul-web-tasarim', desc: 'İstanbul Web Tasarım & Mobil Uygulama' },
    { name: 'İzmir', slug: 'izmir-web-tasarim', desc: 'İzmir Web Tasarım & Mobil Uygulama' },
    { name: 'Kahramanmaraş', slug: 'kahramanmaras-web-tasarim', desc: 'Kahramanmaraş Web Tasarım & Mobil Uygulama' },
    { name: 'Karabük', slug: 'karabuk-web-tasarim', desc: 'Karabük Web Tasarım & Mobil Uygulama' },
    { name: 'Karaman', slug: 'karaman-web-tasarim', desc: 'Karaman Web Tasarım & Mobil Uygulama' },
    { name: 'Kars', slug: 'kars-web-tasarim', desc: 'Kars Web Tasarım & Mobil Uygulama' },
    { name: 'Kastamonu', slug: 'kastamonu-web-tasarim', desc: 'Kastamonu Web Tasarım & Mobil Uygulama' },
    { name: 'Kayseri', slug: 'kayseri-web-tasarim', desc: 'Kayseri Web Tasarım & Mobil Uygulama' },
    { name: 'Kırıkkale', slug: 'kirikkale-web-tasarim', desc: 'Kırıkkale Web Tasarım & Mobil Uygulama' },
    { name: 'Kırklareli', slug: 'kirklareli-web-tasarim', desc: 'Kırklareli Web Tasarım & Mobil Uygulama' },
    { name: 'Kırşehir', slug: 'kirsehir-web-tasarim', desc: 'Kırşehir Web Tasarım & Mobil Uygulama' },
    { name: 'Kilis', slug: 'kilis-web-tasarim', desc: 'Kilis Web Tasarım & Mobil Uygulama' },
    { name: 'Kocaeli', slug: 'kocaeli-web-tasarim', desc: 'Kocaeli Web Tasarım & Mobil Uygulama' },
    { name: 'Konya', slug: 'konya-web-tasarim', desc: 'Konya Web Tasarım & Mobil Uygulama' },
    { name: 'Kütahya', slug: 'kutahya-web-tasarim', desc: 'Kütahya Web Tasarım & Mobil Uygulama' },
    { name: 'Malatya', slug: 'malatya-web-tasarim', desc: 'Malatya Web Tasarım & Mobil Uygulama' },
    { name: 'Manisa', slug: 'manisa-web-tasarim', desc: 'Manisa Web Tasarım & Mobil Uygulama' },
    { name: 'Mardin', slug: 'mardin-web-tasarim', desc: 'Mardin Web Tasarım & Mobil Uygulama' },
    { name: 'Mersin', slug: 'mersin-web-tasarim', desc: 'Mersin Web Tasarım & Mobil Uygulama' },
    { name: 'Muğla', slug: 'mugla-web-tasarim', desc: 'Muğla Web Tasarım & Mobil Uygulama' },
    { name: 'Muş', slug: 'mus-web-tasarim', desc: 'Muş Web Tasarım & Mobil Uygulama' },
    { name: 'Nevşehir', slug: 'nevsehir-web-tasarim', desc: 'Nevşehir Web Tasarım & Mobil Uygulama' },
    { name: 'Niğde', slug: 'nigde-web-tasarim', desc: 'Niğde Web Tasarım & Mobil Uygulama' },
    { name: 'Ordu', slug: 'ordu-web-tasarim', desc: 'Ordu Web Tasarım & Mobil Uygulama' },
    { name: 'Osmaniye', slug: 'osmaniye-web-tasarim', desc: 'Osmaniye Web Tasarım & Mobil Uygulama' },
    { name: 'Rize', slug: 'rize-web-tasarim', desc: 'Rize Web Tasarım & Mobil Uygulama' },
    { name: 'Sakarya', slug: 'sakarya-web-tasarim', desc: 'Sakarya Web Tasarım & Mobil Uygulama' },
    { name: 'Samsun', slug: 'samsun-web-tasarim', desc: 'Samsun Web Tasarım & Mobil Uygulama' },
    { name: 'Siirt', slug: 'siirt-web-tasarim', desc: 'Siirt Web Tasarım & Mobil Uygulama' },
    { name: 'Sinop', slug: 'sinop-web-tasarim', desc: 'Sinop Web Tasarım & Mobil Uygulama' },
    { name: 'Sivas', slug: 'sivas-web-tasarim', desc: 'Sivas Web Tasarım & Mobil Uygulama' },
    { name: 'Şanlıurfa', slug: 'sanliurfa-web-tasarim', desc: 'Şanlıurfa Web Tasarım & Mobil Uygulama' },
    { name: 'Şırnak', slug: 'sirnak-web-tasarim', desc: 'Şırnak Web Tasarım & Mobil Uygulama' },
    { name: 'Tarsus', slug: 'tarsus-web-tasarim', desc: 'Tarsus Web Tasarım & Mobil Uygulama' },
    { name: 'Tekirdağ', slug: 'tekirdag-web-tasarim', desc: 'Tekirdağ Web Tasarım & Mobil Uygulama' },
    { name: 'Tokat', slug: 'tokat-web-tasarim', desc: 'Tokat Web Tasarım & Mobil Uygulama' },
    { name: 'Trabzon', slug: 'trabzon-web-tasarim', desc: 'Trabzon Web Tasarım & Mobil Uygulama' },
    { name: 'Tunceli', slug: 'tunceli-web-tasarim', desc: 'Tunceli Web Tasarım & Mobil Uygulama' },
    { name: 'Uşak', slug: 'usak-web-tasarim', desc: 'Uşak Web Tasarım & Mobil Uygulama' },
    { name: 'Van', slug: 'van-web-tasarim', desc: 'Van Web Tasarım & Mobil Uygulama' },
    { name: 'Yalova', slug: 'yalova-web-tasarim', desc: 'Yalova Web Tasarım & Mobil Uygulama' },
    { name: 'Yozgat', slug: 'yozgat-web-tasarim', desc: 'Yozgat Web Tasarım & Mobil Uygulama' },
    { name: 'Zonguldak', slug: 'zonguldak-web-tasarim', desc: 'Zonguldak Web Tasarım & Mobil Uygulama' }
  ];

  return (
    <section className="py-32 px-6 bg-[#fafafa]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cities.map((city, index) => (
            <Link key={index} href={`/${city.slug}`}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative bg-white p-10 rounded-[2.5rem] border border-black/5 hover:border-accent hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 overflow-hidden cursor-pointer h-full flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-black/5 group-hover:bg-accent/10 text-black group-hover:text-accent rounded-full flex items-center justify-center mb-8 transition-colors duration-500">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 group-hover:text-accent transition-colors duration-500">{city.name}</h3>
                  <p className="text-secondary font-medium leading-relaxed">
                    {city.desc}
                  </p>
                </div>
                
                <div className="mt-12 flex items-center justify-between relative z-10">
                  <span className="text-[10px] font-black tracking-widest uppercase text-black/30 group-hover:text-accent transition-colors">Sayfaya Git</span>
                  <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all transform group-hover:rotate-45">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Decorative background */}
                <div className="absolute -bottom-20 -right-20 text-[150px] font-black text-black/[0.02] group-hover:text-accent/[0.05] transition-colors duration-700 pointer-events-none select-none">
                  {city.name.substring(0, 2).toUpperCase()}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCitiesPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="noise bg-white selection:bg-accent selection:text-white min-h-screen">
      <main>
        <Hero />
        <CitiesList />
      </main>
    </div>
  );
};

export default ServiceCitiesPage;
