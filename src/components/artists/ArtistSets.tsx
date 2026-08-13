import { BroadcastSet } from '../../types/broadcast';
import SetCard from '../archive/SetCard';

export default function ArtistSets({ sets }: { sets: BroadcastSet[] }) {
  if (!sets || sets.length === 0) {
    return (
      <div className="py-24 border-t border-brand-border">
        <h3 className="font-sans font-bold text-2xl uppercase mb-8">
          TRANSMISSIONS.
        </h3>
        <p className="font-mono text-xs tracking-widest text-brand-muted uppercase">
          NO TRANSMISSIONS YET.
        </p>
      </div>
    );
  }

  return (
    <div className="py-24 border-t border-brand-border">
      <h3 className="font-sans font-bold text-2xl uppercase mb-12">
        TRANSMISSIONS.
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sets.map(set => (
          <div key={set.id} className="aspect-[4/5]">
            <SetCard set={set} variant="portrait" hoverType="shift" />
          </div>
        ))}
      </div>
    </div>
  );
}
