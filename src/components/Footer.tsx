'use client'

import { FaLinkedinIn } from 'react-icons/fa6'
import { SiInstagram, SiWhatsapp, SiX, SiYoutube } from 'react-icons/si'

const confirmedServices = [
  'Computer Setup',
  'Network Installation',
  'Computer & Network Repairs',
  'Business Systems',
  'Payments & Financial Systems',
  'AI Workflow Audit',
]

const emergingSolutions = [
  'Websites & Automation',
  'Training & Education',
  'AI, VR/AR Concepts',
]

const inactiveSocialClass =
  'flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/45'

export function Footer() {
  return (
    <footer className="relative bg-foreground py-16 text-background sm:py-20">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-4 xl:gap-8">
          <section aria-labelledby="footer-brand">
            <h2 id="footer-brand" className="mb-4 font-bagel text-3xl tracking-wider">
              VEXNOVA LABS
            </h2>
            <p className="mb-6 max-w-sm leading-relaxed text-background/70">
              Computer and network support, business systems, websites, automation, training, and AI workflow audits.
            </p>
            <div className="flex flex-wrap items-center gap-3" aria-label="Social profiles">
              <a
                href="https://wa.me/254798303978"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/50 text-[#25D366] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-[#25D366]/10 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:transition-none"
              >
                <SiWhatsapp size={19} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/vexnova.labs/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4405F]/50 text-[#E4405F] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-[#E4405F]/10 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:transition-none"
              >
                <SiInstagram size={19} aria-hidden="true" />
              </a>
              <span role="img" aria-label="X profile link not configured" title="X profile link not configured" className={inactiveSocialClass}>
                <SiX size={17} aria-hidden="true" />
              </span>
              <span role="img" aria-label="LinkedIn profile link not configured" title="LinkedIn profile link not configured" className={inactiveSocialClass}>
                <FaLinkedinIn size={18} aria-hidden="true" />
              </span>
              <span role="img" aria-label="YouTube profile link not configured" title="YouTube profile link not configured" className={inactiveSocialClass}>
                <SiYoutube size={20} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-xs text-background/45">Dimmed profiles are not linked yet.</p>
          </section>

          <nav aria-labelledby="footer-navigation">
            <h3 id="footer-navigation" className="mb-5 text-sm font-bold uppercase tracking-wider text-background/90">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-background/70">
              <li><a href="#hero" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Home</a></li>
              <li><a href="#about" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">About</a></li>
              <li><a href="#services" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Services</a></li>
              <li><a href="#contact" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Contact</a></li>
            </ul>
          </nav>

          <section aria-labelledby="footer-confirmed">
            <h3 id="footer-confirmed" className="mb-5 text-sm font-bold uppercase tracking-wider text-background/90">
              Available services
            </h3>
            <ul className="space-y-3 text-sm leading-relaxed text-background/75">
              {confirmedServices.map((service) => <li key={service}>{service}</li>)}
            </ul>
          </section>

          <section aria-labelledby="footer-emerging">
            <h3 id="footer-emerging" className="mb-5 text-sm font-bold uppercase tracking-wider text-background/90">
              Emerging solutions
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-background/55">
              Areas we can scope and develop with you.
            </p>
            <ul className="space-y-3 text-sm leading-relaxed text-background/65">
              {emergingSolutions.map((solution) => <li key={solution}>{solution}</li>)}
            </ul>
          </section>
        </div>

        <div className="mt-14 border-t border-background/20 pt-6 sm:mt-16 sm:pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-background/60">© 2026 VEXNOVA LABS. All rights reserved.</p>
            <nav aria-label="Legal information" className="flex items-center gap-6 text-sm text-background/60">
              <a href="/privacy" className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Privacy</a>
              <a href="/terms" className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Terms</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
