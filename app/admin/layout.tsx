'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Settings, 
  LogOut, 
  Globe,
  PlusCircle,
  Bell,
  Mail as MailIcon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useSettings } from '@/components/RootLayoutClient';

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 1 week in ms

function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  const auth = localStorage.getItem('admin_authenticated');
  const loginTime = localStorage.getItem('admin_login_time');
  if (auth !== 'true' || !loginTime) return false;
  // Check if session expired (1 week)
  if (Date.now() - parseInt(loginTime) > SESSION_DURATION) {
    localStorage.removeItem('admin_authenticated');
    localStorage.removeItem('admin_login_time');
    return false;
  }
  return true;
}

const SidebarItem = ({ icon: Icon, label, href, active, onClick }: any) => (
  <Link href={href} onClick={onClick}>
    <motion.div 
      whileHover={{ x: 5 }}
      className={`flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${
        active ? 'bg-black text-white' : 'text-black/40 hover:text-black hover:bg-black/5'
      }`}
    >
      <Icon className={`w-5 h-5 ${active ? 'text-accent' : 'group-hover:text-accent'}`} />
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      {active && (
        <motion.div 
          layoutId="active-pill"
          className="ml-auto w-1.5 h-1.5 bg-accent rounded-full"
        />
      )}
    </motion.div>
  </Link>
);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const settings = useSettings();
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (isLoginPage) {
      setChecked(true);
      return;
    }
    if (isAuthenticated()) {
      setAuthed(true);
    } else {
      router.replace('/admin/login');
    }
    setChecked(true);
  }, [pathname, isLoginPage, router]);

  // Login page — render directly
  if (isLoginPage) return <>{children}</>;

  // Still checking auth
  if (!checked || !authed) {
    return (
      <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center">
        <div className="animate-pulse text-black/30 text-sm font-bold uppercase tracking-widest">
          Doğrulanıyor...
        </div>
      </div>
    );
  }

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem('admin_authenticated');
    localStorage.removeItem('admin_login_time');
    router.replace('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-[#FDFDFD] text-black selection:bg-accent selection:text-white">
      
      {/* Sidebar */}
      <aside className="w-80 border-r border-black/5 p-8 flex flex-col sticky top-0 h-screen">
        <div className="mb-16">
          <Link href="/" className="flex flex-col group">
            <span className="text-2xl font-black tracking-tighter leading-none group-hover:text-accent transition-colors">
              {(settings?.siteTitle || "DETASOFT").toUpperCase()}
            </span>
            <span className="text-[8px] tracking-[0.4em] font-black uppercase mt-1 opacity-40">
              Intelligence
            </span>
          </Link>
        </div>

        <nav className="space-y-2 flex-grow">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Genel Bakış" 
            href="/admin" 
            active={pathname === '/admin'} 
          />
          <SidebarItem 
            icon={FileText} 
            label="Günlük / Blog" 
            href="/admin/posts" 
            active={pathname === '/admin/posts'} 
          />
          <SidebarItem 
            icon={Briefcase} 
            label="Projeler" 
            href="/admin/projects" 
            active={pathname === '/admin/projects'} 
          />
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Hizmetler" 
            href="/admin/services" 
            active={pathname === '/admin/services'} 
          />
          <SidebarItem 
            icon={MailIcon} 
            label="Gelen Mesajlar" 
            href="/admin/messages" 
            active={pathname === '/admin/messages'} 
          />
          <SidebarItem 
            icon={Settings} 
            label="Site Ayarları" 
            href="/admin/settings" 
            active={pathname === '/admin/settings'} 
          />
        </nav>

        <div className="pt-8 border-t border-black/5 space-y-4">
          <div className="flex items-center gap-4 px-6">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-black">
              F
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest">Fazli Ozdemir</p>
              <p className="text-[8px] font-bold opacity-30">ADMINISTRATOR</p>
            </div>
          </div>
          <SidebarItem icon={LogOut} label="Çıkış Yap" href="#" onClick={handleLogout} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-12">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-[10px] font-black tracking-[0.5em] text-black/30 uppercase mb-2">SİSTEM DURUMU</h2>
            <p className="text-2xl font-black uppercase tracking-tighter">Kontrol Merkezi</p>
          </div>
          <div className="flex items-center gap-6">
            <button className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-all relative">
              <Bell className="w-5 h-5" />
              <div className="absolute top-3 right-3 w-2 h-2 bg-accent rounded-full border-2 border-white" />
            </button>
            <Link href="/admin/new">
              <button className="bg-black text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-4 hover:bg-accent transition-all">
                <PlusCircle className="w-4 h-4" /> Yeni Kayıt Oluştur
              </button>
            </Link>
          </div>
        </header>

        <div className="noise-subtle">
          {children}
        </div>
      </main>
    </div>
  );
}
