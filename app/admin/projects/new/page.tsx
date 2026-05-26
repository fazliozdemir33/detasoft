'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon,
  Type,
  Layout,
  Hash,
  Plus,
  Tag,
  Trash2
} from 'lucide-react';
import Link from 'next/link';

export default function NewProject() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    title: '',
    image: '',
    description: '',
    order: '0',
    gallery: [] as string[]
  });

  useEffect(() => {
    fetch('/api/admin/project-categories')
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setCategories(data);
          if (data.length > 0) setFormData(prev => ({ ...prev, type: data[0].name }));
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        gallery: JSON.stringify(formData.gallery)
      };

      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/projects');
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addGalleryImage = () => {
    setFormData(prev => ({
      ...prev,
      gallery: [...prev.gallery, '']
    }));
  };

  const removeGalleryImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index)
    }));
  };

  const updateGalleryImage = (index: number, value: string) => {
    setFormData(prev => {
      const newGallery = [...prev.gallery];
      newGallery[index] = value;
      return { ...prev, gallery: newGallery };
    });
  };

  return (
    <div className="max-w-5xl space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <Link 
          href="/admin/projects"
          className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-black/30 hover:text-black transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Geri Dön
        </Link>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-black text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-accent transition-all disabled:opacity-50 shadow-xl shadow-black/10"
        >
          <Save className="w-4 h-4" /> {loading ? 'KAYDEDİLİYOR...' : 'PROJEYİ YAYINLA'}
        </button>
      </div>

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-8 space-y-12">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
              <Type className="w-3 h-3" /> Proje Başlığı
            </label>
            <input
              type="text"
              placeholder="Örn: Nebula Finance Dashboard"
              className="w-full text-5xl font-black uppercase tracking-tighter bg-transparent border-none focus:ring-0 p-0 placeholder:text-black/5"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
              <Type className="w-3 h-3" /> Detay Başlığı
            </label>
            <input
              type="text"
              placeholder="Örn: Dijital dünyada kalıcı bir iz."
              className="w-full text-2xl font-black uppercase tracking-tighter bg-transparent border-b border-black/5 focus:border-black focus:ring-0 p-0 py-4 placeholder:text-black/5"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
              <Layout className="w-3 h-3" /> Proje Açıklaması
            </label>
            <textarea
              placeholder="Proje detaylarını buraya yazın..."
              rows={10}
              className="w-full text-xl font-medium bg-black/5 rounded-[2.5rem] p-10 focus:ring-1 focus:ring-black outline-none transition-all resize-none leading-relaxed"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="space-y-8 pt-8 border-t border-black/5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <ImageIcon className="w-3 h-3" /> Proje Galerisi (Görsel URL'leri)
              </label>
              <button 
                type="button"
                onClick={addGalleryImage}
                className="text-[10px] font-black uppercase tracking-widest text-accent hover:underline flex items-center gap-2"
              >
                <Plus className="w-3 h-3" /> Görsel Ekle
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {formData.gallery.map((url, idx) => (
                <div key={idx} className="space-y-4 group">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/5 border border-black/5">
                    {url ? (
                      <img src={url} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-black/10 italic text-[10px] font-black uppercase">Görsel Seçilmedi</div>
                    )}
                    <button 
                      type="button"
                      onClick={() => removeGalleryImage(idx)}
                      className="absolute top-4 right-4 p-3 bg-red-500 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-all shadow-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => updateGalleryImage(idx, e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-black/5 rounded-xl px-6 py-4 text-[8px] font-medium outline-none focus:ring-1 focus:ring-black transition-all"
                  />
                </div>
              ))}
              {formData.gallery.length === 0 && (
                <div className="col-span-full py-12 text-center border-2 border-dashed border-black/5 rounded-[2rem]">
                   <p className="text-[10px] font-black uppercase tracking-widest text-black/20">Henüz galeri görseli eklenmedi</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] border border-black/5 space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                  <Tag className="w-3 h-3" /> Kategori
                </label>
                <Link href="/admin/projects/categories" className="text-[8px] font-black uppercase text-accent hover:underline">Kategorileri Yönet</Link>
              </div>
              <select
                className="w-full bg-black/5 rounded-2xl px-8 py-6 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-black transition-all appearance-none"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="">Kategori Seçin</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>


            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <ImageIcon className="w-3 h-3" /> Görsel Kaynağı
              </label>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-black/5 rounded-2xl px-8 py-6 text-[8px] font-medium outline-none focus:ring-1 focus:ring-black transition-all"
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
              />
            </div>

            <div className="space-y-4 pt-4 border-t border-black/5">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <Hash className="w-3 h-3" /> Görüntüleme Sırası
              </label>
              <input
                type="number"
                className="w-full bg-black/5 rounded-2xl px-8 py-6 text-sm font-black outline-none focus:ring-1 focus:ring-black transition-all"
                value={formData.order}
                onChange={e => setFormData({ ...formData, order: e.target.value })}
              />
            </div>
          </div>

          <div className="aspect-[4/5] bg-black rounded-[3rem] overflow-hidden relative group shadow-2xl">
            {formData.image ? (
              <img src={formData.image} alt="Preview" className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-1000" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/20">
                <ImageIcon className="w-12 h-12" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10 space-y-2">
               <div className="flex items-center gap-3">
                 <span className="text-[10px] font-black uppercase tracking-widest text-accent">ÖNİZLEME</span>
                 <div className="h-px flex-1 bg-accent/20" />
               </div>
               <p className="text-white text-3xl font-black uppercase tracking-tighter leading-none">{formData.name || 'Proje Başlığı'}</p>
               <div className="flex justify-between items-center pt-2">
                  <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">{formData.type || 'KATEGORİ'}</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
