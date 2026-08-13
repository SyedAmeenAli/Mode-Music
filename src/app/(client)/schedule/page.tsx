import { Metadata } from 'next';
import { getScheduleEntries } from '@/services/content';
import { getNowNextSchedule, getScheduleByDate, formatScheduleDateDisplay } from '@/lib/schedule';
import { getCities, getGenres } from '@/services/content';
import ProgrammeTicker from '@/components/schedule/ProgrammeTicker';
import ScheduleLiveNow from '@/components/schedule/ScheduleLiveNow';
import ScheduleFilters from '@/components/schedule/ScheduleFilters';
import ScheduleRow from '@/components/schedule/ScheduleRow';
import BroadcastClock from '@/components/broadcast/BroadcastClock';
import AddToCalendar from '@/components/schedule/AddToCalendar';
import ReminderButton from '@/components/schedule/ReminderButton';

export const metadata: Metadata = {
  title: 'SCHEDULE — MODE',
  description: 'Upcoming live DJ transmissions from India.',
};

export default async function SchedulePage(props: { searchParams?: Promise<{ [key: string]: string | undefined }> }) {
  const searchParams = await props.searchParams;
  const activeCity = searchParams?.city;
  const activeGenre = searchParams?.genre;
  const activeArtist = searchParams?.artist;

  const allEntries = await getScheduleEntries();
  const { now: currentLive, next: nextUpcoming } = await getNowNextSchedule();
  
  const cities = await getCities();
  const genres = await getGenres();

  // Apply filters
  let filteredEntries = allEntries.filter(entry => {
    if (activeCity && entry.cityId !== activeCity) return false;
    if (activeGenre && !entry.genreIds.includes(activeGenre)) return false;
    if (activeArtist && !entry.artistIds.includes(activeArtist)) return false;
    return true;
  });

  // Group by date YYYY-MM-DD
  const groupedByDate = filteredEntries.reduce((acc, entry) => {
    const dateStr = entry.startAt.split('T')[0];
    if (!acc[dateStr]) acc[dateStr] = [];
    acc[dateStr].push(entry);
    return acc;
  }, {} as Record<string, typeof allEntries>);

  // Sort dates
  const sortedDates = Object.keys(groupedByDate).sort();

  return (
    <main className="min-h-screen bg-[#050505] text-foreground pt-32 pb-48">
      
      {/* Ticker */}
      <ProgrammeTicker entries={allEntries} className="absolute top-24 left-0" />

      {/* Hero Section */}
      <div className="px-6 md:px-12 mb-24 relative mt-12">
        <div className="flex justify-between items-start">
          <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
            PROGRAMME / INDIA
          </span>
          <BroadcastClock />
        </div>

        <h1 className="font-display font-bold text-[clamp(4rem,12vw,12rem)] leading-[0.8] tracking-tighter uppercase mt-8 mb-12">
          WHAT'S<br/>ON?
        </h1>
      </div>

      {/* Live State or Next State */}
      {!activeCity && !activeGenre && !activeArtist && currentLive && (
        <ScheduleLiveNow entry={currentLive} />
      )}

      {/* If nothing is live, show the NEXT SIGNAL prominently, but only if filters aren't active */}
      {!activeCity && !activeGenre && !activeArtist && !currentLive && nextUpcoming && (
        <div className="border-y border-white/10 py-12 px-6 md:px-12 bg-white/5">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono text-[10px] tracking-widest uppercase text-brand-purple">
              NEXT SIGNAL
            </span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-6xl uppercase tracking-tighter mb-6">
            {nextUpcoming.title}
          </h2>
          <div className="flex gap-4">
            <ReminderButton scheduleId={nextUpcoming.id} variant="full" />
            <AddToCalendar entry={nextUpcoming} variant="full" />
          </div>
        </div>
      )}

      <div className="px-6 md:px-12">
        {/* Filters */}
        <ScheduleFilters cities={cities} genres={genres} />

        {/* Empty State */}
        {sortedDates.length === 0 && (
          <div className="py-32">
            <h2 className="font-display font-bold text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-tighter uppercase mb-6 text-brand-purple">
              NOTHING ON THIS FREQUENCY.
            </h2>
            <p className="font-mono text-xs tracking-widest uppercase text-brand-muted mb-12">
              TRY ANOTHER CITY OR GENRE.
            </p>
            <a href="/schedule" className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors" data-cursor="CLICK">
              CLEAR FILTERS
            </a>
          </div>
        )}

        {/* Schedule List */}
        <div className="flex flex-col gap-24">
          {sortedDates.map((dateStr) => {
            const dayEntries = groupedByDate[dateStr];
            
            return (
              <section key={dateStr} className="relative flex flex-col md:flex-row gap-12">
                {/* Sticky Date Label (Left Column on Desktop) */}
                <div className="w-full md:w-1/4 md:sticky md:top-32 h-fit mb-6 md:mb-0">
                  <h2 className="font-display font-bold text-4xl md:text-6xl uppercase tracking-tighter text-brand-muted md:text-right md:pr-12 border-b border-white/10 md:border-b-0 md:border-r pb-4 md:pb-0">
                    {formatScheduleDateDisplay(dateStr).replace(' ', '<br/>').split('<br/>').map((part, i) => (
                      <span key={i} className="block">{part}</span>
                    ))}
                  </h2>
                </div>

                {/* Rows (Right Column) */}
                <div className="w-full md:w-3/4 flex flex-col border-t border-white/10 md:border-t-0">
                  {dayEntries.map(entry => (
                    <ScheduleRow key={entry.id} entry={entry} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Footer Moment */}
      <div className="px-6 md:px-12 mt-48 mb-24 text-center flex flex-col items-center">
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-4 block">
          END OF CURRENT PROGRAMME
        </span>
        <h2 className="font-display font-bold text-4xl md:text-6xl uppercase tracking-tighter mb-12">
          THE SIGNAL CONTINUES.
        </h2>
        <a href="/sets" className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors" data-cursor="ENTER ARCHIVE">
          ENTER ARCHIVE ↗
        </a>
      </div>

    </main>
  );
}
