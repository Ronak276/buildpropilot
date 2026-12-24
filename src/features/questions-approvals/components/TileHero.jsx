import { Check, MessagesSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { HeroText } from '@/components/tools/HeroText';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HERO, TILES } from '../data';

const COLUMNS = 6;
const ROWS = 6;

/** A wall of tiles. When the finish changes, the new tiles turn over from the corner. */
function TileWall({ tile }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid gap-1.5 bg-white p-1.5"
      style={{ gridTemplate: `repeat(${ROWS}, 1fr) / repeat(${COLUMNS}, 1fr)` }}
    >
      {Array.from({ length: COLUMNS * ROWS }, (_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, rotateY: 80 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{
            duration: 0.45,
            delay: ((i % COLUMNS) + Math.floor(i / COLUMNS)) * 0.045,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ ...tile.look, transformPerspective: 500 }}
        />
      ))}
    </div>
  );
}

function SampleCard({ tile, approved, onChoose, onApprove }) {
  return (
    <motion.div
      className="relative w-full max-w-[430px] bg-white p-5 shadow-[0_30px_80px_#0c193750] sm:p-7"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between gap-4 text-[15px] text-muted-foreground">
        Kitchen tile sample
        <span
          className={cn(
            'px-2.5 py-1 text-sm font-medium transition-colors',
            approved ? 'bg-[#ccf2e7] text-[#106955]' : 'bg-[#ffe6b8] text-[#704300]'
          )}
        >
          {approved ? 'Approved' : 'Waiting for you'}
        </span>
      </div>
      <div role="group" aria-label="Tile finish" className="mt-5 grid grid-cols-3 gap-3">
        {TILES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={item.name}
            aria-pressed={item.id === tile.id}
            onClick={() => onChoose(item)}
            className={cn(
              'h-20 border-3 border-white outline-2 outline-offset-0 outline-transparent transition-[outline-color,transform] hover:-translate-y-0.5',
              item.id === tile.id && 'outline-primary'
            )}
            style={item.look}
          />
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-[86px]">
        <p className="text-2xl font-semibold tracking-[-0.045em]">{tile.name}</p>
        <p className="mt-1 text-muted-foreground">{tile.text}</p>
      </div>
      <Button
        type="button"
        aria-pressed={approved}
        onClick={onApprove}
        className={cn('mt-4 h-13 w-full text-base', approved && 'bg-[#0f7a55] hover:bg-[#0c6648]')}
      >
        {approved && <Check aria-hidden="true" />}
        {approved ? 'Approved, click to undo' : 'Approve this tile'}
      </Button>
    </motion.div>
  );
}

export function TileHero() {
  const [tile, setTile] = useState(TILES[1]);
  const [approved, setApproved] = useState(false);

  return (
    <section className="tp-wash relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-[540px] lg:inset-y-0 lg:left-[52%] lg:h-auto">
        <TileWall key={tile.id} tile={tile} />
      </div>
      <div className="tp-shell relative grid gap-y-12 pt-[clamp(44px,5vw,80px)] lg:min-h-[min(calc(100svh-80px),900px)] lg:grid-cols-[1.02fr_1fr] lg:items-center lg:py-14">
        <div className="lg:pr-10">
          <HeroText {...HERO} icon={MessagesSquare} />
        </div>
        <div className="grid h-[540px] place-items-center lg:h-auto">
          <SampleCard
            tile={tile}
            approved={approved}
            onChoose={(item) => {
              setTile(item);
              setApproved(false);
            }}
            onApprove={() => setApproved((value) => !value)}
          />
        </div>
      </div>
    </section>
  );
}
