'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/components/navigation/CustomCursor';

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center pt-32">
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase animate-pulse">
          INITIALIZING CONNECTION...
        </span>
      </div>
    );
  }

  const navItems = [
    { label: 'YOUR FREQUENCY', href: '/account' },
    { label: 'FAVOURITES', href: '/account/favourites' },
    { label: 'COLLECTIONS', href: '/account/collections' }
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-32 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 md:border-r border-white/10 px-6 md:px-12 flex flex-col gap-12 md:h-[calc(100vh-8rem)] md:sticky md:top-32 mb-12 md:mb-0">
        <div className="flex flex-col gap-2">
          <div className="w-8 h-8 rounded-full border border-brand-purple flex items-center justify-center mb-6">
            <span className="font-mono text-xs text-brand-purple">{user.displayName.charAt(0).toUpperCase()}</span>
          </div>
          <span className="font-display font-bold text-2xl uppercase">{user.displayName}</span>
          <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
            {user.membership.tier} STATUS
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {navItems.map(item => (
            <Link 
              key={item.href}
              href={item.href}
              className={cn(
                "font-mono text-[10px] tracking-widest uppercase transition-colors",
                pathname === item.href ? "text-brand-purple font-bold" : "text-brand-muted hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
          
          <Link 
            href="/membership"
            className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-white transition-colors mt-8"
          >
            MEMBERSHIP OPTIONS ↗
          </Link>
        </div>

        <button 
          onClick={() => {
            logout();
            router.push('/');
          }}
          className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-red-400 transition-colors mt-auto text-left"
        >
          DISCONNECT
        </button>
      </nav>

      {/* Content */}
      <div className="flex-1 px-6 md:px-12">
        {children}
      </div>

    </main>
  );
}
