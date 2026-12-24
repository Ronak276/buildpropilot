import { Check, TriangleAlert, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { CONTRACTORS } from '../data';

const COLUMNS = 'grid grid-cols-[1fr_auto] items-center gap-x-6 px-5 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr]';
const GOOD = 'bg-[#ccf2e7] text-[#106955]';
const CHECK = 'bg-[#ffe6b8] text-[#704300]';

function Chip({ good, children }) {
  return (
    <span className={cn('inline-block px-3 py-1.5 text-sm font-medium whitespace-nowrap', good ? GOOD : CHECK)}>
      {children}
    </span>
  );
}

function Details({ contractor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid gap-10 p-5 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12"
    >
      <div>
        <h3 className="text-[clamp(26px,2.4vw,36px)] leading-tight font-semibold tracking-[-0.05em]">
          {contractor.summary}
        </h3>
        <p className="mt-4 max-w-[54ch] text-lg leading-[1.7] text-[#3b4763]">{contractor.text}</p>
      </div>
      <ul className="self-start border bg-white">
        {contractor.documents.map(([name, status]) => {
          const good = status === 'Received' || (name.startsWith('Insurance') && contractor.nameMatch && contractor.daysLeft > 30);
          const StatusIcon = good ? Check : TriangleAlert;
          return (
            <li key={name} className="flex items-center gap-4 border-b px-5 py-4.5 last:border-b-0">
              <span className={cn('grid size-9 shrink-0 place-items-center', good ? GOOD : CHECK)}>
                <StatusIcon className="size-4.5" aria-hidden="true" />
              </span>
              <span className="font-medium">{name}</span>
              <span className="ml-auto text-right text-muted-foreground">{status}</span>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}

export function ContractorTable() {
  const [active, setActive] = useState('harbor');

  return (
    <section className="tp-shell tp-section">
      <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-[1.3fr_1fr]">
        <SectionHeading icon={Users} label="Your team" title="Three contractors, one clear list." />
        <p className="tp-lead">
          A kitchen can bring a new company to your home every week. The list shows who is ready and who still owes
          you something. Click a row to see why.
        </p>
      </div>
      <Reveal>
        <Tabs value={active} onValueChange={setActive} orientation="vertical" className="tp-card mt-12 block">
          <div
            aria-hidden="true"
            className={cn('border-b bg-[#f4f6fb] py-3.5 text-sm text-muted-foreground max-md:hidden!', COLUMNS)}
          >
            <span>Contractor</span>
            <span>Business name</span>
            <span>Insurance</span>
          </div>
          <TabsPrimitive.List aria-label="Contractors">
            {CONTRACTORS.map((contractor) => (
              <RowTab
                key={contractor.id}
                value={contractor.id}
                active={contractor.id === active}
                group="active-contractor"
                className={cn('py-5', COLUMNS)}
              >
                <span className="flex items-center gap-4">
                  <span
                    className={cn(
                      'grid size-12 shrink-0 place-items-center font-semibold transition-colors',
                      contractor.id === active ? 'bg-primary text-white' : 'bg-[#e8eaff] text-primary'
                    )}
                  >
                    {contractor.initials}
                  </span>
                  <span>
                    <span
                      className={cn(
                        'block text-lg leading-snug font-semibold tracking-tight transition-colors',
                        contractor.id === active && 'text-primary'
                      )}
                    >
                      {contractor.name}
                    </span>
                    <span className="text-muted-foreground">{contractor.trade}</span>
                  </span>
                </span>
                <span>
                  <Chip good={contractor.nameMatch}>{contractor.nameMatch ? 'Matches' : 'Check name'}</Chip>
                </span>
                <span className="max-md:hidden">
                  <Chip good={contractor.daysLeft > 30}>{contractor.daysLeft} days left</Chip>
                </span>
              </RowTab>
            ))}
          </TabsPrimitive.List>
          <div className="bg-[#f8faff]">
            {CONTRACTORS.map((contractor) => (
              <TabsContent
                key={contractor.id}
                value={contractor.id}
                className="focus-visible:ring-3 focus-visible:ring-ring"
              >
                <Details contractor={contractor} />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </Reveal>
    </section>
  );
}
