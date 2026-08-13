import { Genre } from '../../types/broadcast';
import Link from 'next/link';

export default function RelatedGenres({ genres }: { genres: Genre[] }) {
  if (!genres || genres.length === 0) return null;

  return (
    <div className="py-24 border-t border-brand-border">
      <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-12">
        TRY ANOTHER FREQUENCY.
      </span>
      
      <div className="flex flex-col md:flex-row flex-wrap gap-x-12 gap-y-6">
        {genres.map(genre => (
          <Link 
            key={genre.id}
            href={`/genres/${genre.slug}`}
            className="group block"
            data-cursor="ENTER"
          >
            <h4 className="font-display font-bold text-[clamp(2.5rem,5vw,6rem)] leading-[0.8] tracking-tighter uppercase text-brand-muted group-hover:text-white transition-colors duration-500">
              {genre.name}
            </h4>
          </Link>
        ))}
      </div>
    </div>
  );
}
