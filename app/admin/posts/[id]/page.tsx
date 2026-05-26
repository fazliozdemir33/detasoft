'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon, 
  Tag, 
  Clock, 
  CheckCircle,
  Eye,
  Loader2
} from 'lucide-react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';

export default function EditPost() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: '',
    image: '',
    readTime: ''
  });

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/admin/posts/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setFormData(data);
        }
      } catch (error) {
        console.error('Failed to fetch post:', error);
      } finally {
        setLoading(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/admin/categories');
        const data = await res.json();
        if (!data.error) setCategories(data);
      } catch (e) {
        console.error('Failed to fetch categories');
      }
    };

    if (params.id) {
      fetchPost();
      fetchCategories();
    }
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const res = await fetch(`/api/admin/posts/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        router.push('/admin/posts');
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto space-y-12">
      <div className="flex justify-between items-center">
        <Link href="/admin/posts" className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-widest hover:text-accent transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" /> ARŞİVLERE DÖN
        </Link>
        <div className="flex gap-4">
          <button 
            onClick={handleSubmit}
            disabled={saving}
            className="bg-accent text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-black transition-all"
          >
            <Save className="w-4 h-4" /> {saving ? 'Güncelleniyor...' : 'Yazıyı Güncelle'}
          </button>
        </div>
      </div>

      <form className="grid grid-cols-12 gap-12" onSubmit={handleSubmit}>
        <div className="col-span-12 md:col-span-8 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Yazı Başlığı</label>
              <input 
                required
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-transparent border-b-2 border-black/5 py-6 text-3xl font-black tracking-tighter uppercase focus:outline-none focus:border-accent transition-all"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Özet / Alıntı</label>
              <textarea 
                required
                rows={3}
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                className="w-full bg-transparent border-b-2 border-black/5 py-4 text-lg font-medium focus:outline-none focus:border-accent transition-all resize-none"
              />
            </div>

            <div className="space-y-4 pt-6">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block">Yazı İçeriği</label>
              <textarea 
                required
                rows={15}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full bg-[#fafafa] rounded-3xl p-8 text-lg font-medium focus:outline-none border border-black/5 focus:border-accent transition-all resize-none"
              />
            </div>
          </div>
        </div>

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
                className="w-full bg-black/5 rounded-xl px-6 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none appearance-none"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
                {categories.length === 0 && <option value="">Kategori Seçin</option>}
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block flex items-center gap-2">
                <Clock className="w-3 h-3" /> Okuma Süresi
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
                <ImageIcon className="w-3 h-3" /> Kapak Görseli (URL)
              </label>
              <input 
                type="text" 
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full bg-black/5 rounded-xl px-6 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none"
              />
              <div className="aspect-video w-full rounded-2xl overflow-hidden relative grayscale">
                 <img src={formData.image} className="object-cover w-full h-full" alt="Preview" />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
