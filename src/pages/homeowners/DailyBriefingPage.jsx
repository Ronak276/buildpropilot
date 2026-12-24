import { MoreTools } from '@/components/tools/MoreTools';
import { SignupPanel } from '@/components/tools/SignupPanel';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { BriefingCompare } from '@/features/daily-briefing/components/BriefingCompare';
import { BriefingHero } from '@/features/daily-briefing/components/BriefingHero';
import { BriefingSources } from '@/features/daily-briefing/components/BriefingSources';
import { BriefingWeek } from '@/features/daily-briefing/components/BriefingWeek';
import { FAQ, SIGNUP } from '@/features/daily-briefing/data';

export function DailyBriefingPage() {
  return (
    <>
      <title>Daily briefing for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="A short note every morning with yesterday's progress on your remodel and the decisions that need you today."
      />
      <BriefingHero />
      <BriefingWeek />
      <BriefingSources />
      <BriefingCompare />
      <div className="border-t">
        <ToolFaq items={FAQ} side />
      </div>
      <div className="bg-[#f6f7ff]">
        <SignupPanel {...SIGNUP} home="porch" />
      </div>
      <MoreTools slugs={['daily-logs', 'project-roadmap', 'payment-schedule']} />
    </>
  );
}
