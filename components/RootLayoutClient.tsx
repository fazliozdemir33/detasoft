'use client';

import React, { createContext, useContext } from 'react';
import { usePathname } from 'next/navigation';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Toaster } from 'sonner';

const SettingsContext = createContext<any>(null);

export const useSettings = () => useContext(SettingsContext);

export default function RootLayoutClient({ 
  children, 
  syne, 
  outfit,
  bodoni,
  settings
}: { 
  children: React.ReactNode;
  syne: string;
  outfit: string;
  bodoni: string;
  settings: any;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <SettingsContext.Provider value={settings}>
      <body className={`${syne} ${outfit} ${bodoni} antialiased selection:bg-black selection:text-white ${isAdmin ? 'cursor-auto' : 'cursor-none'}`}>
        <Toaster 
          position="top-right" 
          richColors 
          theme="light"
          toastOptions={{
            style: {
              borderRadius: '1.5rem',
              padding: '1.25rem',
              border: '1px solid rgba(0,0,0,0.05)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
              fontFamily: 'var(--font-syne)',
              textTransform: 'uppercase',
              fontSize: '10px',
              fontWeight: '900',
              letterSpacing: '0.1em'
            }
          }}
        />
        {!isAdmin && <CustomCursor />}
        {!isAdmin && <Header />}
        {children}
        {!isAdmin && <WhatsAppButton />}
        {!isAdmin && <Footer />}
      </body>
    </SettingsContext.Provider>
  );
}
