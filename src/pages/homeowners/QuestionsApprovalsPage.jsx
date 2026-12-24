import { MoreTools } from '@/components/tools/MoreTools';
import { SignupPanel } from '@/components/tools/SignupPanel';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { BeforeYes } from '@/features/questions-approvals/components/BeforeYes';
import { QuestionInbox } from '@/features/questions-approvals/components/QuestionInbox';
import { TileHero } from '@/features/questions-approvals/components/TileHero';
import { TwoKinds } from '@/features/questions-approvals/components/TwoKinds';
import { FAQ, SIGNUP } from '@/features/questions-approvals/data';

export function QuestionsApprovalsPage() {
  return (
    <>
      <title>Questions and approvals for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Answer contractor questions and approve product samples in one place, with the details and due dates you need."
      />
      <TileHero />
      <QuestionInbox />
      <TwoKinds />
      <BeforeYes />
      <div className="bg-[#f6f7ff]">
        <SignupPanel {...SIGNUP} home="cabin" photoRight />
      </div>
      <ToolFaq items={FAQ} side />
      <MoreTools slugs={['change-orders', 'daily-logs', 'project-roadmap']} />
    </>
  );
}
