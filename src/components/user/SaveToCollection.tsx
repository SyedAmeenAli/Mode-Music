'use client';

import { useState } from 'react';
import { useAuth } from '../../lib/auth/AuthContext';
import { useAuthIntent } from '../../lib/auth/AuthIntentProvider';
import { cn } from '../navigation/CustomCursor';

export default function SaveToCollection({ setId }: { setId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const { user, addSetToCollection, removeSetFromCollection } = useAuth();
  const { requireAuth } = useAuthIntent();

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      // Just redirecting to login. Can't capture the specific collection intent easily here unless we open a global modal, 
      // but creating a new collection intent is possible.
      requireAuth(null);
      return;
    }
    setIsOpen(!isOpen);
  };

  const handleCollectionClick = async (e: React.MouseEvent, collectionId: string, isAdded: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdded) {
      await removeSetFromCollection(collectionId, setId);
    } else {
      await addSetToCollection(collectionId, setId);
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={handleToggle}
        className={cn(
          "font-mono text-[10px] tracking-widest uppercase transition-colors flex items-center gap-2",
          isOpen ? "text-brand-purple" : "text-brand-muted hover:text-white"
        )}
        data-cursor="CLICK"
      >
        SAVE TO {isOpen ? '↑' : '↓'}
      </button>

      {isOpen && user && (
        <div className="absolute top-full left-0 mt-4 w-48 bg-[#0A0A0A] border border-white/10 z-50 animate-in fade-in slide-in-from-top-2 flex flex-col shadow-2xl">
          {user.collections.length === 0 ? (
            <div className="p-4 border-b border-white/10">
              <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
                NO CRATES YET
              </span>
            </div>
          ) : (
            <div className="flex flex-col border-b border-white/10 max-h-48 overflow-y-auto no-scrollbar">
              {user.collections.map(c => {
                const isAdded = c.setIds.includes(setId);
                return (
                  <button 
                    key={c.id}
                    onClick={(e) => handleCollectionClick(e, c.id, isAdded)}
                    className="font-mono text-[10px] tracking-widest uppercase text-left p-4 hover:bg-white/5 transition-colors flex items-center justify-between"
                  >
                    <span className={isAdded ? "text-brand-purple" : "text-white"}>{c.name}</span>
                    {isAdded && <span className="text-brand-purple">✓</span>}
                  </button>
                );
              })}
            </div>
          )}
          
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // For simplicity, we just redirect them to collections page where they can make one
              window.location.href = '/account/collections';
            }}
            className="font-mono text-[10px] tracking-widest uppercase p-4 hover:bg-brand-purple hover:text-black transition-colors text-left font-bold"
          >
            + NEW CRATE
          </button>
        </div>
      )}
    </div>
  );
}
