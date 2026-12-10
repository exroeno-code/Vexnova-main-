import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Lightbulb, MessageCircle, Route } from 'lucide-react'

const whatsappHref = 'https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%27d%20like%20to%20enquire%20about%20a%20service.'

const cardTransition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1] as const,
}

export function Contact() {
  const reducedMotion = useReducedMotion()
  const reveal = reducedMotion ? undefined : { opacity: 1, y: 0 }

  return (
    <section className="relative overflow-hidden bg-card/30 py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-24 top-32 h-56 w-56 rounded-full bg-enquiry-pink/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-enquiry-blue/30 blur-3xl" aria-hidden="true" />

      <div className="container relative mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-14 text-center sm:mb-16">
          <div className="mb-6 inline-flex items-center gap-3">
            <div className="h-3 w-3 animate-pulse rounded-full bg-accent-emerald" aria-hidden="true" />
            <span className="text-sm font-semibold text-muted-foreground">Let&apos;s Discuss Your Needs</span>
            <div className="h-3 w-3 animate-pulse rounded-full bg-accent-blue" aria-hidden="true" />
          </div>

          <h2 className="mb-8 text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            <span className="block">Request a Service</span>
          </h2>

          <p className="mx-auto max-w-4xl text-xl leading-relaxed text-muted-foreground sm:text-2xl lg:text-3xl">
            Choose a service, describe what you need, and discuss scope and next steps with VEXNOVA LABS.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch lg:gap-0">
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={reveal}
            viewport={{ once: true, amount: 0.25 }}
            transition={cardTransition}
            whileHover={reducedMotion ? undefined : { y: -8, scale: 1.01 }}
            whileTap={reducedMotion ? undefined : { scale: 0.995 }}
            className="relative z-20 overflow-hidden rounded-[2rem] bg-enquiry-purple p-8 text-white shadow-2xl shadow-enquiry-purple/20 transition-shadow duration-300 hover:shadow-enquiry-purple/30 sm:p-10 md:col-span-2 md:min-h-[25rem] lg:col-span-7 lg:mr-[-2rem] lg:min-h-[28rem]"
          >
            <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border-[22px] border-enquiry-pink/50" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-8 right-8 h-5 w-5 rounded-full bg-enquiry-yellow" aria-hidden="true" />

            <div className="relative flex h-full flex-col">
              <div className="mb-10 flex items-start justify-between gap-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-enquiry-light text-enquiry-ink shadow-lg">
                  <MessageCircle className="h-8 w-8" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/80">
                  Start here
                </span>
              </div>

              <div className="max-w-xl">
                <h3 className="text-3xl font-black leading-tight sm:text-4xl">Tell us what you&apos;re building.</h3>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
                  Contact VEXNOVA LABS directly on 0798303978. Tell us your name, the service you&apos;re interested in, and what you need help with.
                </p>
              </div>

              <div className="mt-auto pt-10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-enquiry-light px-5 py-4 text-lg font-black text-enquiry-ink transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-enquiry-purple"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </a>
                <p className="mt-4 text-center text-sm leading-relaxed text-white/70">
                  Opens WhatsApp in a new tab. Review and send your message there — no account is needed to enquire.
                </p>
              </div>
            </div>
          </motion.article>

          <div className="relative z-10 grid grid-cols-1 gap-6 pt-0 md:col-span-2 md:grid-cols-2 lg:col-span-5 lg:flex lg:flex-col lg:gap-8 lg:pl-8 lg:pt-10">
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 28, rotate: -3 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, rotate: -3 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ...cardTransition, delay: reducedMotion ? 0 : 0.12 }}
              whileHover={reducedMotion ? undefined : { y: -10, rotate: -1, scale: 1.015 }}
              whileTap={reducedMotion ? undefined : { scale: 0.99 }}
              tabIndex={0}
              className="group rounded-[1.75rem] bg-enquiry-pink p-7 text-enquiry-ink shadow-xl shadow-enquiry-pink/20 outline-none transition-shadow duration-300 hover:shadow-enquiry-pink/35 focus-visible:ring-2 focus-visible:ring-enquiry-purple focus-visible:ring-offset-4 lg:rotate-[-3deg]"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-enquiry-light/70">
                  <Lightbulb className="h-6 w-6" aria-hidden="true" />
                </div>
                <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-black">Project discussion</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-enquiry-ink/75">
                Choose a service and describe the outcome you want to create.
              </p>
            </motion.article>

            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 28, rotate: 2 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, rotate: 2 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ...cardTransition, delay: reducedMotion ? 0 : 0.22 }}
              whileHover={reducedMotion ? undefined : { y: -10, rotate: 1, scale: 1.015 }}
              whileTap={reducedMotion ? undefined : { scale: 0.99 }}
              tabIndex={0}
              className="group rounded-[1.75rem] bg-enquiry-blue p-7 text-enquiry-ink shadow-xl shadow-enquiry-blue/20 outline-none transition-shadow duration-300 hover:shadow-enquiry-blue/35 focus-visible:ring-2 focus-visible:ring-enquiry-purple focus-visible:ring-offset-4 lg:rotate-[2deg]"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-enquiry-light/70">
                  <Route className="h-6 w-6" aria-hidden="true" />
                </div>
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-black">Next steps</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-enquiry-ink/75">
                We&apos;ll discuss scope and shape a clear way forward together.
              </p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  )
}
