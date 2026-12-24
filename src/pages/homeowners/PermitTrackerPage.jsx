import { MoreTools } from '@/components/tools/MoreTools';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { PermitHero } from '@/features/permit-tracker/components/PermitHero';
import { PermitStages } from '@/features/permit-tracker/components/PermitStages';
import { ReviewerComments } from '@/features/permit-tracker/components/ReviewerComments';
import { WhileYouWait } from '@/features/permit-tracker/components/WhileYouWait';
import { FAQ } from '@/features/permit-tracker/data';

export function PermitTrackerPage() {
  return (
    <>
      <title>Permit tracker for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Follow your permit from application to approval, with drawings and reviewer comments in one place."
      />
      <PermitHero />
      <PermitStages />
      <ReviewerComments />
      <WhileYouWait />
      <div className="border-t">
        <ToolFaq items={FAQ} side />
      </div>
      <MoreTools current="permit-tracker" />
    </>
  );
}
