'use client';

import { useAuth } from '../../lib/auth/AuthContext';
import Link from 'next/link';

export default function AccountMenu() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Link href="/login" className="font-mono text-[10px] tracking-widest uppercase hover:text-brand-purple transition-colors" data-cursor="CLICK">
        SIGN IN
      </Link>
    );
  }

  return (
    <Link href="/account" className="flex items-center gap-2 group" data-cursor="VIEW">
      <div className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center group-hover:border-brand-purple transition-colors">
        {user.membership.tier !== 'free' && <div className="w-1.5 h-1.5 bg-brand-purple rounded-full" />}
      </div>
      <span className="font-mono text-[10px] tracking-widest uppercase group-hover:text-brand-purple transition-colors">
        {user.displayName}
      </span>
    </Link>
  );
}
