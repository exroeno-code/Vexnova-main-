import { StoryPanel } from './StoryPanel'

export function MissionStory() {
  return (
    <StoryPanel
      id="mission-story"
      imageSrc="/images/computer-setup.jpg"
      eyebrow="Our mission"
      title="Solve everyday business problems with practical technology."
      description="From computer and network support to AI workflow audits, we focus on useful work people can put to use."
      ctaLabel="See our vision"
      ctaHref="#vision-story"
    />
  )
}
