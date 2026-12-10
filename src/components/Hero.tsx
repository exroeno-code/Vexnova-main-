'use client'

import { LazyMotion, m as motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useCallback, useState, useRef, useEffect } from 'react'

const loadMotionFeatures = () => import('./heroMotionFeatures').then(({ default: features }) => features)
const SLOW_CONNECTION_MAX_DOWNLINK_MBPS = 3

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const startVideo = useCallback(() => {
    const video = videoRef.current
    const source = video?.querySelector('source')
    if (!video || !source) return

    if (!source.hasAttribute('src')) {
      // Pick one rendition: slow connection -> light 720p, portrait phone/tablet -> portrait crop, otherwise 1080p.
      const downlink = (navigator as Navigator & { connection?: { downlink?: number } }).connection?.downlink
      const slowConnection = typeof downlink === 'number' && downlink < SLOW_CONNECTION_MAX_DOWNLINK_MBPS
      const portraitScreen = window.matchMedia('(max-width: 1023px) and (orientation: portrait)').matches
      const deferredSrc = slowConnection
        ? source.dataset.lowSrc
        : portraitScreen ? source.dataset.mobileSrc : source.dataset.desktopSrc
      const mediaType = slowConnection
        ? source.dataset.lowType
        : portraitScreen ? source.dataset.mobileType : source.dataset.desktopType
      if (!deferredSrc || !mediaType) return
      source.type = mediaType
      source.src = deferredSrc
      video.load()
    }

    if (video.paused) void video.play().catch(() => undefined)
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

  // Load the large background video after first paint, unless motion/data saving is preferred.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.volume = 0
    video.muted = true
    video.defaultMuted = true

    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }).connection
    const reducedData = connection?.saveData || connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || reducedData) return

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (handle: number) => void
    }
    let idleHandle: number | undefined
    let delayedLoadTimer: number | undefined
    const scheduleAfterLoad = () => {
      delayedLoadTimer = window.setTimeout(() => {
        if (idleWindow.requestIdleCallback) idleHandle = idleWindow.requestIdleCallback(startVideo, { timeout: 2500 })
        else startVideo()
      }, 1800)
    }

    if (document.readyState === 'complete') scheduleAfterLoad()
    else window.addEventListener('load', scheduleAfterLoad, { once: true })

    return () => {
      window.removeEventListener('load', scheduleAfterLoad)
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle)
      if (delayedLoadTimer !== undefined) window.clearTimeout(delayedLoadTimer)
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
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background video: 1080p desktop, portrait crop for phones, light 720p for slow connections */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-[80%_center] lg:object-center"
        poster="/hero-poster.webp"
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source
          data-desktop-src="/hero-desktop.mp4"
          data-desktop-type="video/mp4"
          data-mobile-src="/hero-mobile.mp4"
          data-mobile-type="video/mp4"
          data-low-src="/hero-low.mp4"
          data-low-type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Dark gradient so the navbar and headline stay readable over any frame */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45" aria-hidden="true" />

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
                href="#team"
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
            </div>

            {/* Right Side - Video Controls + CTA + Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-3 relative">
              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden glass-effect p-3 rounded-full text-white hover:bg-white/20 active:bg-white/30 gentle-animation cursor-pointer z-[120] relative"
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
                href="#team"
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
    </LazyMotion>
  )
}
