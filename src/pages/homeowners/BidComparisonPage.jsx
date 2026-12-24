import { MoreTools } from '@/components/tools/MoreTools';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { BidHero } from '@/features/bid-comparison/components/BidHero';
import { BidQuestions } from '@/features/bid-comparison/components/BidQuestions';
import { BidSteps } from '@/features/bid-comparison/components/BidSteps';
import { BidTable } from '@/features/bid-comparison/components/BidTable';
import { FAQ } from '@/features/bid-comparison/data';

export function BidComparisonPage() {
  return (
    <>
      <title>Bid comparison for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Compare contractor bids line by line and see what each price includes before you choose."
      />
      <BidHero />
      <BidTable />
      <BidSteps />
      <BidQuestions />
      <ToolFaq items={FAQ} />
      <MoreTools current="bid-comparison" />
    </>
  );
}
