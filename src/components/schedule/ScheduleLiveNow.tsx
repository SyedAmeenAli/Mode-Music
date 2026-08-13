import { ScheduleEntry } from '../../types/broadcast';
import { getArtist } from '../../services/content';
import { getCity } from '../../services/content';
import { formatScheduleTimeWithZone } from '../../lib/schedule';
import Link from 'next/link';
import { cn } from '../navigation/CustomCursor';

export default async function ScheduleLiveNow({ entry }: { entry: ScheduleEntry }) {
  const primaryArtist = entry.artistIds[0] ? await getArtist(entry.artistIds[0]) : null;
  const city = await getCity(entry.cityId);
  const endDisplay = entry.endAt ? ` - ${formatScheduleTimeWithZone(entry.endAt)}` : '';

  return (
    <div className="relative w-full border-b border-brand-purple bg-[#050505] overflow-hidden group py-16 md:py-32 px-6 md:px-12">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-1000">
        <div className="absolute inset-0 bg-brand-purple mix-blend-screen" />
        <div className="absolute top-0 left-0 w-[2px] h-full bg-brand-purple animate-pulse shadow-[0_0_20px_#A855F7]" />
        {entry.poster && (
          <div className="absolute inset-0 bg-cover bg-center grayscale mix-blend-overlay opacity-30" style={{ backgroundImage: `url(${entry.poster})` }} />
        )}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
        {/* Left Column: Status & Call to Action */}
        <div className="flex flex-col items-start w-full md:w-1/3">
          <div className="flex items-center gap-3 mb-8 md:mb-24">
            <div className="w-3 h-3 rounded-full bg-brand-purple animate-pulse" />
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-purple font-bold">
              LIVE NOW
            </span>
          </div>

          <p className="font-mono text-xs tracking-widest uppercase text-brand-muted mb-8 leading-relaxed">
            {formatScheduleTimeWithZone(entry.startAt)}{endDisplay}<br />
            {city?.name || entry.cityId} / INDIA
          </p>

          <Link 
            href="/live"
            className="group/btn relative inline-flex items-center gap-4 bg-brand-purple text-black px-8 py-4 font-mono text-sm tracking-widest uppercase hover:bg-white transition-colors duration-300"
            data-cursor="ENTER LIVE"
          >
            <span className="font-bold z-10">ENTER LIVE</span>
            <span className="z-10 transition-transform group-hover/btn:translate-x-2">→</span>
          </Link>
        </div>

        {/* Right Column: Information */}
        <div className="flex flex-col w-full md:w-2/3 mt-auto">
          <h2 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] leading-[0.8] tracking-tighter uppercase text-white mb-6">
            {entry.title}
          </h2>
          
          <div className="flex flex-col font-mono text-sm md:text-base tracking-widest uppercase text-brand-muted/80 gap-2">
            <span className="text-brand-purple font-bold">
              {primaryArtist?.name || entry.artistIds[0]}
            </span>
            <span>
              {entry.genreIds.join(' / ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
