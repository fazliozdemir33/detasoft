'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon, 
  Type, 
  Tag, 
  Clock, 
  CheckCircle,
  Eye
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function NewPost() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
    readTime: '5 dakika okuma'
  });

  useEffect(() => {
    fetch('/api/admin/categories')
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setCategories(data);
          if (data.length > 0) setFormData(prev => ({ ...prev, category: data[0].name }));
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        router.push('/admin/posts');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateSlug = (title: string) => {
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    setFormData({ ...formData, title, slug });
  };

  return (
    <div className="max-w-[1000px] mx-auto space-y-12">
      <div className="flex justify-between items-center">
        <Link href="/admin/posts" className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-widest hover:text-accent transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" /> Arşivlere Dön
        </Link>
        <div className="flex gap-4">
          <button className="px-8 py-4 rounded-xl border border-black/5 text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-black hover:text-white transition-all">
            <Eye className="w-4 h-4" /> Önizleme
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="bg-accent text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-black transition-all"
          >
            <Save className="w-4 h-4" /> {loading ? 'Aktarılıyor...' : 'Yayınla'}
          </button>
        </div>
      </div>

      <form className="grid grid-cols-12 gap-12" onSubmit={handleSubmit}>
        {/* Main Content Area */}
        <div className="col-span-12 md:col-span-8 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Yazı Başlığı</label>
              <input 
                required
                type="text" 
                value={formData.title}
                onChange={(e) => updateSlug(e.target.value)}
                placeholder="ETKİLEYİCİ BİR BAŞLIK GİRİN..." 
                className="w-full bg-transparent border-b-2 border-black/5 py-6 text-3xl font-black tracking-tighter uppercase focus:outline-none focus:border-accent transition-all placeholder:text-black/5"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Özet / Alıntı</label>
              <textarea 
                required
                rows={3}
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="YAZI İÇİN KISA BİR ÖZET..." 
                className="w-full bg-transparent border-b-2 border-black/5 py-4 text-lg font-medium focus:outline-none focus:border-accent transition-all placeholder:text-black/5 resize-none"
              />
            </div>

            <div className="space-y-4 pt-6">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Yazı İçeriği (Markdown Desteklenir)</label>
              <textarea 
                required
                rows={15}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="İÇERİĞİNİZİ BURAYA YAZIN..." 
                className="w-full bg-[#fafafa] rounded-3xl p-8 text-lg font-medium focus:outline-none border border-black/5 focus:border-accent transition-all placeholder:text-black/10 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="col-span-12 md:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block flex items-center gap-2">
                  <Tag className="w-3 h-3" /> Kategori
                </label>
                <Link href="/admin/categories" className="text-[8px] font-black uppercase text-accent hover:underline">Kategorileri Yönet</Link>
              </div>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-black/5 rounded-xl px-6 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:bg-accent focus:text-white transition-all appearance-none"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
                {categories.length === 0 && <option value="">Kategori Seçin</option>}
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block flex items-center gap-2">
                <Clock className="w-3 h-3" /> Read Time
              </label>
              <input 
                type="text" 
                value={formData.readTime}
                onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                className="w-full bg-black/5 rounded-xl px-6 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block flex items-center gap-2">
                <ImageIcon className="w-3 h-3" /> Cover Image URL
              </label>
              <input 
                type="text" 
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full bg-black/5 rounded-xl px-6 py-4 text-[10px] font-black tracking-widest focus:outline-none"
              />
              <div className="aspect-video w-full rounded-2xl overflow-hidden relative grayscale">
                 <img src={formData.image} className="object-cover w-full h-full" alt="Preview" />
              </div>
            </div>
          </div>

          <div className="bg-accent/5 border border-accent/10 p-8 rounded-[2rem] flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <CheckCircle className="w-5 h-5" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-accent/80">MySQL Persistence Active</p>
          </div>
        </div>
      </form>
    </div>
  );
}
