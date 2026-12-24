import { useInView } from 'motion/react';
import { useRef } from 'react';
import { RelatedTools } from '@/components/tools/RelatedTools';
import { ToolCta } from '@/components/tools/ToolCta';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { AnswerCards } from '@/features/project-roadmap/components/AnswerCards';
import { BuildStory } from '@/features/project-roadmap/components/BuildStory';
import { PilotAnswer } from '@/features/project-roadmap/components/PilotAnswer';
import { ReadingBar } from '@/features/project-roadmap/components/ReadingBar';
import { RoadmapExplorer } from '@/features/project-roadmap/components/RoadmapExplorer';
import { Statement } from '@/features/project-roadmap/components/Statement';
import { FAQ, RELATED_TOOLS } from '@/features/project-roadmap/data';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/** Scroll effects need room, and visitors who have not asked for less motion. */
const SCROLL_EFFECTS =
  '(min-width: 768px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';

export function ProjectRoadmapPage() {
  const still = !useMediaQuery(SCROLL_EFFECTS);
  const storyRef = useRef(null);
  const storyInView = useInView(storyRef, { initial: true });

  return (
    <>
      <title>Project roadmap for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="Follow your remodel on one timeline: finished milestones, permit status, photos and upcoming inspections."
      />

      <BuildStory ref={storyRef} still={still} />
      <RoadmapExplorer />
      <AnswerCards still={still} />
      <PilotAnswer />
      <Statement />
      <RelatedTools
        title="Works with the roadmap."
        text="Choose a tool to see a sample from the same kitchen remodel."
        slugs={RELATED_TOOLS}
      />
      <ToolFaq items={FAQ} />
      <ToolCta
        title="Start your own roadmap."
        text="Add your project and see every step from the first drawing to the last inspection."
      />

      {!still && <ReadingBar visible={!storyInView} />}
    </>
  );
}
