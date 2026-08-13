import { getArchiveDerivedSoundProfile } from '../../lib/content-relations';
import Link from 'next/link';

export default async function CitySoundProfile({ cityId }: { cityId: string }) {
  const profile = await getArchiveDerivedSoundProfile(cityId);

  if (!profile || profile.length === 0) return null;

  return (
    <div className="py-24 border-t border-brand-border">
      <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-12">
        IN THE ARCHIVE
      </span>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {profile.map(({ genre, count }) => (
          <Link 
            key={genre.id} 
            href={`/genres/${genre.slug}`}
            className="group flex flex-col items-start gap-2 border-l border-white/10 pl-4 hover:border-brand-purple/50 transition-colors"
          >
            <span className="font-display font-bold text-2xl md:text-3xl uppercase tracking-tighter text-brand-muted group-hover:text-white transition-colors">
              {genre.name}
            </span>
            <span className="font-mono text-xs text-brand-purple">
              {count} {count === 1 ? 'SET' : 'SETS'}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
