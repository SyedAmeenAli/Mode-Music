'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { submitMixSubmission } from '@/lib/submissions';
import { useAuth } from '@/lib/auth/AuthContext';
import { cn } from '@/components/navigation/CustomCursor';
import gsap from 'gsap';
import { City, Genre } from '@/types/broadcast';

interface Props {
  genres: Genre[];
  cities: City[];
}

export default function SubmitMixClient({ genres, cities }: Props) {
  const router = useRouter();
  const { user } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    artistName: '',
    city: '',
    mixUrl: '',
    genreIds: [] as string[],
    instagram: '',
    soundcloud: '',
  });

  // Prefill from auth
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: prev.name || user.displayName || '',
        email: prev.email || user.email || ''
      }));
    }
  }, [user]);

  // Visual interaction
  useEffect(() => {
    gsap.fromTo('.reveal-row', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out' }
    );
  }, []);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const parent = e.target.closest('.input-row');
    if (parent) {
      gsap.to(parent.querySelector('.focus-line'), { scaleX: 1, duration: 0.4, ease: 'power2.out' });
      gsap.to(parent.querySelector('.helper-text'), { opacity: 1, y: 0, duration: 0.3 });
      // Local signal field wakes — the field is centered (not pointer-driven,
      // this is a discrete focus event) since there's no meaningful pointer
      // position for a keyboard-focused field.
      (parent as HTMLElement).style.setProperty('--signal-x', '50%');
      (parent as HTMLElement).style.setProperty('--signal-y', '100%');
      parent.classList.add('is-active');
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const parent = e.target.closest('.input-row');
    if (parent) {
      gsap.to(parent.querySelector('.focus-line'), { scaleX: 0, duration: 0.4, ease: 'power2.out' });
      gsap.to(parent.querySelector('.helper-text'), { opacity: 0, y: -5, duration: 0.3 });
      parent.classList.remove('is-active');
    }
  };

  const toggleGenre = (id: string) => {
    setFormData(prev => {
      const exists = prev.genreIds.includes(id);
      if (exists) return { ...prev, genreIds: prev.genreIds.filter(g => g !== id) };
      if (prev.genreIds.length >= 3) return prev; // max 3
      return { ...prev, genreIds: [...prev.genreIds, id] };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await submitMixSubmission(formData);
      if (res.success) {
        // Animate the 'O' motif before routing
        gsap.to('.motif-o', { scale: 0, opacity: 0, duration: 0.6, ease: 'power3.in' });
        setTimeout(() => router.push('/submit/success'), 600);
      } else {
        setError(res.error || 'Submission failed.');
        setIsSubmitting(false);
      }
    } catch (err) {
      setError('An unexpected error occurred.');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 pb-32 relative overflow-hidden">
      
      {/* Background Motif */}
      <div className="motif-o absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] border-[1px] border-white/5 rounded-full pointer-events-none z-0" />
      <div className="motif-o absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] border-[1px] border-brand-purple/5 rounded-full pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-24 reveal-row">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 bg-brand-purple" />
            <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
              OPEN CALL
            </span>
          </div>
          <h1 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-[0.8] tracking-tighter uppercase mb-8 mix-blend-difference">
            GET<br />ON THE<br />DECKS.
          </h1>
          <div className="flex flex-col gap-2 font-mono text-xs tracking-widest text-brand-muted uppercase max-w-sm">
            <span>SEND US A MIX.</span>
            <span>NO PROMISES. NO SHORTCUTS.</span>
            <span>JUST THE SOUND.</span>
            <span className="text-brand-purple mt-4">SUBMISSIONS ARE REVIEWED BY THE PROGRAMMING TEAM. NOT EVERY MIX WILL BE SELECTED.</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-16 md:gap-24">
          
          {error && (
            <div className="font-mono text-xs tracking-widest uppercase text-red-500 bg-red-900/20 p-4 border border-red-500/50 reveal-row">
              {error}
            </div>
          )}

          <div className="input-row signal-field reveal-row relative flex flex-col">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
              01 / WHO ARE YOU?
            </label>
            <input 
              required
              type="text"
              placeholder="YOUR NAME"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="bg-transparent font-display text-4xl md:text-5xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
            />
            <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
            <span className="helper-text font-mono text-[10px] tracking-widest uppercase text-brand-purple mt-2 opacity-0 -translate-y-2 absolute -bottom-6 left-0">REQUIRED</span>
          </div>

          <div className="input-row signal-field reveal-row relative flex flex-col">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
              02 / HOW DO WE REACH YOU?
            </label>
            <input 
              required
              type="email"
              placeholder="EMAIL ADDRESS"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="bg-transparent font-display text-4xl md:text-5xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
            />
            <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
            <span className="helper-text font-mono text-[10px] tracking-widest uppercase text-brand-purple mt-2 opacity-0 -translate-y-2 absolute -bottom-6 left-0">REQUIRED</span>
          </div>

          <div className="input-row signal-field reveal-row relative flex flex-col">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
              03 / ALIAS (OPTIONAL)
            </label>
            <input 
              type="text"
              placeholder="ARTIST NAME"
              value={formData.artistName}
              onChange={e => setFormData({...formData, artistName: e.target.value})}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="bg-transparent font-display text-4xl md:text-5xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
            />
            <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
          </div>

          <div className="input-row signal-field reveal-row relative flex flex-col">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
              04 / WHERE ARE YOU FROM?
            </label>
            <select 
              required
              value={formData.city}
              onChange={e => setFormData({...formData, city: e.target.value})}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="bg-transparent font-display text-4xl md:text-5xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 text-white focus:text-brand-purple transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled className="bg-black text-white/20">SELECT LOCATION</option>
              {cities.map(c => (
                <option key={c.id} value={c.name} className="bg-black text-white">{c.name}</option>
              ))}
              <option value="OTHER" className="bg-black text-white">OTHER / NOT LISTED</option>
            </select>
            <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10 pointer-events-none" />
            <span className="helper-text font-mono text-[10px] tracking-widest uppercase text-brand-purple mt-2 opacity-0 -translate-y-2 absolute -bottom-6 left-0">REQUIRED</span>
          </div>

          {formData.city === 'OTHER' && (
            <div className="input-row signal-field reveal-row relative flex flex-col -mt-8">
              <input 
                required
                type="text"
                placeholder="ENTER CITY"
                onChange={e => setFormData({...formData, city: e.target.value})} // overrides 'OTHER'
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="bg-transparent font-display text-4xl md:text-5xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
              />
              <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
            </div>
          )}

          <div className="input-row signal-field reveal-row relative flex flex-col">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
              05 / SEND THE MIX
            </label>
            <input 
              required
              type="url"
              placeholder="SOUNDCLOUD / YOUTUBE URL"
              value={formData.mixUrl}
              onChange={e => setFormData({...formData, mixUrl: e.target.value})}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="bg-transparent font-display text-3xl md:text-5xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
            />
            <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
            <span className="helper-text font-mono text-[10px] tracking-widest uppercase text-brand-purple mt-2 opacity-0 -translate-y-2 absolute -bottom-6 left-0">REQUIRED</span>
          </div>

          <div className="reveal-row relative flex flex-col">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-6">
              06 / SOUNDSCAPE (MAX 3)
            </label>
            <div className="flex flex-wrap gap-4">
              {genres.map(g => {
                const isSelected = formData.genreIds.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => toggleGenre(g.id)}
                    className={cn(
                      "font-display font-bold text-2xl md:text-3xl uppercase tracking-tighter px-6 py-3 border transition-colors",
                      isSelected ? "border-brand-purple text-brand-purple bg-brand-purple/10" : "border-white/20 text-white/50 hover:text-white hover:border-white"
                    )}
                  >
                    {g.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Socials / Optional */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8">
            <div className="input-row signal-field reveal-row relative flex flex-col">
              <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
                INSTAGRAM (OPTIONAL)
              </label>
              <input 
                type="text"
                placeholder="@HANDLE"
                value={formData.instagram}
                onChange={e => setFormData({...formData, instagram: e.target.value})}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="bg-transparent font-display text-3xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
              />
              <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
            </div>
            
            <div className="input-row signal-field reveal-row relative flex flex-col">
              <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-4">
                SOUNDCLOUD (OPTIONAL)
              </label>
              <input 
                type="text"
                placeholder="USERNAME"
                value={formData.soundcloud}
                onChange={e => setFormData({...formData, soundcloud: e.target.value})}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="bg-transparent font-display text-3xl uppercase tracking-tighter outline-none border-b border-white/20 pb-4 placeholder:text-white/20 focus:text-brand-purple transition-colors"
              />
              <div className="focus-line absolute bottom-0 left-0 h-[2px] w-full bg-brand-purple scale-x-0 origin-left z-10" />
            </div>
          </div>

          <div className="pt-16 border-t border-white/10 reveal-row">
            <p className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-8 max-w-sm">
              LEGAL COPY PENDING CLIENT REVIEW. BY SUBMITTING YOU CONFIRM THIS MIX IS YOURS.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "w-full md:w-auto font-mono text-xs tracking-widest uppercase px-12 py-6 font-bold transition-colors flex items-center justify-center gap-4",
                isSubmitting ? "bg-white/20 text-white/50 cursor-wait" : "bg-white text-black hover:bg-brand-purple"
              )}
            >
              {isSubmitting ? 'TRANSMITTING...' : 'SUBMIT MIX'}
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}
