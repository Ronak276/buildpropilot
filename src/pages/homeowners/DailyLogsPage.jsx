import { MoreTools } from '@/components/tools/MoreTools';
import { SignupPanel } from '@/components/tools/SignupPanel';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { GoodLog } from '@/features/daily-logs/components/GoodLog';
import { LogWeek } from '@/features/daily-logs/components/LogWeek';
import { LogsHero } from '@/features/daily-logs/components/LogsHero';
import { ProblemStory } from '@/features/daily-logs/components/ProblemStory';
import { FAQ, SIGNUP } from '@/features/daily-logs/data';

export function DailyLogsPage() {
  return (
    <>
      <title>Daily logs for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Read what the crew finished, what they found and what comes next on every day of your remodel."
      />
      <LogsHero />
      <LogWeek />
      <ProblemStory />
      <GoodLog />
      <div className="bg-[#f6f7ff]">
        <SignupPanel {...SIGNUP} home="modern" photoRight />
      </div>
      <ToolFaq items={FAQ} />
      <MoreTools slugs={['daily-briefing', 'project-roadmap', 'permit-tracker']} />
    </>
  );
}
