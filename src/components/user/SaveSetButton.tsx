'use client';

import { useAuth } from '../../lib/auth/AuthContext';
import { useAuthIntent } from '../../lib/auth/AuthIntentProvider';
import { cn } from '../navigation/CustomCursor';

export default function SaveSetButton({ setId }: { setId: string }) {
  const { user, isFavourite, toggleFavouriteSet } = useAuth();
  const { requireAuth } = useAuthIntent();

  const saved = isFavourite(setId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      requireAuth({ type: 'SAVE_SET', setId });
      return;
    }
    toggleFavouriteSet(setId);
  };

  return (
    <button 
      onClick={handleClick}
      className={cn(
        "font-mono text-[10px] tracking-widest uppercase transition-colors flex items-center gap-2",
        saved ? "text-brand-purple font-bold" : "text-brand-muted hover:text-white"
      )}
      data-cursor="CLICK"
    >
      <div className={cn(
        "w-3 h-3 rounded-full border transition-all duration-300 flex items-center justify-center",
        saved ? "border-brand-purple" : "border-brand-muted"
      )}>
        {saved && <div className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-in zoom-in" />}
      </div>
      {saved ? 'SAVED' : 'SAVE'}
    </button>
  );
}
