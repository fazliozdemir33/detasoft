'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Mail, Phone, MapPin, Search, Share2, Plus, X, Zap, Lock } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [marqueeItems, setMarqueeItems] = useState<string[]>(['Modern Mühendislik', 'Mükemmel Hassasiyet']);
  const [settings, setSettings] = useState({
    siteTitle: '',
    siteDescription: '',
    phone: '',
    email: '',
    address: '',
    instagram: '',
    linkedin: '',
    twitter: '',
    github: '',
    marqueeText: ''
  });

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setSettings(data);
          if (data.marqueeText) {
            try {
              const items = JSON.parse(data.marqueeText);
              if (Array.isArray(items)) setMarqueeItems(items);
            } catch (e) {
              console.error("Marquee parse error", e);
            }
          }
        }
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const body = {
        ...settings,
        marqueeText: JSON.stringify(marqueeItems)
      };

      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      
      if (res.ok) {
        toast.success('Ayarlar başarıyla güncellendi');
      } else {
        toast.error('Ayarlar güncellenirken bir hata oluştu');
      }
    } catch (error) {
      toast.error('Bir hata oluştu');
    } finally {
      setSaving(false);
    }
  };

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [changingPass, setChangingPass] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      toast.error('Yeni şifreler eşleşmiyor');
      return;
    }
    
    setChangingPass(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwords.current,
          newPassword: passwords.new,
          email: 'admin@detasoft.com.tr' // Or settings.email if it matches the admin email
        })
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Şifre başarıyla güncellendi');
        setPasswords({ current: '', new: '', confirm: '' });
      } else {
        toast.error(data.error || 'Şifre güncellenirken bir hata oluştu');
      }
    } catch (error) {
      toast.error('Bir hata oluştu');
    } finally {
      setChangingPass(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Site Identity */}
        <section className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Site Kimliği</h3>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Site Başlığı</label>
              <input 
                type="text"
                value={settings.siteTitle || ''}
                onChange={e => setSettings({...settings, siteTitle: e.target.value})}
                className="w-full px-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                placeholder="Örn: DetaSoft"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Site Açıklaması (SEO)</label>
              <textarea 
                value={settings.siteDescription || ''}
                onChange={e => setSettings({...settings, siteDescription: e.target.value})}
                className="w-full px-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold min-h-[100px]"
                placeholder="Site meta açıklaması..."
              />
            </div>
          </div>
        </section>

        {/* Marquee Text */}
        <section className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Ana Sayfa Kayan Yazı</h3>
            </div>
            <button 
              type="button"
              onClick={() => setMarqueeItems([...marqueeItems, ''])}
              className="px-4 py-2 bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-accent transition-all"
            >
              <Plus className="w-3 h-3" /> Ekle
            </button>
          </div>

          <div className="space-y-4">
            {marqueeItems.map((item, index) => (
              <div key={index} className="flex gap-4 items-center">
                <div className="flex-grow space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Yazı {index + 1}</label>
                  <input 
                    type="text"
                    value={item}
                    onChange={e => {
                      const newItems = [...marqueeItems];
                      newItems[index] = e.target.value;
                      setMarqueeItems(newItems);
                    }}
                    className="w-full px-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                    placeholder="Metin girin..."
                  />
                </div>
                <button 
                  type="button"
                  onClick={() => setMarqueeItems(marqueeItems.filter((_, i) => i !== index))}
                  className="mt-6 p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))}
            {marqueeItems.length === 0 && (
              <div className="py-10 text-center border-2 border-dashed border-black/5 rounded-[2rem] text-black/20 text-xs font-bold uppercase tracking-widest">
                Henüz yazı eklenmedi
              </div>
            )}
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">İletişim Bilgileri</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">E-Posta</label>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20" />
                <input 
                  type="email"
                  value={settings.email || ''}
                  onChange={e => setSettings({...settings, email: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Telefon</label>
              <div className="relative">
                <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-black/20" />
                <input 
                  type="text"
                  value={settings.phone || ''}
                  onChange={e => setSettings({...settings, phone: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                />
              </div>
            </div>
            <div className="col-span-full space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Adres</label>
              <div className="relative">
                <MapPin className="absolute left-6 top-6 w-4 h-4 text-black/20" />
                <textarea 
                  value={settings.address || ''}
                  onChange={e => setSettings({...settings, address: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold min-h-[80px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Share2 className="w-5 h-5" />
            </div>
            <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Sosyal Medya</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Instagram</label>
              <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-black/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </div>
                <input 
                  type="text"
                  value={settings.instagram || ''}
                  onChange={e => setSettings({...settings, instagram: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                  placeholder="URL..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Linkedin</label>
              <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-black/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </div>
                <input 
                  type="text"
                  value={settings.linkedin || ''}
                  onChange={e => setSettings({...settings, linkedin: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                  placeholder="URL..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Twitter</label>
              <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-black/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                </div>
                <input 
                  type="text"
                  value={settings.twitter || ''}
                  onChange={e => setSettings({...settings, twitter: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                  placeholder="URL..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Github</label>
              <div className="relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-black/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </div>
                <input 
                  type="text"
                  value={settings.github || ''}
                  onChange={e => setSettings({...settings, github: e.target.value})}
                  className="w-full pl-14 pr-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                  placeholder="URL..."
                />
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-end">
          <button 
            type="submit"
            disabled={saving}
            className="bg-black text-white px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-accent transition-all disabled:opacity-50"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Ayarları Kaydet
          </button>
        </div>
      </form>

      {/* Password Change Section */}
      <form onSubmit={handlePasswordChange} className="space-y-8 border-t border-black/5 pt-12">
        <section className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Güvenlik Ayarları</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Mevcut Şifre</label>
              <input 
                type="password"
                required
                value={passwords.current}
                onChange={e => setPasswords({...passwords, current: e.target.value})}
                className="w-full px-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                placeholder="••••••••"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Yeni Şifre</label>
              <input 
                type="password"
                required
                value={passwords.new}
                onChange={e => setPasswords({...passwords, new: e.target.value})}
                className="w-full px-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                placeholder="••••••••"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-4">Yeni Şifre (Tekrar)</label>
              <input 
                type="password"
                required
                value={passwords.confirm}
                onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                className="w-full px-8 py-4 bg-black/5 rounded-2xl border-none focus:ring-2 focus:ring-accent transition-all font-bold"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="submit"
              disabled={changingPass}
              className="bg-black text-white px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-red-600 transition-all disabled:opacity-50"
            >
              {changingPass ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              Şifreyi Güncelle
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
