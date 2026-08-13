'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/components/navigation/CustomCursor';

export default function CollectionsPage() {
  const { user, createCollection } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  
  if (!user) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollectionName.trim()) return;
    await createCollection(newCollectionName.trim());
    setNewCollectionName('');
    setIsCreating(false);
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-2 bg-brand-purple" />
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
          COLLECTIONS / {user.collections.length}
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.85] tracking-tighter uppercase">
          CRATES.
        </h1>
        <button 
          onClick={() => setIsCreating(true)}
          className="font-mono text-[10px] tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors"
          data-cursor="CLICK"
        >
          + NEW COLLECTION
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} className="mb-12 border border-white/10 p-6 bg-white/5 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex flex-col gap-2 flex-1 w-full">
            <label className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
              CRATE NAME
            </label>
            <input 
              type="text"
              autoFocus
              value={newCollectionName}
              onChange={e => setNewCollectionName(e.target.value)}
              className="bg-transparent border-b border-white/20 px-4 py-4 font-mono text-sm uppercase focus:outline-none focus:border-brand-purple w-full"
              placeholder="E.G. GOA / LATE NIGHT"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button type="button" onClick={() => setIsCreating(false)} className="px-6 py-4 font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-white">
              CANCEL
            </button>
            <button type="submit" className="px-6 py-4 font-mono text-[10px] tracking-widest uppercase bg-brand-purple text-black font-bold flex-1 md:flex-none">
              CREATE
            </button>
          </div>
        </form>
      )}

      {user.collections.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.collections.map(collection => (
            <Link 
              key={collection.id} 
              href={`/account/collections/${collection.id}`}
              className="group border border-white/10 bg-[#0A0A0A] p-8 flex flex-col h-64 hover:border-brand-purple transition-colors cursor-pointer"
              data-cursor="OPEN"
            >
              <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-auto">
                {collection.setIds.length} SETS
              </span>
              <h2 className="font-display font-bold text-3xl uppercase tracking-tighter group-hover:text-brand-purple transition-colors">
                {collection.name}
              </h2>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-24 border-t border-white/10">
          <p className="font-mono text-sm tracking-widest text-brand-muted uppercase">
            NO COLLECTIONS CREATED.
          </p>
        </div>
      )}
    </div>
  );
}
