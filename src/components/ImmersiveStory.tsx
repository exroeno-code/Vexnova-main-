import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type StoryStep = {
  id: string
  eyebrow: string
  title: string
  description: string
  nextLabel: string
}

const steps: StoryStep[] = [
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

export function ImmersiveStory() {
  const reducedMotion = useReducedMotion()
  const storySectionRef = useRef<HTMLElement | null>(null)
  const stepRefs = useRef<Array<HTMLElement | null>>([])
  const [activeStep, setActiveStep] = useState(0)
  const currentStep = steps[activeStep]

  useEffect(() => {
    const observedSteps = stepRefs.current.filter(Boolean) as HTMLElement[]
    if (!observedSteps.length) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = observedSteps.indexOf(visible.target as HTMLElement)
        if (index >= 0) setActiveStep(index)
      },
      { threshold: [0.35, 0.6, 0.85], rootMargin: '-12% 0px -12% 0px' },
    )

    observedSteps.forEach(step => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = document.getElementById('hero-background-video') as HTMLVideoElement | null
    if (!video || reducedMotion) return
    void video.play().catch(() => undefined)
  }, [reducedMotion])

  useEffect(() => {
    const video = document.getElementById('hero-background-video') as HTMLVideoElement | null
    const storySection = storySectionRef.current
    if (!video || !storySection) return

    const updateVideoVisibility = () => {
      const storyHasEnded = storySection.getBoundingClientRect().bottom <= 0
      video.classList.toggle('opacity-0', storyHasEnded)
      video.classList.toggle('invisible', storyHasEnded)
      if (storyHasEnded) {
          video.pause()
      } else if (!reducedMotion && video.paused) {
          void video.play().catch(() => undefined)
      }
    }

    updateVideoVisibility()
    window.addEventListener('scroll', updateVideoVisibility, { passive: true })
    window.addEventListener('resize', updateVideoVisibility)
    return () => {
      window.removeEventListener('scroll', updateVideoVisibility)
      window.removeEventListener('resize', updateVideoVisibility)
    }
  }, [reducedMotion])

  const scrollToStep = (index: number) => {
    stepRefs.current[index]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
  }

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const isTechnologiesStep = currentStep.id === 'technologies-story'

  return (
    <section ref={storySectionRef} id="technologies-story" className="relative isolate min-h-[300svh] bg-transparent text-white" aria-label="Mission, vision, and technologies">
      <div className="sticky top-0 z-0 h-screen overflow-hidden bg-transparent">
        <div className="relative z-10 flex h-full items-center justify-center px-6 sm:px-10 lg:px-16">
          <motion.div
            key={currentStep.id}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeOut' }}
            className={`mx-auto w-full text-center ${isTechnologiesStep ? 'max-w-5xl' : 'max-w-4xl'}`}
            aria-live="polite"
          >
            <h2 className={`mx-auto mt-5 font-black leading-[1.02] tracking-[-0.045em] ${isTechnologiesStep ? 'max-w-6xl text-4xl sm:text-6xl lg:text-7xl' : 'max-w-5xl text-3xl sm:text-5xl lg:text-6xl xl:text-7xl'}`}>{currentStep.title}</h2>
            <p className={`mx-auto mt-6 text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg ${isTechnologiesStep ? 'max-w-2xl' : 'max-w-xl'}`}>{currentStep.description}</p>
            <button
              type="button"
              onClick={() => activeStep < steps.length - 1 ? scrollToStep(activeStep + 1) : scrollToServices()}
              className={`mt-9 inline-flex min-h-12 items-center rounded-full border border-white px-6 py-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base ${isTechnologiesStep ? 'bg-transparent text-white hover:bg-white hover:text-black' : 'bg-white text-black hover:bg-white/80'}`}
            >
              {currentStep.nextLabel}
            </button>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 -mt-[100vh]" aria-hidden="true">
        {steps.map((step, index) => (
          <div
            key={step.id}
            id={step.id}
            ref={element => { stepRefs.current[index] = element }}
            className="flex min-h-screen items-center"
          >
            <span className="sr-only">{step.eyebrow}: {step.title} {step.description}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
