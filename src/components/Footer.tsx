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
        <div className="grid grid-cols-12 gap-12">
          {/* Logo and Description */}
          <div className="col-span-12 md:col-span-4">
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80 transition-colors hover:border-background/50 hover:text-background"
                >
                  <SiWhatsapp size={19} aria-hidden="true" />
                </a>
                <span aria-label="Instagram" title="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80">
                  <SiInstagram size={19} aria-hidden="true" />
                </span>
                <span aria-label="X" title="X" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80">
                  <SiX size={17} aria-hidden="true" />
                </span>
                <span aria-label="LinkedIn" title="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80">
                  <FaLinkedinIn size={18} aria-hidden="true" />
                </span>
                <span aria-label="YouTube" title="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 text-background/80">
                  <SiYoutube size={20} aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          {/* Tools We Use Section */}
          <div className="col-span-12 md:col-span-8">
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
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-background/70 mb-4 md:mb-0">
              © 2026 VEXNOVA LABS. All rights reserved.
            </div>
            <div className="text-sm text-background/70">
              <a href="https://wa.me/254798303978" target="_blank" rel="noopener noreferrer">WhatsApp: 0798303978</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
