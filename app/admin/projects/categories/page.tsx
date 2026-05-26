'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Layout, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function ProjectCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/admin/project-categories');
      const data = await res.json();
      if (!data.error) setCategories(data);
    } catch (e) {
      toast.error('Kategoriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setAdding(true);
    
    try {
      const res = await fetch('/api/admin/project-categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName })
      });
      
      if (res.ok) {
        toast.success('Proje kategorisi başarıyla eklendi');
        setNewName('');
        fetchCategories();
      } else {
        toast.error('Kategori eklenemedi');
      }
    } catch (e) {
      toast.error('Bir hata oluştu');
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bu proje kategorisini silmek istediğinize emin misiniz?')) return;
    
    try {
      const res = await fetch('/api/admin/project-categories', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      
      if (res.ok) {
        toast.success('Kategori silindi');
        fetchCategories();
      } else {
        toast.error('Kategori silinemedi');
      }
    } catch (e) {
      toast.error('Bir hata oluştu');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Link href="/admin/projects" className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-widest hover:text-black transition-colors">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" /> Projelere Dön
          </Link>
          <h1 className="text-4xl font-black uppercase tracking-tighter">Proje Kategorileri</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Add Category Form */}
        <div className="md:col-span-4 space-y-8">
          <section className="bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                <Plus className="w-5 h-5" />
              </div>
              <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Yeni Kategori</h3>
            </div>

            <form onSubmit={handleAdd} className="space-y-4">
              <input 
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="KATEGORİ ADI..."
                className="w-full px-6 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold placeholder:text-black/10"
              />
              <button 
                type="submit"
                disabled={adding || !newName.trim()}
                className="w-full bg-black text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-accent transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {adding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                Kategori Ekle
              </button>
            </form>
          </section>
        </div>

        {/* Categories List */}
        <div className="md:col-span-8">
          <section className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                <Layout className="w-5 h-5" />
              </div>
              <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Mevcut Proje Kategorileri</h3>
            </div>

            <div className="space-y-4">
              {loading ? (
                <div className="py-20 flex justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-black/10" />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  <AnimatePresence mode="popLayout">
                    {categories.map((cat) => (
                      <motion.div 
                        key={cat.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="group flex items-center justify-between p-6 bg-black/5 rounded-2xl hover:bg-black hover:text-white transition-all"
                      >
                        <span className="font-bold text-sm uppercase tracking-tight">{cat.name}</span>
                        <button 
                          onClick={() => handleDelete(cat.id)}
                          className="p-3 bg-red-500/10 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {categories.length === 0 && (
                    <div className="py-20 text-center border-2 border-dashed border-black/5 rounded-[2rem]">
                      <p className="text-[10px] font-black uppercase tracking-widest text-black/20">Kategori bulunamadı</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
