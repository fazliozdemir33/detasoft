'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  PlusCircle, 
  Search, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Eye,
  Calendar
} from 'lucide-react';
import Link from 'next/link';

export default function AdminPosts() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bu yazıyı silmek istediğinizden emin misiniz?')) return;
    
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setPosts(posts.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Günlük Yazıları</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/30 mt-2">MySQL'de {posts.length} kayıt yönetiliyor</p>
        </div>
        <Link href="/admin/posts/new">
          <button className="bg-accent text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-black transition-all">
            <PlusCircle className="w-4 h-4" /> Yeni Yazı
          </button>
        </Link>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-black/5 flex items-center gap-4 shadow-sm">
        <Search className="w-5 h-5 text-black/20 ml-2" />
        <input 
          type="text" 
          placeholder="ARŞİVLERDE ARA..." 
          className="bg-transparent flex-grow text-xs font-black uppercase tracking-widest focus:outline-none placeholder:text-black/10"
        />
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-[2.5rem] border border-black/5 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-black/5 bg-black/[0.02]">
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-black/40">Yazı</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-black/40">Kategori</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-black/40">Durum</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-black/40">Tarih</th>
              <th className="px-8 py-6 text-right text-[10px] font-black uppercase tracking-widest text-black/40">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {loading ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={5} className="px-8 py-8">
                    <div className="h-12 bg-black/5 rounded-xl w-full" />
                  </td>
                </tr>
              ))
            ) : Array.isArray(posts) && posts.length > 0 ? (
              posts.map((post) => (
                <tr key={post.id} className="group hover:bg-black/[0.01] transition-colors">
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-12 rounded-xl overflow-hidden relative flex-shrink-0 grayscale group-hover:grayscale-0 transition-all">
                        <img src={post.image} className="object-cover w-full h-full" alt="" />
                      </div>
                      <div>
                        <p className="text-sm font-black uppercase tracking-tight mb-1">{post.title}</p>
                        <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest">{post.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-8">
                    <span className="px-4 py-1.5 bg-accent/10 text-accent rounded-full text-[9px] font-black uppercase tracking-widest">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${post.published ? 'bg-green-500' : 'bg-yellow-500'}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        {post.published ? 'Yayında' : 'Taslak'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-8 text-[10px] font-black uppercase text-black/30 tracking-widest">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-8 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link 
                        href={`/blog/${post.slug}`}
                        className="p-3 rounded-xl hover:bg-black hover:text-white transition-all"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link 
                        href={`/admin/posts/${post.id}`}
                        className="p-3 rounded-xl hover:bg-black hover:text-white transition-all"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => handleDelete(post.id)}
                        className="p-3 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center gap-4 text-black/20">
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-current flex items-center justify-center">
                      <span className="text-xl font-black">!</span>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest">Veritabanında kayıtlı yazı bulunamadı.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {!loading && Array.isArray(posts) && posts.length === 0 && (
          <div className="py-32 text-center">
            <div className="w-20 h-20 bg-black/5 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <FileText className="w-10 h-10 text-black/10" />
            </div>
            <p className="text-sm font-black uppercase tracking-widest text-black/30">No transmissions discovered in MySQL</p>
          </div>
        )}
      </div>
    </div>
  );
}
