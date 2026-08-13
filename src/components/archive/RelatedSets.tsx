import { BroadcastSet } from '../../types/broadcast';
import SetCard from './SetCard';

export default function RelatedSets({ currentSet, allSets }: { currentSet: BroadcastSet, allSets: BroadcastSet[] }) {
  const related = allSets
    .filter(s => s.id !== currentSet.id && s.status === 'published')
    .sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;
      a.genreIds.forEach(g => { if (currentSet.genreIds.includes(g)) scoreA++; });
      b.genreIds.forEach(g => { if (currentSet.genreIds.includes(g)) scoreB++; });
      a.artistIds.forEach(artist => { if (currentSet.artistIds.includes(artist)) scoreA += 2; });
      b.artistIds.forEach(artist => { if (currentSet.artistIds.includes(artist)) scoreB += 2; });
      return scoreB - scoreA;
    })
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="w-full py-24 border-t border-brand-border mt-12">
      <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,5rem)] tracking-tighter uppercase mb-12 text-foreground">
        KEEP GOING.
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map(set => (
          <div key={set.id} className="aspect-[3/4]">
            <SetCard set={set} variant="portrait" hoverType="shift" />
          </div>
        ))}
      </div>
    </div>
  );
}
