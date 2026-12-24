import { MoreTools } from '@/components/tools/MoreTools';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { MilestonePayments } from '@/features/payment-schedule/components/MilestonePayments';
import { PaymentChecks } from '@/features/payment-schedule/components/PaymentChecks';
import { PaymentHero } from '@/features/payment-schedule/components/PaymentHero';
import { ReserveExample } from '@/features/payment-schedule/components/ReserveExample';
import { FAQ } from '@/features/payment-schedule/data';

export function PaymentSchedulePage() {
  return (
    <>
      <title>Payment schedule for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Match each renovation payment to a finished milestone and see how much of the budget is left."
      />
      <PaymentHero />
      <MilestonePayments />
      <ReserveExample />
      <PaymentChecks />
      <div className="border-t">
        <ToolFaq items={FAQ} side />
      </div>
      <MoreTools current="payment-schedule" />
    </>
  );
}
