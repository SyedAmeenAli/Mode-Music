import { getArtist, getArtists } from '@/services/content';
import { getCity } from '@/services/content';
import { getGenre } from '@/services/content';
import { getSetsByArtist } from '@/lib/content-relations';
import { getUpcomingByArtist } from '@/lib/schedule';
import { getEventsByArtist } from '@/lib/events';
import { notFound } from 'next/navigation';
import EventPoster from '@/components/events/EventPoster';
import ArtistPortrait from '@/components/artists/ArtistPortrait';
import ArtistSets from '@/components/artists/ArtistSets';
import NextArtist from '@/components/artists/NextArtist';
import ScheduleRow from '@/components/schedule/ScheduleRow';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: Props) {
  const params = await props.params;
  const artist = await getArtist(params.slug);
  if (!artist) return { title: 'SELECTOR NOT FOUND — MODE' };
  return { title: `${artist.name} — MODE` };
}

export default async function ArtistDetailPage(props: Props) {
  const params = await props.params;
  const artist = await getArtist(params.slug);
  if (!artist) return notFound();

  const sets = await getSetsByArtist(artist.id);
  const upcoming = await getUpcomingByArtist(artist.id);
  const events = (await getEventsByArtist(artist.id)).filter(e => e.status === 'upcoming');
  
  const allArtists = await getArtists();
  const currentIndex = allArtists.findIndex(a => a.id === artist.id);
  const nextArtist = allArtists[(currentIndex + 1) % allArtists.length];
  
  const city = artist.cityId ? await getCity(artist.cityId) : null;

  return (
    <main className="min-h-screen bg-[#050505] text-foreground flex flex-col">
      
      {/* Desktop Editorial Profile */}
      <div className="relative w-full min-h-[90svh] flex flex-col justify-end pt-32 px-6 md:px-12 pb-12 overflow-hidden">
        
        {/* Large Portrait (50-65% width) */}
        <div className="absolute top-0 right-0 w-full md:w-[60vw] h-[60vh] md:h-full z-0 pointer-events-none">
          {/* Faded gradient transition into black on the left for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-10" />
          <ArtistPortrait artist={artist} isHovered={false} className="w-full h-full" />
        </div>

        {/* Text Area */}
        <div className="relative z-20 w-full md:max-w-[70vw] mt-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-brand-purple" />
            <span className="font-mono text-[10px] md:text-xs tracking-widest text-brand-muted uppercase">
              ARTIST / {artist.id.replace('artist-', '')}
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-[0.8] tracking-tighter uppercase mb-12 mix-blend-difference text-white">
            {artist.name}
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-[10px] md:text-xs tracking-widest uppercase pb-12 border-b border-white/10 w-full md:w-[60vw]">
            <div>
              <span className="text-brand-muted block mb-2">CITY</span>
              {city ? (
                <Link href={`/cities/${city.slug}`} className="text-foreground hover:text-brand-purple transition-colors">
                  {city.name} ↗
                </Link>
              ) : (
                <span className="text-foreground">—</span>
              )}
            </div>
            
            <div>
              <span className="text-brand-muted block mb-2">GENRES</span>
              <div className="flex flex-col gap-1">
                {await Promise.all(artist.genreIds.map(async genreId => {
                  const genre = await getGenre(genreId);
                  if (!genre) return <span key={genreId} className="text-foreground">{genreId}</span>;
                  return (
                    <Link key={genre.id} href={`/genres/${genre.slug}`} className="text-foreground hover:text-brand-purple transition-colors">
                      {genre.name} ↗
                    </Link>
                  );
                }))}
              </div>
            </div>

            <div className="col-span-2">
              <span className="text-brand-muted block mb-2">EXTERNAL</span>
              <div className="flex flex-wrap gap-4">
                {artist.instagram && <a href={artist.instagram} target="_blank" className="hover:text-brand-purple">INSTAGRAM ↗</a>}
                {artist.soundcloud && <a href={artist.soundcloud} target="_blank" className="hover:text-brand-purple">SOUNDCLOUD ↗</a>}
                {artist.spotify && <a href={artist.spotify} target="_blank" className="hover:text-brand-purple">SPOTIFY ↗</a>}
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="py-12 md:w-[50vw]">
            <p className="font-sans text-lg md:text-2xl leading-relaxed text-brand-muted font-medium">
              {artist.bio || 'ARTIST BIO PENDING.'}
            </p>
          </div>

        </div>
      </div>

      {/* Upcoming Schedule */}
      {upcoming.length > 0 && (
        <div className="px-6 md:px-12 pb-24">
          <div className="border-t border-brand-purple pt-12">
            <span className="font-mono text-[10px] tracking-widest text-brand-purple uppercase block mb-12">
              UPCOMING TRANSMISSIONS
            </span>
            <div className="flex flex-col border-t border-white/10">
              {upcoming.map(entry => (
                <ScheduleRow key={entry.id} entry={entry} />
              ))}
            </div>
            <div className="mt-12 flex justify-end">
              <Link href="/schedule" className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors" data-cursor="VIEW">
                VIEW FULL PROGRAMME →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Physical Events */}
      {events.length > 0 && (
        <div className="px-6 md:px-12 pb-24">
          <div className="border-t border-white/10 pt-12">
            <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-12">
              IRL / EVENTS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {events.map(event => (
                <Link key={event.id} href={`/events/${event.slug}`} className="group block" data-cursor="ENTER">
                  <div className="relative transform group-hover:-translate-y-2 transition-transform duration-500">
                    <EventPoster event={event} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sets */}
      <div className="px-6 md:px-12 pb-32">
        <ArtistSets sets={sets} />
      </div>

      {/* Next Artist */}
      <NextArtist nextArtist={nextArtist} />

    </main>
  );
}
