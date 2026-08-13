import { getGenre } from '@/services/content';
import { getSetsByGenre, getArtistsByGenre, getRelatedGenres } from '@/lib/content-relations';
import { notFound } from 'next/navigation';
import GenreEnvironment from '@/components/genres/GenreEnvironment';
import GenreArtists from '@/components/genres/GenreArtists';
import RelatedGenres from '@/components/genres/RelatedGenres';
import ArtistSets from '@/components/artists/ArtistSets';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: Props) {
  const params = await props.params;
  const genre = await getGenre(params.slug);
  if (!genre) return { title: 'FREQUENCY NOT FOUND — MODE' };
  return { title: `${genre.name} — MODE` };
}

export default async function GenreDetailPage(props: Props) {
  const params = await props.params;
  const genre = await getGenre(params.slug);
  if (!genre) return notFound();

  const sets = await getSetsByGenre(genre.id);
  const artists = await getArtistsByGenre(genre.id);
  const relatedGenres = await getRelatedGenres(genre.id);

  return (
    <main className="relative min-h-screen bg-[#050505] text-foreground">
      
      {/* Background Environment */}
      <GenreEnvironment visualMode={genre.visualMode} isActive={true} />

      {/* Intro Hero */}
      <div className="relative z-10 w-full min-h-[70vh] flex flex-col justify-center px-6 md:px-12 pt-32 pb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
          <span className="font-mono text-[10px] md:text-xs tracking-widest text-brand-muted uppercase">
            FREQUENCY / {genre.id}
          </span>
        </div>

        <h1 className="font-display font-bold text-[clamp(4rem,15vw,20rem)] leading-[0.8] tracking-tighter uppercase mix-blend-difference text-white break-words">
          {genre.name}
        </h1>

        <div className="mt-12 md:max-w-[40vw]">
          <p className="font-sans text-xl md:text-2xl leading-relaxed text-[#F4F3EF]">
            {genre.description}
          </p>
        </div>

        <div className="mt-12 flex items-center gap-8 font-mono text-xs tracking-widest uppercase">
          <div className="flex flex-col gap-1">
            <span className="text-brand-muted">SETS</span>
            <span>{sets.length.toString().padStart(2, '0')}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-brand-muted">SELECTORS</span>
            <span>{artists.length.toString().padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative z-10 px-6 md:px-12 bg-black/40 backdrop-blur-xl border-t border-white/10">
        
        {/* Genre Sets (reusing ArtistSets visual layout for now) */}
        <div className="pt-24 pb-12">
          <ArtistSets sets={sets} />
        </div>

        {/* Genre Artists */}
        <GenreArtists artists={artists} />

        {/* Related Genres */}
        <RelatedGenres genres={relatedGenres} />

      </div>
    </main>
  );
}
