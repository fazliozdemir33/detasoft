'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowRight,
  Monitor,
  Cpu,
  Fingerprint,
  Globe,
  Search,
  ShoppingCart,
  Smartphone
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
        <div className="flex flex-col">
          <h1 className="sr-only">Osmaniye Web Tasarım & Mobil Uygulama | Osmaniye Kurumsal Yazılım Ajansı</h1>
          <div className="reveal-text-container">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y1 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className="text-[12vw] md:text-[8.5vw] leading-[1] font-black uppercase tracking-tighter py-2"
              aria-hidden="true"
            >
              Osmaniye'de
            </motion.div>
          </div>
          <div className="reveal-text-container flex justify-end">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y2 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
              className="text-[12vw] md:text-[8.5vw] leading-[1] font-black uppercase tracking-tighter text-accent italic py-2 pr-12"
              aria-hidden="true"
            >
              Dijital
            </motion.div>
          </div>
          <div className="reveal-text-container">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              style={{ y: y3 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
              className="text-[12vw] md:text-[8.5vw] leading-[1] font-black uppercase tracking-tighter py-2"
              aria-hidden="true"
            >
              Dönüşüm.
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-12 gap-8 items-end"
        >
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <p className="text-lg md:text-xl text-secondary font-medium leading-tight">
              Osmaniye web tasarım ve mobil uygulama ajansı olarak, işletmenizi geleceğe taşıyan kurumsal web siteleri, yüksek performanslı mobil uygulamalar (iOS/Android), e-ticaret platformları ve özel yazılım çözümleri inşa ediyoruz. Osmaniye'de dijital lider olun.
            </p>
          </div>
          <div className="col-span-12 md:col-span-7 flex justify-end pb-4">
            <div className="flex flex-col items-end gap-3">
              <span className="text-[10px] font-black tracking-[0.5em] text-accent uppercase">BÜYÜMEYE BAŞLAYIN</span>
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
            OSMANİYE WEB
          </motion.span>
        </div>
      )}
    </section>
  );
};

const InfiniteMarquee = () => {
  const items = [
    'Osmaniye Web Tasarım', 
    'Mobil Uygulama Geliştirme', 
    'SEO Optimizasyonu', 
    'E-Ticaret Sistemleri', 
    'Özel Yazılım Çözümleri',
    'Osmaniye Yazılım Ajansı'
  ];
  
  const duration = Math.max(30, items.length * 15);

  return (
    <div className="py-16 bg-white text-black overflow-hidden whitespace-nowrap border-y border-black/5">
      <div 
        className="animate-marquee flex gap-24 items-center"
        style={{ animationDuration: `${duration}s` }}
      >
        {[...Array(8)].map((_, i) => (
          <React.Fragment key={i}>
            {items.map((text, idx) => (
              <React.Fragment key={idx}>
                <h2 className={`text-5xl font-black uppercase tracking-tighter m-0 ${idx % 2 === 1 ? 'opacity-30 italic' : ''}`}>
                  {text}
                </h2>
                <div className="w-3 h-3 bg-accent rounded-full" />
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const CapabilitiesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const services = [
    {
      title: "Kurumsal Web Tasarım",
      description: "Osmaniye'deki işletmeniz için tamamen mobil uyumlu, modern ve kurumsal kimliğinizi yansıtan yüksek performanslı web siteleri tasarlıyoruz.",
      icon: "Monitor",
    },
    {
      title: "Mobil Uygulama Geliştirme",
      description: "Müşterilerinize her an ulaşabilmeniz için iOS ve Android uyumlu, kullanıcı deneyimi yüksek yerel (native) veya çapraz platform mobil uygulamalar geliştiriyoruz.",
      icon: "Smartphone",
    },
    {
      title: "E-Ticaret Sistemleri",
      description: "Ürünlerinizi Türkiye'nin her yerine satmanızı sağlayacak, güvenli ödeme altyapısına sahip güçlü e-ticaret platformları kuruyoruz.",
      icon: "ShoppingCart",
    },
    {
      title: "Osmaniye SEO Danışmanlığı",
      description: "Müşterilerinizin sizi Google'da kolayca bulması için bölgesel ve ulusal çapta %100 SEO uyumlu altyapılar geliştiriyoruz.",
      icon: "Search",
    },
    {
      title: "Özel Yazılım & Otomasyon",
      description: "İş süreçlerinizi dijitalleştiren, tamamen şirketinize özel web tabanlı B2B, B2C yazılımlar ve CRM/ERP çözümleri kodluyoruz.",
      icon: "Cpu",
    }
  ];

  const IconMap: any = {
    Monitor: Monitor,
    ShoppingCart: ShoppingCart,
    Search: Search,
    Cpu: Cpu,
    Smartphone: Smartphone,
    Fingerprint: Fingerprint,
    Globe: Globe
  };

  return (
    <section id="skiller" className="py-40 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-12 gap-12 items-start">
          <div className="col-span-12 md:col-span-6 sticky top-40">
            <h2 className="text-[6vw] font-black uppercase tracking-tighter leading-none mb-12">DİJİTAL YETENEKLERİMİZ</h2>
            <div className="space-y-4">
              {services.map((item, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setActiveTab(i)}
                  className={`cursor-pointer group relative py-8 border-t border-black/5 last:border-b transition-all duration-500 ${activeTab === i ? 'pl-8' : 'pl-0 opacity-40'}`}
                >
                  {activeTab === i && (
                    <motion.div
                      layoutId="cap-indicator-osmaniye"
                      className="absolute left-0 top-0 bottom-0 w-2 bg-accent"
                    />
                  )}
                  <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <AnimatePresence mode="wait">
                    {activeTab === i && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-lg text-secondary font-medium max-w-md leading-tight"
                      >
                        {item.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 h-[600px] relative rounded-3xl overflow-hidden bg-black flex items-center justify-center group/visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ scale: 0.8, opacity: 0, rotate: 10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.2, opacity: 0, rotate: -10 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-white flex flex-col items-center gap-8"
              >
                <div className={`p-12 rounded-full border border-white/20 relative`}>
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
                  <span className="text-[10px] font-black tracking-[0.5em] uppercase text-white/40">OSMANİYE HİZMET 0{activeTab + 1}</span>
                  <h4 className="text-2xl font-black uppercase mt-2 tracking-tighter">{services[activeTab].title}</h4>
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

  const projects = initialProjects && initialProjects.length > 0 ? initialProjects : [];

  if (projects.length === 0) return null;

  return (
    <section ref={sectionRef} className="relative h-[400vh] bg-black text-white z-10">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <motion.div style={{ x }} className="flex gap-20 px-24">
          <div className="flex flex-col justify-center min-w-[40vw]">
            <h2 className="text-[7vw] font-black uppercase leading-none tracking-tighter">Referans<br/>Projelerimiz</h2>
            <p className="text-xl text-white/40 max-w-sm mt-8">Osmaniye ve tüm Türkiye genelinde hayata geçirdiğimiz yüksek performanslı başarı hikayeleri.</p>
          </div>
          {projects.map((project, i) => (
            <Link key={i} href={`/projects/${project.id}`} className="block">
              <motion.div className="min-w-[60vw] md:min-w-[45vw] group cursor-pointer interactive">
                <div className="aspect-[16/10] relative overflow-hidden rounded-lg bg-white/5">
                  <Image
                    src={`${project.image}?auto=format&fit=crop&q=80&w=1200`}
                    alt={`${project.name} - Web Tasarım & Mobil Uygulama Projesi`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-105"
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
          <div className="min-w-[40vw] flex flex-col justify-center items-start">
            <h3 className="text-5xl font-black uppercase tracking-tighter">SIRADAKİ SİZİN <br /> <span className="text-accent italic">PROJENİZ Mİ?</span></h3>
            <Link href="/iletisim">
              <button className="mt-12 flex items-center gap-4 text-xl font-bold group interactive">
                Hemen İletişime Geçin <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all"><ArrowRight /></div>
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SEOContentSection = () => {
  return (
    <section className="py-32 bg-[#fafafa] px-6">
      <div className="max-w-[1000px] mx-auto prose prose-lg prose-black">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-black">
          OSMANİYE WEB TASARIM VE MOBİL UYGULAMA AJANSI İLE DİJİTALDE ÖNE ÇIKIN
        </h2>
        <p className="text-xl text-secondary mb-12 font-medium leading-relaxed">
          <strong>Osmaniye web tasarım ve mobil uygulama</strong> hizmetleri arayan firmalar için, dijital dünyada rakiplerinizden sıyrılmanızı sağlayacak %100 SEO uyumlu, mobil dostu, yüksek performanslı web siteleri ve <strong>özelleştirilmiş mobil uygulamalar</strong> tasarlıyoruz. Osmaniye ilinde faaliyet gösteren veya hedef kitlesi burada olan markalar için özel stratejiler geliştirerek, Google sıralamalarında kalıcı başarı elde etmenizi sağlıyoruz.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Neden Profesyonel Bir Web Sitesine ve Mobil Uygulamaya İhtiyacınız Var?</h3>
            <p className="text-lg text-secondary">
              Günümüzde potansiyel müşterilerinizin %80'inden fazlası, bir hizmet veya ürün satın almadan önce internette araştırma yapmaktadır. <em>Osmaniye yazılım ajansı</em> olarak, bu araştırmalarda markanızı en güvenilir ve prestijli şekilde yansıtacak dijital vitrininizi oluşturuyoruz. Kullanıcı deneyimini (UX) ön planda tutarak hazırladığımız projelerle dönüşüm oranlarınızı maksimize ediyoruz.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">SEO Uyumluluğu ile Arama Motorlarında Zirveye Çıkın</h3>
            <p className="text-lg text-secondary">
              Google ve diğer arama motorlarında "Osmaniye web tasarım" ve "Osmaniye mobil uygulama" gibi anahtar kelimelerde organik olarak üst sıralara çıkmanız için kapsamlı teknik ve içeriksel SEO optimizasyonları yapıyoruz. Sitenizin Google'da üst sıralarda yer alması, daha fazla organik trafik ve dönüşüm anlamına gelir.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Mobil Uyumluluk (Responsive Tasarım)</h3>
            <p className="text-lg text-secondary">
              Ziyaretçilerinizin çoğu mobil cihazlardan gelecektir. Tüm projelerimizde mobil öncelikli tasarım kullanarak, sitenizin tüm ekran boyutlarında kusursuz şekilde çalışmasını sağlıyoruz. Google, mobil uyumlu sitelere öncelik verir, bu nedenle mobil uyumluluk, SEO performansınızı doğrudan etkiler.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Hızlı Açılış Süreleri ile Müşteri Kaybını Önleyin</h3>
            <p className="text-lg text-secondary">
              Next.js gibi modern teknolojilerle geliştirdiğimiz siteler, mili saniyeler içinde yüklenir. Hızlı açılış süreleri, kullanıcı memnuniyetini artırır ve bounce rate (site terk etme oranını) düşürür, bu da SEO'nuzu güçlendirir. Ayrıca, hızlı siteler Google'ın gözünde daha değerli kabul edilir.
            </p>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-black/5 mb-16">
          <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">Osmaniye E-Ticaret, Mobil Uygulama ve Özel Yazılım Çözümleri</h3>
          <p className="text-lg text-secondary mb-8">
            Web tasarımı ve mobil uygulama çözümleriyle birlikte, <strong>Osmaniye e-ticaret sitesi</strong> çözümleri ve özelleştirilmiş yazılımlar sunuyoruz. Ürünlerinizi sadece Osmaniye’de değil, tüm Türkiye'de ve dünyada satışa sunmanızı sağlıyoruz. Özel yazılımlar, B2B ve B2C yazılım çözümleri, yönetim panelleri ve işletmenize özel süreç otomasyonları ile dijital dönüşümünüzü A'dan Z'ye yönetiyoruz.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold uppercase tracking-tight mb-2">E-Ticaret Sitesi ve Mobil Uygulama ile Daha Fazla Satış Yapın</h4>
              <p className="text-base text-secondary">E-ticaret siteleri, hem kullanıcı dostu hem de SEO dostu olmalıdır. Ürün sayfalarınızı optimize ederek, Google'da üst sıralara çıkmanıza yardımcı oluyoruz. Ayrıca, mobil uygulama çözümlerimizle, kullanıcıların mobil cihazları üzerinden markanızı daha erişilebilir hale getiriyoruz. Mobil uygulamalar, müşteri sadakati oluşturmak ve dönüşüm oranlarını artırmak için mükemmel bir araçtır.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold uppercase tracking-tight mb-2">Özel Yazılım ve Mobil Uygulama Geliştirme</h4>
              <p className="text-base text-secondary">Her işletmenin kendine özgü ihtiyaçları vardır. Bu sebeple, özel yazılım çözümleri ve mobil uygulama geliştirme hizmetleri ile markanız için en uygun çözümü geliştiriyoruz. Hem müşteri ilişkilerini hem de iş süreçlerini dijitalleştirerek, iş verimliliğinizi artırıyoruz. Kullanıcılarınız için özelleştirilmiş mobil uygulamalar tasarlayarak, markanızı her zaman ulaşılabilir kılıyoruz.</p>
            </div>
          </div>
        </div>

        <h3 className="text-3xl font-black uppercase tracking-tighter mb-8">SEO Uyumlu Web Tasarım ve Mobil Uygulama Geliştirmenin Avantajları</h3>
        <ul className="space-y-6 my-8 text-secondary font-medium">
          <li className="flex items-start gap-4">
            <span className="text-accent mt-1 text-xl">✔</span>
            <p><strong>Tam SEO Uyumluluğu:</strong> Google, sitenizin yapısını ve içeriğini analiz eder. SEO uyumlu yapılarla, site içi optimizasyonları geliştirerek Google sıralamalarında kalıcı başarı sağlıyoruz.</p>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-accent mt-1 text-xl">✔</span>
            <p><strong>Hızlı Sayfa Yükleme:</strong> SEO için en önemli faktörlerden biri sayfa yüklenme hızıdır. Hızlı siteler, Google'da daha yüksek sıralama alır. Web sitelerimizi Next.js ve diğer modern teknolojilerle geliştirerek hızlı yükleme süreleri sağlıyoruz.</p>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-accent mt-1 text-xl">✔</span>
            <p><strong>Mobil Uyumluluk:</strong> Ziyaretçilerinizin çoğu mobil cihazlardan gelir. Tüm projelerimizde mobil uyumlu tasarım kullanarak sitenizin her ekran boyutunda mükemmel çalışmasını sağlıyoruz.</p>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-accent mt-1 text-xl">✔</span>
            <p><strong>Kapsamlı Anahtar Kelime Araştırması:</strong> Potansiyel müşterilerinizin arama yaptığı terimleri araştırıyor ve site içeriğinizi "Osmaniye web tasarım", "Osmaniye mobil uygulama" gibi anahtar kelimelerle optimize ediyoruz.</p>
          </li>
          <li className="flex items-start gap-4">
            <span className="text-accent mt-1 text-xl">✔</span>
            <p><strong>Zengin İçerik ve Blog:</strong> SEO için sadece teknik değil, aynı zamanda içerik de önemlidir. Web sitenizle ilgili blog yazıları, makaleler ve SEO uyumlu içerikler üretiyoruz, böylece hem kullanıcılar hem de arama motorları için değerli bilgiler sunuyoruz.</p>
          </li>
        </ul>

        <div className="mt-16 pt-12 border-t border-black/10">
          <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">Osmaniye Web Tasarım ve Mobil Uygulama Ajansı: Dijital Başarıya Giden Yolunuzu Taşlıyoruz</h3>
          <p className="text-lg text-secondary mb-8">
            Osmaniye'nin önde gelen web tasarım ve mobil uygulama ajansı olarak, SEO, mobil uyumluluk, hızlı performans ve kapsamlı dijital stratejiler ile işletmenizi dijital dünyada başarılı kılmak için yanınızdayız. Markanızı en prestijli şekilde dijital platformlarda temsil ederken, dönüşüm oranlarınızı artırıyoruz.
          </p>
          
          <Link href="/iletisim" className="inline-flex items-center gap-4 bg-black text-white px-8 py-5 rounded-full text-sm font-black uppercase tracking-widest hover:bg-accent transition-all">
            İletişime Geçin ve Web Sitenizin ve Mobil Uygulamanızın Potansiyelini Keşfedin! <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}


const OsmaniyeWebTasarimPage = ({ 
  initialProjects = []
}: { 
  initialProjects?: any[]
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
        <CapabilitiesSection />
        <SEOContentSection />
        <WorkSection initialProjects={initialProjects} />
      </main>
    </div>
  );
};

export default OsmaniyeWebTasarimPage;
