'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Eye, 
  MessageSquare, 
  TrendingUp,
  ArrowUpRight,
  FileText,
  Briefcase,
  Layers,
  Clock,
  Settings as SettingsIcon,
  MessageCircle
} from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color = 'text-accent' }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.03)]"
  >
    <div className="flex justify-between items-start mb-8">
      <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center">
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
    </div>
    <h3 className="text-[10px] font-black tracking-widest text-black/30 uppercase mb-2">{label}</h3>
    <p className="text-4xl font-black tracking-tighter">{value}</p>
  </motion.div>
);

const ActivityItem = ({ title, time, type }: any) => {
  const getIcon = () => {
    switch(type) {
      case 'PROJECT': return <Briefcase className="w-5 h-5" />;
      case 'POST': return <FileText className="w-5 h-5" />;
      case 'MESSAGE': return <MessageCircle className="w-5 h-5" />;
      default: return <SettingsIcon className="w-5 h-5" />;
    }
  };

  const getColor = () => {
    switch(type) {
      case 'PROJECT': return 'bg-purple-50 text-purple-500';
      case 'POST': return 'bg-blue-50 text-blue-500';
      case 'MESSAGE': return 'bg-orange-50 text-orange-500';
      default: return 'bg-gray-50 text-gray-500';
    }
  };

  return (
    <div className="flex items-center justify-between py-6 border-b border-black/5 last:border-none group cursor-pointer">
      <div className="flex items-center gap-6">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getColor()}`}>
          {getIcon()}
        </div>
        <div>
          <p className="text-sm font-black uppercase tracking-tight group-hover:text-accent transition-colors">{title}</p>
          <p className="text-[10px] font-bold text-black/30 uppercase tracking-widest">
            {new Date(time).toLocaleString('tr-TR')}
          </p>
        </div>
      </div>
      <ArrowUpRight className="w-5 h-5 text-black/10 group-hover:text-black transition-colors" />
    </div>
  );
};

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    fetchHealth();
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHealth = async () => {
    try {
      const res = await fetch('/api/admin/health');
      const json = await res.json();
      setHealth(json);
    } catch (error) {
      setHealth({ status: 'ERROR' });
    }
  };

  if (loading) return <div className="py-20 text-center opacity-20 uppercase text-[10px] font-black tracking-[0.5em]">Veriler Senkronize Ediliyor...</div>;

  return (
    <div className="space-y-12">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <StatCard label="Yayındaki Projeler" value={data?.stats?.projects || 0} icon={Briefcase} />
        <StatCard label="Günlük Yazıları" value={data?.stats?.posts || 0} icon={FileText} />
        <StatCard label="Aktif Hizmetler" value={data?.stats?.services || 0} icon={Layers} color="text-blue-500" />
        <StatCard label="Yeni Mesajlar" value={data?.stats?.unreadMessages || 0} icon={MessageSquare} color="text-orange-500" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Recent Activity */}
        <div className="col-span-12 md:col-span-8 bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-black/30">Sistem Aktiviteleri</h3>
            <button className="text-[10px] font-black uppercase tracking-widest hover:text-accent transition-colors">Tümünü Gör</button>
          </div>
          <div className="space-y-2">
            {data?.activities?.length > 0 ? (
              data.activities.map((act: any) => (
                <ActivityItem key={act.id} title={act.action} time={act.createdAt} type={act.type} />
              ))
            ) : (
              <div className="py-10 text-center opacity-10 uppercase text-[10px] font-black">Henüz aktivite kaydedilmedi</div>
            )}
          </div>
        </div>

        {/* Latest Messages Quick View */}
        <div className="col-span-12 md:col-span-4 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-sm">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-black/30 mb-8">Son Mesajlar</h4>
            <div className="space-y-6">
              {data?.latestMessages?.length > 0 ? (
                data.latestMessages.map((msg: any) => (
                  <div key={msg.id} className="flex flex-col gap-1 border-b border-black/5 pb-4 last:border-none">
                    <p className="text-xs font-black uppercase tracking-tight">{msg.name}</p>
                    <p className="text-[9px] font-bold text-accent uppercase tracking-widest truncate">{msg.email}</p>
                    <p className="text-[10px] text-black/40 line-clamp-1 italic mt-1">"{msg.message}"</p>
                  </div>
                ))
              ) : (
                <p className="text-[10px] font-black opacity-10 uppercase text-center py-4">Mesaj bulunamadı</p>
              )}
            </div>
            <button className="w-full mt-8 py-4 border border-black/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Tümünü Oku
            </button>
          </div>

          <div className="bg-black text-white p-10 rounded-[2.5rem] relative overflow-hidden group">
            <h4 className="text-2xl font-black uppercase tracking-tighter leading-tight mb-4 relative z-10">
              Sistem <br /> Durumu
            </h4>
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full animate-pulse ${health?.status === 'HEALTHY' ? 'bg-green-500' : 'bg-red-500'}`} />
                <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">
                  {health?.status === 'HEALTHY' ? 'KÜRESEL ERİŞİM AKTİF' : 'BAĞLANTI SORUNU'}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl">
                  <span className="text-[8px] font-black opacity-30 uppercase block mb-1">Veritabanı</span>
                  <span className="text-xs font-black text-accent">{health?.dbLatency || '--ms'}</span>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl">
                  <span className="text-[8px] font-black opacity-30 uppercase block mb-1">Toplam (Ping)</span>
                  <span className="text-xs font-black text-white/60">{health?.totalLatency || '--ms'}</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700" />
          </div>
        </div>

      </div>
    </div>
  );
}
