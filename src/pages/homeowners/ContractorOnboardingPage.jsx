import { MoreTools } from '@/components/tools/MoreTools';
import { SignupPanel } from '@/components/tools/SignupPanel';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { BadgeHero } from '@/features/contractor-onboarding/components/BadgeHero';
import { ContractorTable } from '@/features/contractor-onboarding/components/ContractorTable';
import { DocumentGuide } from '@/features/contractor-onboarding/components/DocumentGuide';
import { ReminderSlider } from '@/features/contractor-onboarding/components/ReminderSlider';
import { FAQ, SIGNUP } from '@/features/contractor-onboarding/data';

export function ContractorOnboardingPage() {
  return (
    <>
      <title>Contractor onboarding for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Invite your contractors, collect their license, insurance and contract, and get a reminder before insurance ends."
      />
      <BadgeHero />
      <ContractorTable />
      <ReminderSlider />
      <DocumentGuide />
      <div className="border-t">
        <ToolFaq items={FAQ} />
      </div>
      <div className="bg-[#f6f7ff]">
        <SignupPanel {...SIGNUP} home="modern" />
      </div>
      <MoreTools slugs={['bid-comparison', 'questions-approvals', 'permit-tracker']} />
    </>
  );
}
