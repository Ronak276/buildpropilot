import { Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '@/components/Icon';
import { getTool, getToolPagePath } from '@/config/homeownerTools';
import { FEATURES, PILOT_NOTES } from '@/data/features';
import { SampleRows } from './SampleRows';
import { SectionHeading } from './SectionHeading';

function ToolPreview({ tool }) {
  const [, name, title, text, ...rows] = FEATURES[tool.featureIndex];
  const pagePath = getToolPagePath(tool.featureIndex);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid h-full items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14"
    >
      <div>
        <h3 className="text-[32px] leading-tight font-semibold tracking-[-0.05em]">{name}</h3>
        <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{text}</p>
        {pagePath && (
          <Link to={pagePath} className="mt-6 inline-block font-medium text-primary underline underline-offset-4">
            Open {name.toLowerCase()}
          </Link>
        )}
      </div>
      <div className="shadow-[0_18px_30px_#21336a17]">
        <SampleRows title={title} rows={rows.map((row) => row.split('|'))} />
        <div className="flex gap-3 bg-linear-110 from-[#e7eaff] to-[#eeeaff] px-5 py-4 text-[15px] text-[#354474]">
          <Sparkles className="mt-0.5 size-4.5 shrink-0 text-primary" aria-hidden="true" />
          <p>{PILOT_NOTES[tool.featureIndex]}</p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Other tools with a sample preview that opens in place, without leaving the page.
 * `slugs` come from config/homeownerTools.js. Text and numbers come from data/features.js.
 */
export function RelatedTools({ title, text, slugs }) {
  const [active, setActive] = useState(slugs[0]);

  return (
    <section className="tp-shell tp-section border-b">
      <SectionHeading icon={Layers} label="Property tools" title={title} text={text} />
      <TabsPrimitive.Root
        value={active}
        onValueChange={setActive}
        orientation="vertical"
        className="mt-12 grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-8"
      >
        <TabsPrimitive.List aria-label="Related tools" className="grid content-start gap-1 sm:max-lg:grid-cols-2">
          {slugs.map((slug) => {
            const tool = getTool(slug);
            return (
              <TabsPrimitive.Trigger
                key={slug}
                value={slug}
                className="flex items-center gap-3.5 px-4 py-4 text-left font-medium transition-colors hover:text-primary data-[state=active]:bg-[#eceeff] data-[state=active]:text-primary"
              >
                <Icon name={tool.icon} className="size-5" />
                {tool.name}
              </TabsPrimitive.Trigger>
            );
          })}
        </TabsPrimitive.List>
        <div className="border bg-linear-140 from-[#eef6ff] to-[#f1efff] lg:min-h-[440px]">
          {slugs.map((slug) => (
            <TabsPrimitive.Content key={slug} value={slug} className="h-full outline-primary focus-visible:outline-3">
              <ToolPreview tool={getTool(slug)} />
            </TabsPrimitive.Content>
          ))}
        </div>
      </TabsPrimitive.Root>
    </section>
  );
}
