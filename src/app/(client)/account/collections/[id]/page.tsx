'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import { getAllSets } from '@/data/sets';
import ArtistSets from '@/components/artists/ArtistSets';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { use } from 'react';

export default function CollectionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, deleteCollection } = useAuth();
  const router = useRouter();
  
  if (!user) return null;

  const collection = user.collections.find(c => c.id === id);
  if (!collection) {
    return (
      <div className="py-24">
        <h1 className="font-display font-bold text-4xl uppercase mb-6 text-brand-purple">CRATE NOT FOUND.</h1>
        <Link href="/account/collections" className="font-mono text-xs text-brand-muted hover:text-white">← BACK TO COLLECTIONS</Link>
      </div>
    );
  }

  const allSets = getAllSets();
  const collectionSets = allSets.filter(set => collection.setIds.includes(set.id));

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this crate?')) {
      await deleteCollection(collection.id);
      router.push('/account/collections');
    }
  };

  return (
    <div className="flex flex-col">
      <Link href="/account/collections" className="font-mono text-[10px] tracking-widest text-brand-muted uppercase hover:text-white mb-8 block w-fit" data-cursor="VIEW">
        ← BACK TO COLLECTIONS
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-brand-purple" />
            <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
              CRATE / {collection.setIds.length} SETS
            </span>
          </div>
          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.85] tracking-tighter uppercase">
            {collection.name}
          </h1>
        </div>
        
        <button 
          onClick={handleDelete}
          className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-red-400 transition-colors"
          data-cursor="CLICK"
        >
          DELETE CRATE
        </button>
      </div>

      {collectionSets.length > 0 ? (
        <div className="-mx-6 md:mx-0">
          <ArtistSets sets={collectionSets} />
        </div>
      ) : (
        <div className="py-24 border-t border-white/10">
          <p className="font-mono text-sm tracking-widest text-brand-muted uppercase mb-8">
            NO SETS IN THIS CRATE YET.
          </p>
          <Link href="/sets" className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors" data-cursor="VIEW">
            BROWSE ARCHIVE ↗
          </Link>
        </div>
      )}
    </div>
  );
}
