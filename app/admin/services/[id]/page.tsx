'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Save, 
  Type,
  Layout,
  Hash,
  Monitor,
  Cpu,
  Fingerprint,
  Globe,
  Trash2
} from 'lucide-react';
import Link from 'next/link';

const Icons = [
  { name: 'Monitor', icon: Monitor },
  { name: 'Cpu', icon: Cpu },
  { name: 'Fingerprint', icon: Fingerprint },
  { name: 'Globe', icon: Globe }
];

export default function EditService({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'Monitor',
    order: '0'
  });

  useEffect(() => {
    if (!id) return;
    
    fetch(`/api/admin/services/${id}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setFormData({
            title: data.title || '',
            description: data.description || '',
            icon: data.icon || 'Monitor',
            order: data.order?.toString() || '0'
          });
        }
        setFetching(false);
      })
      .catch(err => {
        console.error(err);
        setFetching(false);
      });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/services');
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Bu hizmeti silmek istediğinize emin misiniz?')) return;
    
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/services/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        router.push('/admin/services');
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  if (fetching) return <div className="p-20 text-center animate-pulse uppercase font-black tracking-widest text-black/20">Yükleniyor...</div>;

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <Link 
          href="/admin/services"
          className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-black/30 hover:text-black transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Geri Dön
        </Link>
        <div className="flex gap-4">
          <button
            onClick={handleDelete}
            disabled={deleting || loading}
            className="bg-red-50 text-red-500 px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" /> {deleting ? 'SİLİNİYOR...' : 'SİL'}
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || deleting}
            className="bg-black text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-accent transition-all disabled:opacity-50 shadow-xl shadow-black/10"
          >
            <Save className="w-4 h-4" /> {loading ? 'KAYDEDİLİYOR...' : 'DEĞİŞİKLİKLERİ KAYDET'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-12 lg:col-span-8 space-y-12">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
              <Type className="w-3 h-3" /> Hizmet Başlığı
            </label>
            <input
              type="text"
              placeholder="Örn: Kurumsal Kimlik"
              className="w-full text-5xl font-black uppercase tracking-tighter bg-transparent border-none focus:ring-0 p-0 placeholder:text-black/5"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
              <Layout className="w-3 h-3" /> Açıklama
            </label>
            <textarea
              placeholder="Hizmet detaylarını buraya yazın..."
              rows={8}
              className="w-full text-xl font-medium bg-black/5 rounded-[2rem] p-10 focus:ring-1 focus:ring-black outline-none transition-all resize-none leading-relaxed"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] border border-black/5 space-y-10">
            <div className="space-y-6">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                İkon Seçimi
              </label>
              <div className="grid grid-cols-2 gap-4">
                {Icons.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setFormData({ ...formData, icon: item.name })}
                      className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${formData.icon === item.name ? 'bg-black text-white border-black' : 'border-black/5 hover:border-black/20'}`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="text-[8px] font-bold uppercase tracking-widest">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-black/5">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                <Hash className="w-3 h-3" /> Görüntüleme Sırası
              </label>
              <input
                type="number"
                className="w-full bg-black/5 rounded-2xl px-8 py-6 text-sm font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-black transition-all"
                value={formData.order}
                onChange={e => setFormData({ ...formData, order: e.target.value })}
              />
              <p className="text-[9px] text-black/20 font-medium px-2 italic">
                * Daha küçük sayılar listede önce görünür.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
