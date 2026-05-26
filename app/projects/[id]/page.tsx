import React from 'react';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Tag, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  
  const project = await prisma.project.findFirst({
    where: {
      OR: [
        { slug: id },
        { id: id }
      ]
    }
  });

  if (!project) {
    return {
      title: 'Proje Bulunamadı | DetaSoft',
    };
  }

  return {
    title: `${project.name} | ${project.type} Projesi - DetaSoft`,
    description: project.description?.substring(0, 160) || `${project.name} projesi hakkında detaylı bilgiler. DetaSoft güvencesiyle geliştirilen yenilikçi ${project.type} çözümü.`,
    alternates: {
      canonical: `/projects/${project.slug || project.id}`,
    }
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const project = await prisma.project.findFirst({
    where: {
      OR: [
        { slug: id },
        { id: id }
      ]
    }
  });

  if (!project) {
    notFound();
  }

  const nextProject = await prisma.project.findFirst({
    where: {
      order: { gt: project.order },
      NOT: { id: project.id }
    },
    orderBy: { order: 'asc' }
  }) || await prisma.project.findFirst({
    where: {
      NOT: { id: project.id }
    },
    orderBy: { order: 'asc' }
  });

  return (
    <div className="noise min-h-screen bg-white pb-0 overflow-x-hidden selection:bg-accent selection:text-white pt-24 md:pt-0">


      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen w-full overflow-hidden bg-black">
        <Image 
          src={`${project.image}?auto=format&fit=crop&q=90&w=2400`}
          alt={project.name}
          fill
          priority
          className="object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        <div className="absolute bottom-20 left-6 md:left-12 right-6 md:right-12">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span className="px-4 py-2 bg-accent text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                  {project.type}
                </span>
                <div className="h-px w-20 bg-white/20" />
                <span className="text-white/40 text-[10px] font-black tracking-widest uppercase">PROJE DETAYI</span>
              </div>
              <h1 className="text-[12vw] md:text-[10vw] font-black text-white uppercase tracking-tighter leading-[0.8] py-4">
                {project.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 px-6 md:px-12 relative z-10 bg-white rounded-t-[4rem] -mt-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-12 lg:gap-24">
            {/* Sidebar info */}
            <div className="col-span-12 lg:col-span-4 order-2 lg:order-1 space-y-12">
              <div className="space-y-12">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                    <Tag className="w-3 h-3 text-accent" /> Hizmet Alanı
                  </label>
                  <p className="text-2xl font-black uppercase tracking-tight">{project.type}</p>
                </div>
              </div>

              <div className="pt-12 border-t border-black/5">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black/20 mb-8">PAYLAŞ</p>
                <div className="flex gap-4">
                   {[
                     { 
                       name: 'Linkedin', 
                       path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2",
                       viewBox: "0 0 24 24"
                     },
                     { 
                       name: 'Twitter', 
                       path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
                       viewBox: "0 0 24 24"
                     },
                     { 
                       name: 'Instagram', 
                       path: "M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5z M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z M17.5 5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z",
                       viewBox: "0 0 24 24"
                     }
                   ].map((social, idx) => (
                     <button key={idx} className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all group/social" title={social.name}>
                       <svg 
                         width="18" 
                         height="18" 
                         viewBox={social.viewBox} 
                         fill="none" 
                         stroke="currentColor" 
                         strokeWidth="2" 
                         strokeLinecap="round" 
                         strokeLinejoin="round"
                       >
                         <path d={social.path} />
                       </svg>
                     </button>
                   ))}
                </div>
              </div>
            </div>

            {/* Main description */}
            <div className="col-span-12 lg:col-span-8 order-1 lg:order-2">
              <div className="space-y-12">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight whitespace-pre-line">
                   {project.title || <>Dijital dünyada <br /> <span className="text-accent italic">kalıcı bir iz.</span></>}
                </h2>
                <div className="prose prose-2xl max-w-none">
                  <p className="text-xl md:text-3xl text-secondary font-medium leading-[1.4] text-justify md:text-left">
                    {project.description || "Bu proje için detaylı açıklama henüz eklenmemiş. Markanın dijital dönüşüm yolculuğunda mükemmeliyetçi bir yaklaşım ile geliştirdiğimiz özel çözümler bütünü."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Section - Gallery */}
      {(() => {
        let gallery = [];
        try {
          if (project.gallery) gallery = JSON.parse(project.gallery);
        } catch (e) {}

        if (!Array.isArray(gallery) || gallery.length === 0) return null;

        return (
          <section className="py-20 px-6 md:px-12 bg-[#fafafa]">
            <div className="max-w-[1400px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                {gallery.map((imgUrl: string, index: number) => (
                  <div 
                    key={index} 
                    className={`aspect-[16/10] relative rounded-[2.5rem] overflow-hidden group shadow-xl ${index % 2 === 1 ? 'md:mt-24' : ''}`}
                  >
                    <Image 
                      src={`${imgUrl}?auto=format&fit=crop&q=80&w=1200`} 
                      alt={`${project.name} Galeri Görseli ${index + 1}`} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Next Project Footer */}
      {nextProject && (
        <Link href={`/projects/${nextProject.slug || nextProject.id}`} className="group relative block w-full py-40 overflow-hidden bg-black text-white">
          <Image 
            src={`${nextProject.image}?auto=format&fit=crop&q=60&w=1200`}
            alt="Next Project"
            fill
            className="object-cover opacity-20 group-hover:opacity-40 transition-opacity group-hover:scale-105 duration-1000"
          />
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent mb-8">SIRADAKİ PROJE</span>
            <h2 className="text-6xl md:text-[12vw] font-black uppercase tracking-tighter leading-none group-hover:scale-95 transition-transform duration-700">
              {nextProject.name}
            </h2>
            <div className="mt-12 flex items-center gap-6 group-hover:gap-10 transition-all">
               <span className="text-sm font-bold uppercase tracking-widest">KEŞFETMEYE DEVAM ET</span>
               <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all">
                 <ArrowUpRight className="w-8 h-8" />
               </div>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
