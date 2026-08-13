import { BroadcastSet, Artist, City, Genre } from '../../types/broadcast';
import Link from 'next/link';
import SaveSetButton from '../user/SaveSetButton';
import SaveToCollection from '../user/SaveToCollection';

interface Props {
  set: BroadcastSet;
  artists: Artist[];
  cities: City[];
  genres: Genre[];
}

export default function SetMetadata({ set, artists, cities, genres }: Props) {
  const formatDuration = (seconds?: number) => {
    if (!seconds) return '—';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-brand-muted" />
          <span className="font-mono text-[10px] md:text-xs tracking-widest text-brand-muted uppercase">
            ARCHIVE / {set.id.replace('set-', 'SET ')}
          </span>
        </div>
        
        {/* User Actions */}
        <div className="flex items-center gap-8">
          <SaveToCollection setId={set.id} />
          <SaveSetButton setId={set.id} />
        </div>
      </div>

      <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-tighter uppercase mb-8">
        {set.title}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 font-mono text-[10px] md:text-xs tracking-widest uppercase pb-12 border-b border-white/10">
        <div>
          <span className="text-brand-muted block mb-2">ARTIST</span>
          {set.artistIds.map(artistId => {
            const artist = artists.find(a => a.id === artistId);
            if (!artist) return <span key={artistId} className="block text-foreground">{artistId}</span>;
            return (
              <Link key={artist.id} href={`/artists/${artist.slug}`} className="block text-foreground hover:text-brand-purple transition-colors">
                {artist.name} ↗
              </Link>
            );
          })}
        </div>
        
        <div>
          <span className="text-brand-muted block mb-2">CITY</span>
          {(() => {
            const city = cities.find(c => c.id === set.cityId);
            if (!city) return <span className="text-foreground">{set.cityId}</span>;
            return (
              <Link href={`/cities/${city.slug}`} className="text-foreground hover:text-brand-purple transition-colors">
                {city.name} ↗
              </Link>
            );
          })()}
        </div>
        
        <div>
          <span className="text-brand-muted block mb-2">DATE</span>
          <span className="text-foreground block">{set.date}</span>
          <span className="text-brand-purple block mt-1">{formatDuration(set.duration)}</span>
        </div>

        <div>
          <span className="text-brand-muted block mb-2">GENRES</span>
          {set.genreIds.map(genreId => {
            const genre = genres.find(g => g.id === genreId);
            if (!genre) return <span key={genreId} className="block text-foreground">{genreId}</span>;
            return (
              <Link 
                key={genre.id} 
                href={`/genres/${genre.slug}`} 
                className="block text-foreground hover:text-brand-purple transition-colors"
              >
                {genre.name} ↗
              </Link>
            );
          })}
        </div>
      </div>

      <div className="py-12">
        <p className="font-sans font-medium text-lg md:text-2xl leading-relaxed text-brand-muted max-w-3xl">
          {set.description || 'ARCHIVE DESCRIPTION PENDING.'}
        </p>
      </div>
    </div>
  );
}
