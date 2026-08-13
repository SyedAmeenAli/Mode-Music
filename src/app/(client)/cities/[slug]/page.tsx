import { getCity, getCities } from '@/services/content';
import { getSetsByCity, getArtistsByCity } from '@/lib/content-relations';
import { getUpcomingByCity } from '@/lib/schedule';
import { getEventsByCity } from '@/lib/events';
import { notFound } from 'next/navigation';
import EventPoster from '@/components/events/EventPoster';
import ArtistSets from '@/components/artists/ArtistSets';
import GenreArtists from '@/components/genres/GenreArtists';
import CitySoundProfile from '@/components/cities/CitySoundProfile';
import CitySwitcher from '@/components/cities/CitySwitcher';
import ScheduleRow from '@/components/schedule/ScheduleRow';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: Props) {
  const params = await props.params;
  const city = await getCity(params.slug);
  if (!city) return { title: 'SIGNAL NOT FOUND — MODE' };
  return { title: `${city.name} — MODE` };
}

export default async function CityDetailPage(props: Props) {
  const params = await props.params;
  const city = await getCity(params.slug);
  if (!city) return notFound();

  const sets = await getSetsByCity(city.id);
  const artists = await getArtistsByCity(city.id);
  const upcoming = await getUpcomingByCity(city.id);
  const events = (await getEventsByCity(city.id)).filter(e => e.status === 'upcoming').slice(0, 3);
  const allCities = await getCities();

  return (
    <main className="min-h-screen bg-[#050505] text-foreground flex flex-col">
      
      {/* Hero Media Block */}
      <div className="w-full h-[60vh] md:h-[70vh] relative overflow-hidden bg-[#111]">
        {city.heroMedia ? (
          <div 
            className="absolute inset-0 bg-cover bg-center grayscale-[0.2]"
            style={{ backgroundImage: `url(${city.heroMedia})` }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-sm tracking-widest text-brand-purple">
              VISUAL FEED OFFLINE
            </span>
          </div>
        )}
        <div className="absolute inset-0 opacity-20 bg-grain mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
      </div>

      {/* City Header overlaying bottom of hero */}
      <div className="relative z-10 px-6 md:px-12 -mt-32 mb-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 bg-brand-purple" />
          <span className="font-mono text-[10px] md:text-xs tracking-widest text-brand-muted uppercase">
            CITY FREQUENCY / {city.code}
          </span>
        </div>

        <h1 className="font-display font-bold text-[clamp(4rem,12vw,14rem)] leading-[0.8] tracking-tighter uppercase mb-12 mix-blend-difference text-white">
          {city.name}
        </h1>

        <div className="flex flex-col md:flex-row md:items-end gap-12 border-b border-white/10 pb-12 w-full max-w-4xl">
          <div className="flex flex-col font-mono text-sm tracking-widest uppercase">
            <span className="text-brand-muted">COORDINATES</span>
            <span>{city.latitude?.toFixed(4)}° N</span>
            <span>{city.longitude?.toFixed(4)}° E</span>
          </div>

          <div className="flex flex-col font-mono text-sm tracking-widest uppercase text-brand-purple">
            <span className="text-brand-muted">TRANSMISSIONS</span>
            <span>{sets.length.toString().padStart(2, '0')}</span>
          </div>

          <div className="md:ml-auto max-w-md">
            <p className="font-sans text-lg md:text-xl text-brand-muted">
              {city.description}
            </p>
          </div>
        </div>
      </div>

      {/* Content Modules */}
      <div className="px-6 md:px-12">
        {/* Archive Derived Sound Profile */}
        <CitySoundProfile cityId={city.id} />

        {/* Local Selectors */}
        {artists.length > 0 && (
          <div className="mt-12">
            <GenreArtists artists={artists} />
          </div>
        )}

        {/* Upcoming Physical Events */}
        {events.length > 0 && (
          <div className="mt-24 border-t border-white/10 pt-12">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-2 h-2 bg-brand-purple" />
              <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
                EVENTS / {city.code}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {events.map(event => (
                <Link key={event.id} href={`/events/${event.slug}`} className="group block" data-cursor="ENTER">
                  <div className="relative transform group-hover:-translate-y-2 transition-transform duration-500">
                    <EventPoster event={event} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Schedule */}
        {upcoming.length > 0 && (
          <div className="mt-24 border-t border-brand-purple pt-12">
            <span className="font-mono text-[10px] tracking-widest text-brand-purple uppercase block mb-12">
              UPCOMING TRANSMISSIONS FROM {city.name}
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
        )}

        {/* Transmissions from City */}
        <div className="mt-12">
          <ArtistSets sets={sets} />
        </div>

        {/* Switch City */}
        <CitySwitcher currentCity={city} allCities={allCities} />
      </div>

    </main>
  );
}
