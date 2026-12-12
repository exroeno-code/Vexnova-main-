import { Hero } from './Hero'
import { ImmersiveStory } from './ImmersiveStory'
import { Services } from './Services'
import { About } from './About'
import { Team } from './Team'
import { Contact } from './Contact'
import { Footer } from './Footer'

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ overflow: 'visible' }}>
      <main className="relative" role="main" style={{ overflow: 'visible' }}>
        <section id="hero" aria-label="Hero section">
          <Hero />
        </section>
        <ImmersiveStory />
        <Services />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
