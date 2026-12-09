'use client'

import { FaLinkedinIn } from 'react-icons/fa6'
import { SiInstagram, SiWhatsapp, SiX, SiYoutube } from 'react-icons/si'

export function Footer() {
  const aiTools = [
    'Computer Setup',
    'Network Installation',
    'Computer & Network Repairs',
    'AI Workflow Audit',
    'Business Systems',
    'Payments & Financial Systems',
    'Websites & Automation',
    'Training & Education',
    'AI, VR/AR Concepts'
  ]

  return (
    <footer className="relative py-20 bg-foreground text-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-4">
            <div>
              <div className="font-bagel text-background text-3xl tracking-wider mb-4">
                VEXNOVA LABS
              </div>
              <p className="text-background/70 leading-relaxed mb-6">
                Computer and network support, business systems, websites, automation, training, and AI workflow audits.
              </p>
              <div className="flex items-center flex-wrap gap-6">
                <a href="#hero">Home</a>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="mt-6 flex items-center gap-3" role="group" aria-label="Social media platforms">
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
                <span aria-label="X" title="X" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-white/10 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:transition-none">
                  <SiX size={17} aria-hidden="true" />
                </span>
                <span aria-label="LinkedIn" title="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A66C2]/50 text-[#0A66C2] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-[#0A66C2]/10 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:transition-none">
                  <FaLinkedinIn size={18} aria-hidden="true" />
                </span>
                <span aria-label="YouTube" title="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF0000]/50 text-[#FF0000] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-[#FF0000]/10 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:transition-none">
                  <SiYoutube size={20} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          {/* Tools We Use Section */}
          <div className="col-span-1 md:col-span-8">
            <div>
              <h4 className="font-black text-2xl text-background mb-4">SERVICES & IDEAS</h4>
              
              {/* AI Tools Description */}
              <p className="text-background/70 text-base mb-8 leading-relaxed">
                Computer Setup, Network Installation, Repairs, and AI Workflow Audit are confirmed launch services. Other offerings are available to discuss or future concepts; inclusion is not a promise of readiness.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {aiTools.map((tool, index) => (
                  <div
                    key={tool}
                    className="text-background/80 hover:text-background gentle-animation text-sm font-medium"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Simplified */}
        <div className="border-t border-background/20 pt-8 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-background/70">
              © 2026 VEXNOVA LABS. All rights reserved.
            </div>
            <nav aria-label="Legal information" className="flex items-center gap-6 text-sm text-background/70">
              <a href="/privacy" className="underline-offset-4 hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                Privacy
              </a>
              <a href="/terms" className="underline-offset-4 hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                Terms
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
