'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Trash2, Eye, Archive, CheckCircle, Clock, Phone } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string;
  services: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/admin/messages');
      const data = await res.json();
      if (Array.isArray(data)) {
        setMessages(data);
      } else {
        setMessages([]);
        if (data.error) toast.error(data.error);
      }
    } catch (error) {
      toast.error('Mesajlar yüklenemedi');
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/admin/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      if (res.ok) {
        toast.success('Mesaj durumu güncellendi');
        fetchMessages();
        if (selectedMessage?.id === id) {
          setSelectedMessage(prev => prev ? { ...prev, status } : null);
        }
      }
    } catch (error) {
      toast.error('Hata oluştu');
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Bu mesajı silmek istediğinize emin misiniz?')) return;
    try {
      const res = await fetch(`/api/admin/messages?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Mesaj silindi');
        setSelectedMessage(null);
        fetchMessages();
      }
    } catch (error) {
      toast.error('Hata oluştu');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'UNREAD': return <Clock className="w-4 h-4 text-accent" />;
      case 'READ': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'ARCHIVED': return <Archive className="w-4 h-4 text-gray-400" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-12 gap-8">
        {/* Messages List */}
        <div className="col-span-12 lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm">
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-6">Gelen Kutusu</h3>
            <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              {loading ? (
                <div className="py-20 text-center opacity-20 uppercase text-[10px] font-black">Yükleniyor...</div>
              ) : messages.length === 0 ? (
                <div className="py-20 text-center opacity-20 uppercase text-[10px] font-black">Mesaj bulunamadı</div>
              ) : (
                messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    onClick={() => {
                      setSelectedMessage(msg);
                      if (msg.status === 'UNREAD') updateStatus(msg.id, 'READ');
                    }}
                    whileHover={{ x: 4 }}
                    className={`p-6 rounded-2xl cursor-pointer transition-all border ${
                      selectedMessage?.id === msg.id 
                        ? 'bg-black text-white border-black shadow-xl scale-[1.02]' 
                        : msg.status === 'UNREAD' 
                          ? 'bg-accent/5 border-accent/20' 
                          : 'bg-white border-black/5 hover:border-black/20'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${selectedMessage?.id === msg.id ? 'text-accent' : 'text-black/40'}`}>
                        {new Date(msg.createdAt).toLocaleDateString('tr-TR')}
                      </span>
                      {getStatusIcon(msg.status)}
                    </div>
                    <p className="font-black uppercase tracking-tighter truncate">{msg.name}</p>
                    <p className={`text-[10px] truncate opacity-40 font-bold uppercase tracking-widest`}>{msg.email}</p>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Message Content */}
        <div className="col-span-12 lg:col-span-7">
          <AnimatePresence mode="wait">
            {selectedMessage ? (
              <motion.div
                key={selectedMessage.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[2.5rem] p-12 border border-black/5 shadow-sm min-h-[60vh] flex flex-col"
              >
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">{selectedMessage.name}</h2>
                    <div className="flex gap-4">
                      <p className="text-accent font-bold uppercase tracking-widest text-[12px]">{selectedMessage.email}</p>
                      {selectedMessage.phone && (
                        <p className="text-black/40 font-bold uppercase tracking-widest text-[12px]">| {selectedMessage.phone}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => updateStatus(selectedMessage.id, 'ARCHIVED')}
                      className="p-4 rounded-2xl border border-black/5 hover:bg-black hover:text-white transition-all group"
                      title="Arşivle"
                    >
                      <Archive className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </button>
                    <button 
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="p-4 rounded-2xl border border-black/5 hover:bg-red-500 hover:text-white transition-all group"
                      title="Sil"
                    >
                      <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>

                <div className="space-y-12 flex-grow">
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-black/30 mb-4">Talep Edilen Hizmetler</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedMessage.services.split(',').map((s, i) => (
                        <span key={i} className="px-4 py-2 bg-black/5 rounded-full text-[10px] font-black uppercase tracking-widest">
                          {s.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-black/30 mb-4">Mesaj İçeriği</h4>
                    <div className="text-xl font-medium leading-relaxed text-secondary whitespace-pre-wrap">
                      {selectedMessage.message}
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-black/5 flex justify-between items-center">
                   <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest opacity-40">
                     <Clock className="w-4 h-4" />
                     {new Date(selectedMessage.createdAt).toLocaleString('tr-TR')}
                   </div>
                   <a 
                    href={`mailto:${selectedMessage.email}`}
                    className="bg-black text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-accent transition-all"
                   >
                     Yanıtla
                   </a>
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[60vh] bg-black/5 rounded-[2.5rem] border-2 border-dashed border-black/5 flex flex-col items-center justify-center text-center p-20">
                <Mail className="w-16 h-16 opacity-5 mb-8" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] opacity-20">Görüntülemek için bir mesaj seçin</h3>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
