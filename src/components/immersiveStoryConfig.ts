export type StoryStep = {
  id: string
  eyebrow: string
  title: string
  description: string
  nextLabel: string
}

export const immersiveStorySteps: StoryStep[] = [
  {
    id: 'mission-story',
    eyebrow: 'Our mission',
    title: 'Practical technology for everyday business.',
    description: 'We solve business problems with tools people can use.',
    nextLabel: 'Our vision',
  },
  {
    id: 'vision-story',
    eyebrow: 'Our vision',
    title: 'Helping businesses across Kenya work smarter.',
    description: 'We turn useful ideas into reliable tools.',
    nextLabel: 'Our technologies',
  },
  {
    id: 'technologies-story',
    eyebrow: 'Our technologies',
    title: 'Technology for better ways of working.',
    description: 'We explore AI, business systems, digital commerce, mobile services, and immersive learning.',
    nextLabel: 'Explore services',
  },
]
