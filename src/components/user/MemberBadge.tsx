import { MembershipTier } from '../../types/membership';
import { cn } from '../navigation/CustomCursor';

export default function MemberBadge({ tier, className }: { tier: MembershipTier, className?: string }) {
  if (tier === 'guest') return null;

  return (
    <div className={cn(
      "font-mono text-[10px] tracking-widest uppercase border px-2 py-1 flex items-center gap-2",
      tier === 'free' ? "border-white/20 text-brand-muted" : "border-brand-purple text-brand-purple font-bold",
      className
    )}>
      {tier !== 'free' && <div className="w-1.5 h-1.5 bg-brand-purple" />}
      {tier === 'free' ? 'FREE FREQUENCY' : 'MEMBER'}
    </div>
  );
}
