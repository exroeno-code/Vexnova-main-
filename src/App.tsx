import { lazy, Suspense } from 'react'
import { Hero } from './components/Hero'
import { DeferredSection } from './components/DeferredSection'
import { Footer } from './components/Footer'

const Portfolio = lazy(() => import('./components/Portfolio').then(({ Portfolio }) => ({ default: Portfolio })))
const Awards = lazy(() => import('./components/Awards').then(({ Awards }) => ({ default: Awards })))
const About = lazy(() => import('./components/About').then(({ About }) => ({ default: About })))
const Services = lazy(() => import('./components/Services').then(({ Services }) => ({ default: Services })))
const Team = lazy(() => import('./components/Team').then(({ Team }) => ({ default: Team })))
const Contact = lazy(() => import('./components/Contact').then(({ Contact }) => ({ default: Contact })))
const ResetPassword = lazy(() => import('./components/ResetPassword').then(({ ResetPassword }) => ({ default: ResetPassword })))
const PrivacyPolicy = lazy(() => import('./pages/LegalPages').then(({ PrivacyPolicy }) => ({ default: PrivacyPolicy })))
const TermsOfService = lazy(() => import('./pages/LegalPages').then(({ TermsOfService }) => ({ default: TermsOfService })))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteLoading() {
  return <main className="min-h-screen bg-background" role="status" aria-live="polite">Loading…</main>
}

export default function App() {
  if (window.location.pathname === '/reset-password') {
    return <Suspense fallback={<RouteLoading />}><ResetPassword /></Suspense>
  }
  if (window.location.pathname === '/privacy') {
    return <Suspense fallback={<RouteLoading />}><PrivacyPolicy /></Suspense>
  }
  if (window.location.pathname === '/terms') {
    return <Suspense fallback={<RouteLoading />}><TermsOfService /></Suspense>
  }
  if (window.location.pathname !== '/') {
    return <Suspense fallback={<RouteLoading />}><NotFound /></Suspense>
  }
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ overflow: 'visible' }}>
      <main className="relative" role="main" style={{ overflow: 'visible' }}>
        <section id="hero" aria-label="Hero section">
          <Hero />
        </section>
        <DeferredSection id="portfolio" label="Portfolio section" estimatedHeight={720}>
          <Portfolio />
        </DeferredSection>
        <DeferredSection id="awards" label="Awards section" estimatedHeight={640}>
          <Awards />
        </DeferredSection>
        <DeferredSection id="about" label="About section" estimatedHeight={760}>
          <About />
        </DeferredSection>
        <DeferredSection id="services" label="Services section" estimatedHeight={1100}>
          <Services />
        </DeferredSection>
        <DeferredSection id="team" label="Product Concepts section" estimatedHeight={900} reserveHeightWithPadding>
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
