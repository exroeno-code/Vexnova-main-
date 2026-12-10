import { StoryPanel } from './StoryPanel'

export function ServiceStory() {
  return (
    <StoryPanel
      id="service-story"
      imageSrc="/images/network-cabling.jpg"
      eyebrow="Network installation"
      title="A better-connected business starts with a reliable network."
      description="Wi-Fi configuration, network cabling, and connection checks for your workspace."
      ctaLabel="Explore network services"
      ctaHref="#services"
      fadeIntoLight
    />
  )
}
