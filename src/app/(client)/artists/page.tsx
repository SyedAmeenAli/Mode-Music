import { getArtists } from '@/services/content';
import ArtistIndex from '@/components/artists/ArtistIndex';
import Link from 'next/link';

export const metadata = {
  title: 'SELECTORS — MODE',
  description: 'Who\'s on the decks? India\'s underground music selectors.',
};

export default async function ArtistsPage() {
  const artists = await getArtists();

  return (
    <main className="min-h-screen bg-[#050505] flex flex-col">
      <ArtistIndex artists={artists} />
      
      {/* Submit A Mix Open Call CTA */}
      <div className="w-full bg-[#050505] text-white py-32 px-6 md:px-12 flex flex-col items-center justify-center text-center border-t border-white/10 mt-auto">
        <h2 className="font-display font-bold text-[clamp(4rem,10vw,8rem)] leading-[0.8] tracking-tighter uppercase mb-8">
          YOU<br />NEXT?
        </h2>
        <Link 
          href="/submit"
          className="font-mono text-xs tracking-widest uppercase border border-white/20 px-12 py-6 hover:bg-white hover:text-black transition-colors"
          data-cursor="ENTER"
        >
          SUBMIT A MIX ↗
        </Link>
      </div>
    </main>
  );
}
