'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon,
  Type,
  Layout,
  Clock,
  Hash,
  Trash2,
  Plus,
  Tag
} from 'lucide-react';
import Link from 'next/link';

export default function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [fetching, setFetching] = useState(true);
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
    if (!id) return;

    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/admin/projects/${id}`);
        const data = await res.json();
        if (!data.error) {
          let gallery = [];
          try {
            if (data.gallery) gallery = JSON.parse(data.gallery);
          } catch (e) {
            gallery = Array.isArray(data.gallery) ? data.gallery : [];
          }

          setFormData({
            name: data.name || '',
            type: data.type || '',
            title: data.title || '',
            image: data.image || '',
            description: data.description || '',
            order: data.order?.toString() || '0',
            gallery: Array.isArray(gallery) ? gallery.filter(Boolean) : []
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setFetching(false);
      }
    };

    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/admin/project-categories');
        const data = await res.json();
        if (!data.error) setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProject();
    fetchCategories();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          gallery: JSON.stringify(formData.gallery)
        }),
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

  const handleDelete = async () => {
    if (!confirm('Bu projeyi silmek istediğinize emin misiniz?')) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        router.push('/admin/projects');
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  const addGalleryImage = () => {
    setFormData({ ...formData, gallery: [...formData.gallery, ''] });
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = formData.gallery.filter((_, i) => i !== index);
    setFormData({ ...formData, gallery: newGallery });
  };

  const updateGalleryImage = (index: number, url: string) => {
    const newGallery = [...formData.gallery];
    newGallery[index] = url;
    setFormData({ ...formData, gallery: newGallery });
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <button 
            onClick={() => router.back()}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-black/40 hover:text-black transition-all"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" /> Geri Dön
          </button>
          <h1 className="text-4xl font-black uppercase tracking-tighter">Projeyi Düzenle</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-8 py-4 bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
          >
            {deleting ? 'Siliniyor...' : 'Projeyi Sil'}
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-12 py-4 bg-accent text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-black transition-all shadow-xl shadow-accent/20 disabled:opacity-50 flex items-center gap-2"
          >
            <Save className="w-3 h-3" /> {loading ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-12">
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-black/5 space-y-12">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <Type className="w-3 h-3" /> Proje Adı
              </label>
              <input
                type="text"
                placeholder="Proje ismini girin..."
                className="w-full text-4xl font-black uppercase tracking-tighter bg-transparent border-b border-black/5 focus:border-black focus:ring-0 p-0 py-4 placeholder:text-black/5"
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
                placeholder="Proje detaylarını anlatın..."
                rows={10}
                className="w-full text-lg font-medium text-secondary bg-transparent border-none focus:ring-0 p-0 placeholder:text-black/5 resize-none"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          {/* Gallery Management */}
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-black/5 space-y-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-black uppercase tracking-tighter">Proje Galerisi</h3>
                <p className="text-[10px] font-medium text-black/40 uppercase tracking-widest">Detay sayfasında görünecek görseller</p>
              </div>
              <button
                type="button"
                onClick={addGalleryImage}
                className="flex items-center gap-2 px-6 py-3 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-accent transition-all"
              >
                <Plus className="w-3 h-3" /> Görsel Ekle
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {formData.gallery.map((url, idx) => (
                <div key={idx} className="space-y-3 p-6 bg-black/[0.02] rounded-[2rem] border border-black/5 relative group">
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(idx)}
                    className="absolute top-4 right-4 w-8 h-8 bg-white text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white shadow-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="aspect-video relative rounded-xl overflow-hidden bg-black/5 mb-4">
                    {url ? (
                      <img src={url} alt={`Galeri ${idx + 1}`} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-black/20">
                        Görsel URL'si girin
                      </div>
                    )}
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

        {/* Sidebar Settings */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-black/5 space-y-8">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                  <Tag className="w-3 h-3" /> Kategori
                </label>
                <Link href="/admin/projects/categories" className="text-[8px] font-black uppercase text-accent hover:underline">Yönet</Link>
              </div>
              <select
                className="w-full bg-black/5 border-none rounded-2xl px-6 py-4 text-sm font-bold appearance-none focus:ring-2 focus:ring-black transition-all"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>


            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <ImageIcon className="w-3 h-3" /> Kapak Görseli
              </label>
              <input
                type="text"
                placeholder="Görsel URL..."
                className="w-full bg-black/5 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-black transition-all"
                value={formData.image}
                onChange={e => setFormData({ ...formData, image: e.target.value })}
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <Hash className="w-3 h-3" /> Sıralama
              </label>
              <input
                type="number"
                className="w-full bg-black/5 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-black transition-all"
                value={formData.order}
                onChange={e => setFormData({ ...formData, order: e.target.value })}
              />
            </div>
          </div>

          {/* Quick Preview Card */}
          <div className="bg-black rounded-[3rem] p-8 text-white space-y-6">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Önizleme</p>
            <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden bg-white/10">
              {formData.image && <img src={formData.image} className="w-full h-full object-cover" alt="Preview" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">{formData.type || 'KATEGORİ'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
