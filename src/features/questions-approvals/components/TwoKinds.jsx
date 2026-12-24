import { MessageCircleQuestion, SwatchBook } from 'lucide-react';
import { Reveal } from '@/components/tools/Reveal';
import { TILES } from '../data';

export function TwoKinds() {
  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section">
        <h2 className="tp-h2 max-w-[17ch]">Two things will need your answer.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="flex h-full flex-col bg-white p-7 shadow-[0_16px_40px_#1a2c6314] sm:p-11">
            <MessageCircleQuestion className="size-8 text-primary" aria-hidden="true" />
            <h3 className="mt-6 text-[32px] leading-tight font-semibold tracking-[-0.055em]">A question</h3>
            <p className="mt-4 text-lg leading-[1.7] text-[#3b4763]">
              The plans do not cover everything. When two drawings disagree, or a detail is missing, the crew has
              to stop and ask. Contractors call this an RFI. Your answer becomes part of the plan, so the next
              person does not ask again.
            </p>
            <p className="mt-auto border-l-3 border-primary pt-1 pl-5 text-xl font-medium tracking-tight max-lg:mt-8">
              “Is the sink under the window or 8 inches to the left?”
            </p>
          </Reveal>
          <Reveal
            delay={0.12}
            className="flex h-full flex-col bg-linear-145 from-[#1b2a6b] to-[#0c1937] p-7 text-white sm:p-11"
          >
            <SwatchBook className="size-8 text-[#a9adff]" aria-hidden="true" />
            <h3 className="mt-6 text-[32px] leading-tight font-semibold tracking-[-0.055em]">A sample</h3>
            <p className="mt-4 text-lg leading-[1.7] text-[#d5dbf5]">
              Before a contractor orders tile, handles or a faucet, you see the exact product. Contractors call
              this a submittal. Approving it means “yes, order this one”, so take a moment with it. Sending back a
              sample is easy. Sending back a pallet of tile is not.
            </p>
            <div aria-hidden="true" className="mt-9 grid grid-cols-3 gap-3">
              {TILES.map((tile) => (
                <span key={tile.id} className="h-24" style={tile.look} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
