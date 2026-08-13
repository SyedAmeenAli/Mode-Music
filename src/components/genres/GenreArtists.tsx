import { Artist } from '../../types/broadcast';
import Link from 'next/link';

export default function GenreArtists({ artists }: { artists: Artist[] }) {
  if (!artists || artists.length === 0) return null;

  return (
    <div className="py-24 border-t border-brand-border">
      <h3 className="font-sans font-bold text-2xl uppercase mb-12">
        SELECTORS IN FREQUENCY.
      </h3>
      
      <div className="flex flex-col">
        {artists.map((artist, i) => (
          <Link 
            key={artist.id}
            href={`/artists/${artist.slug}`}
            className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-white/10 hover:border-brand-purple/50 transition-colors"
            data-cursor="ENTER"
          >
            <div className="flex items-start md:items-center gap-4 md:gap-8">
              <span className="font-mono text-xs text-brand-muted opacity-50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h4 className="font-display font-bold text-3xl md:text-5xl uppercase tracking-tighter group-hover:text-brand-purple transition-colors">
                {artist.name}
              </h4>
            </div>

            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
                {artist.cityId?.replace('-', ' ')}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-white uppercase hidden md:inline">
                VIEW ↗
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
