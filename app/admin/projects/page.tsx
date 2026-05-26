'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  PlusCircle, 
  Edit3, 
  Trash2, 
  GripVertical,
  ArrowRight,
  Image as ImageIcon,
  Calendar
} from 'lucide-react';
import Link from 'next/link';

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Bu projeyi silmek istediğinize emin misiniz?')) return;
    
    try {
      const res = await fetch(`/api/admin/projects?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects(projects.filter(p => p.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-black/30">
            <span>Yönetim</span>
            <ArrowRight className="w-3 h-3" />
            <span className="text-black">Proje Portföyü</span>
          </div>
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">Vaka Analizleri</h1>
        </div>
        <Link href="/admin/projects/new">
          <button className="bg-black text-white px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-accent transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10">
            <PlusCircle className="w-4 h-4" /> Yeni Proje Ekle
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-[450px] bg-black/5 rounded-[3rem] animate-pulse" />
          ))
        ) : (
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white rounded-[3rem] border border-black/5 overflow-hidden hover:border-black/10 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-black/5">
                   <img 
                    src={project.image} 
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-expo" 
                    alt={project.name} 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                   
                   <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                     <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-xl">
                       <Calendar className="w-3 h-3 text-accent" />
                       <span className="text-[10px] font-black tracking-widest">{project.year}</span>
                     </div>
                     <div className="flex gap-3 translate-y-[-20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                       <Link href={`/admin/projects/${project.id}`}>
                          <button className="p-4 bg-white rounded-2xl text-black hover:bg-accent hover:text-white transition-all shadow-2xl active:scale-90">
                            <Edit3 className="w-4 h-4" />
                          </button>
                       </Link>
                       <button 
                        onClick={() => handleDelete(project.id)}
                        className="p-4 bg-white/90 backdrop-blur-md rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-2xl active:scale-90"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </div>
                   </div>

                   <div className="absolute bottom-8 left-8 right-8 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-accent uppercase tracking-[0.3em]">{project.type}</span>
                        <h3 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">{project.name}</h3>
                      </div>
                   </div>
                </div>

                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 text-black/10">
                      <GripVertical className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Sıra: #{project.order}</span>
                    </div>
                  </div>
                  <p className="text-sm text-black/40 font-medium line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {!loading && projects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full py-40 text-center bg-black/5 rounded-[4rem] border border-dashed border-black/10"
          >
            <div className="w-24 h-24 bg-black/5 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
              <Briefcase className="w-10 h-10 text-black/10" />
            </div>
            <p className="text-sm font-black uppercase tracking-[0.4em] text-black/20">Dijital miras arşivi boş</p>
            <Link href="/admin/projects/new" className="inline-block mt-8 text-[10px] font-black uppercase tracking-widest text-accent hover:underline">
              İlk projeyi sisteme dahil edin
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
