'use client'

import { LazyMotion, m as motion } from 'framer-motion'
import { Menu, UserRound, X } from 'lucide-react'
import { useCallback, useState, useRef, useEffect } from 'react'

const loadMotionFeatures = () => import('./heroMotionFeatures').then(({ default: features }) => features)
const HIGH_QUALITY_MIN_DOWNLINK_MBPS = 3
const HERO_VIDEO_SCENES = [
  {
    id: 'home',
    label: 'Home',
    desktopSrc: '/hero-high.mp4',
    lowBandwidthSrc: '/hero-mobile.mp4',
    poster: '/hero-poster.webp',
    objectPosition: '100% center',
  },
  {
    id: 'mission',
    label: 'Mission',
    desktopSrc: '/videos/hero-scene-mission.mp4',
    lowBandwidthSrc: '/videos/hero-scene-mission.mp4',
    poster: undefined,
    objectPosition: 'center',
  },
  {
    id: 'vision',
    label: 'Vision',
    desktopSrc: '/videos/hero-scene-vision.mp4',
    lowBandwidthSrc: '/videos/hero-scene-vision.mp4',
    poster: undefined,
    objectPosition: 'center',
  },
  {
    id: 'technologies',
    label: 'Technologies',
    desktopSrc: '/videos/hero-scene-technologies.mp4',
    lowBandwidthSrc: '/videos/hero-scene-technologies.mp4',
    poster: undefined,
    objectPosition: 'center',
  },
] as const

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const sceneVideoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const activeSceneRef = useRef(0)
  const shouldPlayVideoRef = useRef(false)
  const [activeScene, setActiveScene] = useState(0)
  const [isStageVisible, setIsStageVisible] = useState(true)
  const [isVideoPaused, setIsVideoPaused] = useState(false)
  const [playbackReady, setPlaybackReady] = useState(false)
  activeSceneRef.current = activeScene

  const playSceneVideo = useCallback((sceneIndex: number) => {
    const video = sceneVideoRefs.current[sceneIndex]
    const source = video?.querySelector('source')
    if (!video || !source) return

    const playWhenReady = () => {
      if (activeSceneRef.current === sceneIndex && shouldPlayVideoRef.current && video.paused) {
        void video.play().catch(() => undefined)
      }
    }

    if (!source.hasAttribute('src')) {
      const connection = (navigator as Navigator & { connection?: { downlink?: number; saveData?: boolean } }).connection
      const downlink = connection?.downlink
      const smallViewport = window.matchMedia('(max-width: 1023px)').matches
      const useLowBandwidthRendition = Boolean(source.dataset['lowBandwidthSrc']) &&
        (smallViewport || connection?.saveData === true || typeof downlink !== 'number' || downlink < HIGH_QUALITY_MIN_DOWNLINK_MBPS)
      const deferredSrc = useLowBandwidthRendition ? source.dataset['lowBandwidthSrc'] : source.dataset['desktopSrc']
      if (!deferredSrc) return
      source.type = 'video/mp4'
      source.src = deferredSrc
      video.addEventListener('loadeddata', playWhenReady, { once: true })
      video.addEventListener('canplay', playWhenReady, { once: true })
      video.load()
    }

    playWhenReady()
  }, [])

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50) // Show background after 50px scroll
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Let the poster and critical page content paint before fetching the active background video.
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) setIsVideoPaused(true)
    const videoStartTimer = window.setTimeout(() => setPlaybackReady(true), 1200)
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsVideoPaused(true)
    }
    motionPreference.addEventListener?.('change', handleMotionPreferenceChange)

    return () => {
      window.clearTimeout(videoStartTimer)
      motionPreference.removeEventListener?.('change', handleMotionPreferenceChange)
    }
  }, [])

  // Map normal document scrolling across the hero and existing story to the active scene.
  useEffect(() => {
    let frame = 0
    const updateActiveScene = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const hero = document.getElementById('hero')
        const story = document.getElementById('immersive-story')
        if (!hero || !story) return

        const start = hero.getBoundingClientRect().top + window.scrollY
        const end = story.getBoundingClientRect().bottom + window.scrollY
        const distance = Math.max(1, end - start)
        const progress = Math.max(0, Math.min(0.999999, (window.scrollY - start) / distance))
        setActiveScene(Math.floor(progress * HERO_VIDEO_SCENES.length))
        setIsStageVisible(window.scrollY + window.innerHeight > start && window.scrollY < end)
      })
    }

    updateActiveScene()
    window.addEventListener('scroll', updateActiveScene, { passive: true })
    window.addEventListener('resize', updateActiveScene)
    return () => {
      window.removeEventListener('scroll', updateActiveScene)
      window.removeEventListener('resize', updateActiveScene)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Only fetch and play the active scene while its pinned stage is visible.
  useEffect(() => {
    shouldPlayVideoRef.current = playbackReady && !isVideoPaused && isStageVisible
    sceneVideoRefs.current.forEach((video, index) => {
      if (!video) return
      if (index === activeScene && shouldPlayVideoRef.current) {
        playSceneVideo(index)
      } else {
        video.pause()
      }
    })
  }, [activeScene, isStageVisible, isVideoPaused, playbackReady, playSceneVideo])

  const scrollToScene = (sceneIndex: number) => {
    const hero = document.getElementById('hero')
    const story = document.getElementById('immersive-story')
    if (!hero || !story) return

    const start = hero.getBoundingClientRect().top + window.scrollY
    const end = story.getBoundingClientRect().bottom + window.scrollY
    const target = start + ((sceneIndex + 0.5) / HERO_VIDEO_SCENES.length) * Math.max(0, end - start)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' })
  }



  // Handle body scroll lock when mobile menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobileMenuOpen])

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      window.addEventListener('scroll', handleScroll)
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isMobileMenuOpen])



  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <div className="relative isolate h-screen w-full overflow-hidden bg-black">
      {HERO_VIDEO_SCENES.map((scene, index) => (
        <video
          key={scene.id}
          id={index === 0 ? 'hero-background-video' : undefined}
          ref={(element) => { sceneVideoRefs.current[index] = element }}
          className={`fixed inset-0 z-0 h-screen w-full object-cover pointer-events-none transition-opacity duration-300 ${isStageVisible && activeScene === index ? 'opacity-100' : 'opacity-0'}`}
          style={{ objectPosition: scene.objectPosition }}
          poster={scene.poster}
          preload="none"
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source
            data-desktop-src={scene.desktopSrc}
            data-desktop-type="video/mp4"
            data-low-bandwidth-src={scene.lowBandwidthSrc}
            data-low-bandwidth-type="video/mp4"
          />
        </video>
      ))}

      {/* Full-Width Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 w-full z-[110]"
      >
        <div
          className={`w-full px-6 sm:px-8 lg:px-12 py-4 transition-all duration-300 ease-out ${
            isScrolled
              ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
              : 'bg-transparent'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center cursor-pointer"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <span className="font-bagel text-white text-base sm:text-xl tracking-wider">VEXNOVA LABS</span>
            </motion.div>

            {/* Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#hero"
                className="text-white hover:text-white/80 font-medium gentle-animation hover:scale-105"
              >
                Home
              </a>
              <a
                href="#services"
                className="text-white hover:text-white/80 font-medium gentle-animation hover:scale-105"
              >
                Services
              </a>
              <a
                href="#about"
                className="text-white hover:text-white/80 font-medium gentle-animation hover:scale-105"
              >
                About
              </a>
              <a
                href="/team"
                className="text-white hover:text-white/80 font-medium gentle-animation hover:scale-105"
              >
                Team
              </a>
              <a
                href="#contact"
                className="text-white hover:text-white/80 font-medium gentle-animation hover:scale-105"
              >
                Contact
              </a>
              <button
                type="button"
                aria-label="Join us"
                className="text-white hover:text-white/80 font-medium gentle-animation hover:scale-105"
              >
                Join us
              </button>
            </div>

            {/* Right Side - Video Controls + CTA + Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-3 relative">
              {/* Visual-only account icon */}
              <button
                type="button"
                aria-label="Account"
                className="p-2 text-white transition hover:text-white/80 cursor-default"
              >
                <UserRound className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </button>

              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden border-0 bg-transparent p-3 rounded-full text-white shadow-none backdrop-filter-none hover:bg-white/10 active:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent gentle-animation cursor-pointer z-[120] relative"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-md z-[80] cursor-pointer"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: '0%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="md:hidden fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-black/90 backdrop-blur-xl border-l border-white/10 z-[90] mobile-menu-panel pointer-events-auto"
        role="navigation"
        aria-label="Mobile navigation"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col h-full">
          {/* Close Button at the top */}
          <div className="flex justify-end p-4">
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="glass-effect p-3 rounded-full text-white hover:bg-white/20 active:bg-white/30 gentle-animation cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col px-6 pb-6 h-full">
            {/* Mobile Navigation Links */}
            <div className="flex flex-col space-y-4 text-white">
              <a
                href="#hero"
                className="mobile-menu-link px-4 py-3 hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#services"
                className="mobile-menu-link px-4 py-3 hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#about"
                className="mobile-menu-link px-4 py-3 hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="/team"
                className="mobile-menu-link px-4 py-3 hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Team
              </a>
              <a
                href="#contact"
                className="mobile-menu-link px-4 py-3 hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <button
                type="button"
                aria-label="Join us"
                className="mobile-menu-link w-full px-4 py-3 text-left text-white hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20 cursor-default"
              >
                Join us
              </button>
            </div>

            {/* Mobile CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.getElementById('services')
                contactSection?.scrollIntoView({ behavior: 'smooth' })
                setIsMobileMenuOpen(false)
              }}
              className="bg-red-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-red-700 active:bg-red-800 gentle-animation mt-8 cursor-pointer"
            >
              Explore Services
            </motion.button>
          </div>
        </div>
      </motion.div>
      )}



      {/* Big Studio Title - Lower Left */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-6 sm:left-8 lg:left-12 z-40"
      >
        <div className="max-w-2xl">
          <h1 aria-label="VEXNOVA LABS Technology for Your Business" className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-tight text-white">
            <span className="block">VEXNOVA LABS</span>{' '}
            <span className="block">Technology for Your Business</span>
          </h1>
          <p className="text-background mt-4 max-w-xl text-base sm:text-lg">Practical technology for everyday business needs.</p>
        </div>
      </motion.div>


    </div>
    {isStageVisible && (
      <>
        <div className="fixed right-5 top-1/2 z-[70] flex -translate-y-1/2 flex-col gap-2" role="group" aria-label="Choose a hero scene">
          {HERO_VIDEO_SCENES.map((scene, index) => (
            <button
              key={scene.id}
              type="button"
              aria-label={`Go to ${scene.label} scene`}
              aria-pressed={activeScene === index}
              onClick={() => scrollToScene(index)}
              className="flex h-5 w-5 items-center justify-center rounded-full focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className={`h-2 w-2 rounded-full bg-white transition-opacity duration-300 ${activeScene === index ? 'opacity-100' : 'opacity-30 hover:opacity-70'}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={isVideoPaused ? 'Play background video' : 'Pause background video'}
          aria-pressed={isVideoPaused}
          onClick={() => setIsVideoPaused((paused) => !paused)}
          className="fixed bottom-6 right-6 z-[70] rounded-full border border-white/70 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
        >
          {isVideoPaused ? 'Play video' : 'Pause video'}
        </button>
      </>
    )}
    </LazyMotion>
  )
}
