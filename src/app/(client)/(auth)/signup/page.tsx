'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SignalField from '@/components/motion/SignalField';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const { signup } = useAuth();
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setStatus('loading');
    try {
      await signup(email, name);
      router.push('/account');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center relative overflow-hidden px-6 pt-32 pb-12">
      {/* The O Motif Background — purple light shifts subtly with the pointer */}
      <SignalField as="div" strength={0.4} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] max-w-[800px] max-h-[800px] border-[1px] border-white/5 rounded-full z-0 flex items-center justify-center">
        <div className="w-[80%] h-[80%] border-[1px] border-white/10 rounded-full flex items-center justify-center">
          <div className="w-[60%] h-[60%] border-[1px] border-brand-purple/20 rounded-full shadow-[0_0_100px_rgba(168,85,247,0.1)]" />
        </div>
      </SignalField>

      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        <span className="font-mono text-[10px] tracking-widest text-brand-purple uppercase mb-8 block text-center">
          CREATE ACCOUNT
        </span>

        <h1 className="font-display font-bold text-[clamp(3rem,8vw,6rem)] leading-[0.85] tracking-tighter uppercase text-center mb-16">
          JOIN THE<br/>FREQUENCY.
        </h1>

        <form onSubmit={handleSignup} className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-mono text-[10px] tracking-widest uppercase text-brand-muted ml-4">
              DISPLAY NAME
            </label>
            <input 
              id="name"
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. SELECTOR01"
              className="bg-transparent border-b border-white/20 px-4 py-4 font-mono text-sm uppercase focus:outline-none focus:border-brand-purple transition-colors placeholder:text-white/20 rounded-none w-full"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-mono text-[10px] tracking-widest uppercase text-brand-muted ml-4">
              EMAIL ADDRESS
            </label>
            <input 
              id="email"
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="bg-transparent border-b border-white/20 px-4 py-4 font-mono text-sm uppercase focus:outline-none focus:border-brand-purple transition-colors placeholder:text-white/20 rounded-none w-full"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-mono text-[10px] tracking-widest uppercase text-brand-muted ml-4">
              PASSWORD
            </label>
            <input 
              id="password"
              type="password" 
              placeholder="••••••••"
              className="bg-transparent border-b border-white/20 px-4 py-4 font-mono text-sm uppercase focus:outline-none focus:border-brand-purple transition-colors placeholder:text-white/20 rounded-none w-full"
            />
          </div>

          <button 
            type="submit" 
            disabled={status === 'loading'}
            className="mt-8 group relative flex items-center justify-center font-mono text-[10px] tracking-widest uppercase transition-colors overflow-hidden border border-white/20 px-6 py-4 hover:border-brand-purple w-full disabled:opacity-50"
            data-cursor="CLICK"
          >
            <span className="relative z-10 text-white group-hover:text-black transition-colors duration-300">
              {status === 'loading' ? 'CREATING...' : 'ESTABLISH CONNECTION'}
            </span>
            <span className="absolute inset-0 bg-brand-purple translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
          </button>
        </form>

        <div className="mt-12 text-center">
          <Link href="/login" className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-white transition-colors" data-cursor="CLICK">
            ALREADY TUNED IN? SIGN IN ↗
          </Link>
        </div>
      </div>
    </main>
  );
}
