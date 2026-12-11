import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { immersiveStorySteps } from './immersiveStoryConfig'

export function ImmersiveStory() {
  const reducedMotion = useReducedMotion()
  const storySectionRef = useRef<HTMLElement | null>(null)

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
    document.getElementById(immersiveStorySteps[index].id)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      ref={storySectionRef}
      id="immersive-story"
      className="relative isolate min-h-[300svh] bg-transparent text-white"
      aria-label="Mission, vision, and technologies"
    >
      <div className="pointer-events-none sticky top-0 z-0 h-screen overflow-hidden bg-transparent" aria-hidden="true" />

      <div className="relative z-10 -mt-[100vh]">
        {immersiveStorySteps.map((step, index) => {
          const isLastStep = index === immersiveStorySteps.length - 1
          const headingId = `${step.id}-heading`

          return (
            <article
              key={step.id}
              id={step.id}
              aria-labelledby={headingId}
              className="flex min-h-screen items-center justify-center px-6 sm:px-10 lg:px-16"
            >
              <div className={`mx-auto w-full text-center ${isLastStep ? 'max-w-5xl' : 'max-w-4xl'}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300 sm:text-sm">
                  {step.eyebrow}
                </p>
                <h2
                  id={headingId}
                  className={`mx-auto mt-5 font-black leading-[1.02] tracking-[-0.045em] ${isLastStep ? 'max-w-6xl text-4xl sm:text-6xl lg:text-7xl' : 'max-w-5xl text-3xl sm:text-5xl lg:text-6xl xl:text-7xl'}`}
                >
                  {step.title}
                </h2>
                <p className={`mx-auto mt-6 text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg ${isLastStep ? 'max-w-2xl' : 'max-w-xl'}`}>
                  {step.description}
                </p>
                <button
                  type="button"
                  onClick={() => isLastStep ? scrollToServices() : scrollToStep(index + 1)}
                  className={`mt-9 inline-flex min-h-12 items-center rounded-full border border-white px-6 py-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:text-base ${isLastStep ? 'bg-transparent text-white hover:bg-white hover:text-black' : 'bg-white text-black hover:bg-white/80'}`}
                >
                  {step.nextLabel}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
