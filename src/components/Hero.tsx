'use client'

import { LazyMotion, m as motion } from 'framer-motion'
import { Menu, UserRound, X } from 'lucide-react'
import { useCallback, useState, useRef, useEffect } from 'react'

const loadMotionFeatures = () => import('./heroMotionFeatures').then(({ default: features }) => features)
const HIGH_QUALITY_MIN_DOWNLINK_MBPS = 3

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const startVideo = useCallback(() => {
    const video = videoRef.current
    const source = video?.querySelector('source')
    if (!video || !source) return

    const playWhenReady = () => {
      if (video.paused) void video.play().catch(() => undefined)
    }

    if (!source.hasAttribute('src')) {
      const connection = (navigator as Navigator & { connection?: { downlink?: number; saveData?: boolean } }).connection
      const downlink = connection?.downlink
      const smallViewport = window.matchMedia('(max-width: 1023px)').matches
      const useLowBandwidthRendition = Boolean(source.dataset['lowBandwidthSrc']) &&
        (smallViewport || connection?.saveData === true || typeof downlink !== 'number' || downlink < HIGH_QUALITY_MIN_DOWNLINK_MBPS)
      const deferredSrc = useLowBandwidthRendition ? source.dataset['lowBandwidthSrc'] : source.dataset['desktopSrc']
      const mediaType = useLowBandwidthRendition ? source.dataset['lowBandwidthType'] : source.dataset['desktopType']
      if (!deferredSrc || !mediaType) return
      source.type = mediaType
      source.src = deferredSrc
      video.addEventListener('loadeddata', playWhenReady, { once: true })
      video.addEventListener('canplay', playWhenReady, { once: true })
      video.load()
      playWhenReady()
      return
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

  // Let the poster and critical page content paint before fetching the background video.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.volume = 0
    video.muted = true
    video.defaultMuted = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const videoStartTimer = window.setTimeout(startVideo, 1200)

    return () => {
      window.clearTimeout(videoStartTimer)
      video.pause()
    }
  }, [startVideo])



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
      {/* MASSIVE VIDEO - Takes up 95% of space */}
      <video
        id="hero-background-video"
        ref={videoRef}
        className="fixed inset-0 -z-10 h-screen w-full object-cover pointer-events-none"
        style={{ objectPosition: '100% center' }}
        poster="/hero-poster.webp"
        preload="none"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source
          data-desktop-src="/hero-high.mp4"
          data-desktop-type="video/mp4"
          data-high-bandwidth-mobile-src="/hero-high.mp4"
          data-high-bandwidth-mobile-type="video/mp4"
          data-low-bandwidth-src="/hero-mobile.mp4"
          data-low-bandwidth-type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Full-Width Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 w-full z-[110]"
      >
        <div className={`flex h-16 w-full items-center border-b border-black/10 px-[clamp(1.25rem,5vw,4.5rem)] transition-shadow duration-300 ${isScrolled ? 'bg-hero-nav-bg shadow-sm' : 'bg-hero-nav-bg shadow-none'}`}>
          <div className="flex w-full items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center cursor-pointer"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <span className="font-sans text-hero-nav-foreground text-base sm:text-lg font-semibold tracking-tight">VEXNOVA LABS</span>
            </motion.div>

            {/* Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#hero"
                className="text-hero-nav-foreground hover:text-hero-nav-foreground/70 font-medium gentle-animation hover:scale-105"
              >
                Home
              </a>
              <a
                href="#services"
                className="text-hero-nav-foreground hover:text-hero-nav-foreground/70 font-medium gentle-animation hover:scale-105"
              >
                Services
              </a>
              <a
                href="#about"
                className="text-hero-nav-foreground hover:text-hero-nav-foreground/70 font-medium gentle-animation hover:scale-105"
              >
                About
              </a>
              <a
                href="/team"
                className="text-hero-nav-foreground hover:text-hero-nav-foreground/70 font-medium gentle-animation hover:scale-105"
              >
                Team
              </a>
              <a
                href="#contact"
                className="text-hero-nav-foreground hover:text-hero-nav-foreground/70 font-medium gentle-animation hover:scale-105"
              >
                Contact
              </a>
              <button
                type="button"
                aria-label="Join us"
                className="text-hero-nav-foreground hover:text-hero-nav-foreground/70 font-medium gentle-animation hover:scale-105"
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
                className="p-2 text-hero-nav-foreground transition hover:text-hero-nav-foreground/70 cursor-default"
              >
                <UserRound className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </button>

              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden border-0 bg-transparent p-3 rounded-full text-hero-nav-foreground shadow-none backdrop-filter-none hover:bg-black/5 active:bg-black/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white gentle-animation cursor-pointer z-[120] relative"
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
        className="md:hidden fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white border-l border-black/10 shadow-2xl z-[90] mobile-menu-panel pointer-events-auto"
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
              className="p-3 rounded-full text-hero-nav-foreground hover:bg-black/5 active:bg-black/10 gentle-animation cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col px-6 pb-6 h-full">
            {/* Mobile Navigation Links */}
            <div className="flex flex-col space-y-4 text-hero-nav-foreground">
              <a
                href="#hero"
                className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#services"
                className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#about"
                className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="/team"
                className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Team
              </a>
              <a
                href="#contact"
                className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <button
                type="button"
                aria-label="Join us"
                className="mobile-menu-link w-full px-4 py-3 text-left text-hero-nav-foreground hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10 cursor-default"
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
              className="bg-hero-accent text-white font-semibold px-6 py-3 rounded-full hover:brightness-95 active:brightness-90 gentle-animation mt-8 cursor-pointer"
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
        className="absolute bottom-12 left-5 sm:left-8 lg:left-12 z-40 max-w-[calc(100vw-2.5rem)]"
      >
        <div className="max-w-6xl">
          <h1 aria-label="VEXNOVA LABS Technology for Your Business" className="font-sans text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
            <span className="block">VEXNOVA LABS</span>{' '}
            <span className="block">Technology for Your Business</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">Practical technology for everyday business needs.</p>
        </div>
      </motion.div>


    </div>
    </LazyMotion>
  )
}
