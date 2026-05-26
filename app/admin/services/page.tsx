'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusCircle, 
  Edit3, 
  Trash2, 
  GripVertical,
  Monitor,
  Cpu,
  Fingerprint,
  Globe,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const IconMap: any = {
  Monitor: Monitor,
  Cpu: Cpu,
  Fingerprint: Fingerprint,
  Globe: Globe
};

export default function AdminServices() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/services')
      .then(res => res.json())
      .then(data => {
        setServices(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Bu hizmeti silmek istediğinize emin misiniz?')) return;
    
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setServices(services.filter(s => s.id !== id));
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
            <span className="text-black">Hizmet Alanları</span>
          </div>
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">Uzmanlıklar</h1>
        </div>
        <Link href="/admin/services/new">
          <button className="bg-black text-white px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-accent transition-all hover:scale-105 active:scale-95 shadow-xl shadow-black/10">
            <PlusCircle className="w-4 h-4" /> Yeni Hizmet Ekle
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-black/5 rounded-[2rem] animate-pulse" />
          ))
        ) : (
          <AnimatePresence mode="popLayout">
            {services.map((service, index) => {
              const Icon = IconMap[service.icon] || Monitor;
              return (
                <motion.div 
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative bg-white p-8 rounded-[2.5rem] border border-black/5 flex items-center justify-between hover:border-black/10 hover:shadow-2xl hover:shadow-black/5 transition-all"
                >
                  <div className="flex items-center gap-10">
                    <div className="flex flex-col items-center gap-2 text-black/10">
                      <GripVertical className="w-5 h-5 cursor-grab active:cursor-grabbing" />
                      <span className="text-[10px] font-black">#{service.order}</span>
                    </div>
                    <div className="w-20 h-20 rounded-3xl bg-black/5 flex items-center justify-center text-black group-hover:bg-accent group-hover:text-white transition-all duration-500">
                       <Icon className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-accent transition-colors">{service.title}</h3>
                      <p className="text-sm text-black/40 font-medium max-w-xl line-clamp-1">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/services/${service.id}`}>
                       <button className="flex items-center gap-3 bg-black/5 hover:bg-black hover:text-white px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                         <Edit3 className="w-4 h-4" /> Düzenle
                       </button>
                    </Link>
                    <button 
                      onClick={() => handleDelete(service.id)}
                      className="p-4 text-black/20 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}

        {!loading && services.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center bg-black/5 rounded-[3rem] border border-dashed border-black/10"
          >
            <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Monitor className="w-8 h-8 text-black/20" />
            </div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-black/30">Henüz hizmet alanı tanımlanmamış</p>
            <Link href="/admin/services/new" className="inline-block mt-8 text-[10px] font-black uppercase tracking-widest text-accent hover:underline">
              İlk hizmeti şimdi oluşturun
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
