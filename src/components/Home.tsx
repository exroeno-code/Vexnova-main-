import { lazy } from 'react'
import { Hero } from './Hero'
import { DeferredSection } from './DeferredSection'
import { Footer } from './Footer'
import { ImmersiveStory } from './ImmersiveStory'

const About = lazy(() => import('./About').then(({ About }) => ({ default: About })))
const Services = lazy(() => import('./Services').then(({ Services }) => ({ default: Services })))
const Team = lazy(() => import('./Team').then(({ Team }) => ({ default: Team })))
const Contact = lazy(() => import('./Contact').then(({ Contact }) => ({ default: Contact })))

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ overflow: 'visible' }}>
      <main className="relative" role="main" style={{ overflow: 'visible' }}>
        <section id="hero" aria-label="Hero section">
          <Hero />
        </section>
        <ImmersiveStory />
        <DeferredSection id="services" label="Services section" estimatedHeight={1100}>
          <Services />
        </DeferredSection>
        <DeferredSection id="about" label="About section" estimatedHeight={760}>
          <About />
        </DeferredSection>
        <DeferredSection id="team" label="Team section" estimatedHeight={760}>
          <Team />
        </DeferredSection>
        <DeferredSection id="contact" label="Contact section" estimatedHeight={680}>
          <Contact />
        </DeferredSection>
      </main>
      <Footer />
    </div>
  )
}
