'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('admin_authenticated', 'true');
        localStorage.setItem('admin_login_time', Date.now().toString());
        window.location.href = '/admin';
      } else {
        setError(data.error || "Giriş başarısız.");
        setLoading(false);
      }
    } catch (err) {
      setError("Bir hata oluştu. Lütfen tekrar deneyin.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 selection:bg-accent selection:text-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-12 rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] border border-black/5 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="mb-12 text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <ShieldCheck className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-2">Intelligence Login</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/30">DetaSoft Studio OS</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            {error && (
              <div className="p-4 rounded-xl bg-red-50 text-red-500 text-sm font-bold text-center border border-red-100">
                {error}
              </div>
            )}

            <div className="space-y-2 group">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block group-focus-within:text-accent transition-colors">Access Identifier</label>
              <div className="relative">
                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-black/10" />
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@detasoft.com.tr" 
                  className="w-full bg-transparent border-b-2 border-black/5 py-4 pl-10 text-lg font-bold focus:outline-none focus:border-accent transition-all"
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="text-[10px] font-black tracking-widest text-black/30 uppercase block group-focus-within:text-accent transition-colors">Security Key</label>
              <div className="relative">
                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-black/10" />
                <input 
                  required
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-transparent border-b-2 border-black/5 py-4 pl-10 text-lg font-bold focus:outline-none focus:border-accent transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-6 rounded-2xl bg-black text-white font-black uppercase tracking-widest hover:bg-accent transition-all flex items-center justify-center gap-4 group"
            >
              {loading ? "Authenticating..." : (
                <>
                  Enter Dashboard <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
          </form>

          <Link href="/" className="mt-12 block text-center text-[10px] font-black uppercase tracking-widest text-black/20 hover:text-black transition-colors">
            Return to Public Sector
          </Link>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/5 blur-[100px] rounded-full -z-10" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/5 blur-[100px] rounded-full -z-10" />
      </motion.div>
    </div>
  );
}
