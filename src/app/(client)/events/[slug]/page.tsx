import { getEvent } from '@/services/content';
import { getEventStatus } from '@/lib/events';
import { notFound } from 'next/navigation';
import EventPoster from '@/components/events/EventPoster';
import { getCity } from '@/services/content';
import Link from 'next/link';
import { cn } from '@/components/navigation/CustomCursor';
import { getArtist } from '@/services/content';

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) return notFound();

  const city = event.cityId ? await getCity(event.cityId) : null;
  const date = new Date(event.startAt);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const time = date.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  const status = getEventStatus(event);

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="flex flex-col lg:flex-row w-full min-h-screen pt-[104px]">
        
        {/* Left: Poster */}
        <div className="w-full lg:w-1/2 p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 relative flex items-center justify-center">
          <Link href="/events" className="absolute top-6 left-6 z-20 font-mono text-[10px] tracking-widest text-brand-muted uppercase hover:text-white bg-black/50 px-3 py-1 backdrop-blur-sm border border-white/10" data-cursor="VIEW">
            ← ALL EVENTS
          </Link>
          <div className="w-full max-w-[600px] shadow-2xl">
            <EventPoster event={event} />
          </div>
        </div>

        {/* Right: Sticky Information */}
        <div className="w-full lg:w-1/2 flex flex-col p-6 md:p-12 lg:h-[calc(100vh-104px)] lg:overflow-y-auto no-scrollbar">
          
          <div className="flex-1 flex flex-col gap-12">
            
            {/* Massive Date */}
            <div className="flex flex-col border-b border-white/10 pb-8">
              <span className="font-display font-bold text-[clamp(6rem,12vw,12rem)] leading-[0.8] tracking-tighter text-brand-purple">
                {day}
              </span>
              <div className="flex items-end justify-between mt-2">
                <span className="font-display font-bold text-6xl leading-[0.8] tracking-tighter">
                  {month}
                </span>
                <span className="font-mono text-xl tracking-widest text-brand-muted">
                  {time} IST
                </span>
              </div>
            </div>

            {/* Title & Location */}
            <div>
              <h1 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter mb-4">
                {event.title}
              </h1>
              
              <div className="flex flex-col gap-2 font-mono text-sm tracking-widest uppercase text-brand-muted">
                {city && (
                  <Link href={`/cities/${city.slug}`} className="flex items-center gap-2 hover:text-white transition-colors w-fit">
                    <div className="w-1.5 h-1.5 bg-brand-purple" />
                    {city.name} ↗
                  </Link>
                )}
                <span>{event.venue || 'LOCATION TBA'}</span>
              </div>
            </div>

            {/* Lineup */}
            <div className="border-t border-white/10 pt-8">
              <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-6">
                LINEUP
              </span>
              <div className="flex flex-col gap-4">
                {await Promise.all(event.artistIds.map(async (artistId: string) => {
                  const artist = await getArtist(artistId);
                  const name = artist ? artist.name : artistId.replace('artist-', 'ARTIST ');
                  return (
                    <Link key={artistId} href={`/artists/${artistId}`} className="font-display font-bold text-3xl uppercase tracking-tighter hover:text-brand-purple transition-colors w-fit">
                      {name} ↗
                    </Link>
                  );
                }))}
              </div>
            </div>

            {/* Description */}
            {event.description && (
              <p className="font-sans text-lg text-brand-muted leading-relaxed max-w-lg border-t border-white/10 pt-8">
                {event.description}
              </p>
            )}

            {/* Archive Connection */}
            {event.setIds && event.setIds.length > 0 && (
              <div className="border-t border-white/10 pt-8">
                <h3 className="font-display font-bold text-3xl uppercase tracking-tighter mb-6 text-brand-purple">
                  FROM THE ROOM.
                </h3>
                <div className="flex flex-col gap-4">
                  {event.setIds.map((setId: string) => (
                    <Link key={setId} href={`/sets/${setId}`} className="font-mono text-xs tracking-widest uppercase border border-white/20 p-4 hover:bg-white hover:text-black transition-colors block">
                      PLAY {setId.replace('set-', 'SET ')} ↗
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky CTA Footer */}
          <div className="mt-12 pt-6 border-t border-white/10 sticky bottom-0 bg-[#050505]/95 backdrop-blur-md pb-6 flex flex-col gap-4">
            
            {status === 'cancelled' && (
              <div className="w-full bg-red-900/50 text-white font-mono text-xs tracking-widest uppercase py-5 font-bold text-center border border-red-500/50">
                EVENT CANCELLED
              </div>
            )}

            {status === 'live' && event.transmissionId && (
              <Link href="/live" className="w-full bg-brand-purple text-black font-mono text-xs tracking-widest uppercase py-5 font-bold hover:bg-white transition-colors flex items-center justify-center gap-4">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                ENTER LIVE ↗
              </Link>
            )}

            {status === 'upcoming' && (
              <div className="flex flex-col gap-4">
                {event.ticketStatus === 'available' && event.ticketUrl && (
                  <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-white text-black font-mono text-xs tracking-widest uppercase py-5 font-bold hover:bg-brand-purple transition-colors flex items-center justify-center text-center">
                    GET TICKETS ↗
                  </a>
                )}
                {event.ticketStatus === 'coming-soon' && (
                  <div className="w-full bg-white/10 text-white/50 font-mono text-xs tracking-widest uppercase py-5 font-bold text-center cursor-not-allowed">
                    TICKETS COMING SOON
                  </div>
                )}
                {event.ticketStatus === 'sold-out' && (
                  <div className="w-full bg-black text-white font-mono text-xs tracking-widest uppercase py-5 font-bold text-center border border-white/20">
                    SOLD OUT
                  </div>
                )}
              </div>
            )}
            
          </div>

        </div>

      </div>
    </main>
  );
}
