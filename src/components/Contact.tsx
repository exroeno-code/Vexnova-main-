import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { ArrowUpRight, CircleCheckBig, ListChecks, MessageCircle, MessagesSquare } from 'lucide-react'

const whatsappHref = 'https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%27d%20like%20to%20enquire%20about%20a%20service.'
type CardId = 'whatsapp' | 'discussion' | 'next'

const cardTransition = {
  duration: 0.7,
  ease: [0.16, 1, 0.3, 1] as const,
}

const stackTransition = {
  type: 'spring' as const,
  stiffness: 190,
  damping: 24,
  mass: 0.8,
}

export function Contact() {
  const reducedMotion = useReducedMotion()
  const [activeCard, setActiveCard] = useState<CardId>('whatsapp')
  const reveal = reducedMotion ? undefined : { opacity: 1, y: 0 }
  const cardOrder: Record<CardId, number> = activeCard === 'whatsapp'
    ? { discussion: 1, whatsapp: 2, next: 3 }
    : activeCard === 'discussion'
      ? { whatsapp: 1, discussion: 2, next: 3 }
      : { discussion: 1, next: 2, whatsapp: 3 }

  function selectCard(card: CardId) {
    setActiveCard(card)
  }

  function handleCardKeyDown(event: React.KeyboardEvent<HTMLElement>, card: CardId) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectCard(card)
    }
  }

  function cardMotion(card: CardId, backgroundRotation: number) {
    const isActive = activeCard === card
    return reducedMotion
      ? { scale: 1, y: 0, rotate: 0, zIndex: isActive ? 30 : 10 }
      : { scale: isActive ? 1.05 : 0.96, y: isActive ? -10 : 0, rotate: isActive ? 0 : backgroundRotation, zIndex: isActive ? 30 : 10 }
  }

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

        <dl className="mx-auto mb-10 grid max-w-5xl grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-background/50 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
          <div><dt className="font-semibold text-foreground">Phone / WhatsApp</dt><dd className="mt-1 text-muted-foreground">+254 798 303 978</dd></div>
          <div><dt className="font-semibold text-foreground">Email</dt><dd className="mt-1 text-muted-foreground">[EMAIL]</dd></div>
          <div><dt className="font-semibold text-foreground">Location / service area</dt><dd className="mt-1 text-muted-foreground">[CITY / SERVICE AREA]</dd></div>
          <div><dt className="font-semibold text-foreground">Business hours</dt><dd className="mt-1 text-muted-foreground">[HOURS]</dd></div>
        </dl>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-center lg:gap-0">
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={reveal}
            viewport={{ once: true, amount: 0.25 }}
            layout={!reducedMotion}
            layoutId="contact-card-whatsapp"
            animate={cardMotion('whatsapp', 0)}
            whileHover={reducedMotion ? undefined : { y: -14 }}
            whileTap={reducedMotion ? undefined : { scale: 1.02 }}
            onClick={() => selectCard('whatsapp')}
            onKeyDown={event => handleCardKeyDown(event, 'whatsapp')}
            role="button"
            tabIndex={0}
            aria-pressed={activeCard === 'whatsapp'}
            aria-label="Bring WhatsApp enquiry card to the front"
            style={{ order: cardOrder.whatsapp }}
            transition={{ default: cardTransition, layout: stackTransition }}
            className="relative z-20 order-1 cursor-pointer overflow-hidden rounded-[2rem] bg-enquiry-purple p-8 text-white shadow-2xl shadow-enquiry-purple/20 transition-shadow duration-300 hover:shadow-enquiry-purple/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-enquiry-pink focus-visible:ring-offset-4 sm:p-10 md:col-span-2 md:min-h-[25rem] lg:order-2 lg:col-span-1 lg:min-h-[34rem] lg:aspect-[0.78]"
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
                  onClick={event => event.stopPropagation()}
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

          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            layout={!reducedMotion}
            layoutId="contact-card-discussion"
            animate={cardMotion('discussion', -3)}
            whileHover={reducedMotion ? undefined : { y: -14 }}
            whileTap={reducedMotion ? undefined : { scale: 1.02 }}
            transition={{ default: cardTransition, layout: stackTransition }}
            onClick={() => selectCard('discussion')}
            onKeyDown={event => handleCardKeyDown(event, 'discussion')}
            role="button"
            aria-pressed={activeCard === 'discussion'}
            aria-label="Bring project discussion card to the front"
            style={{ order: cardOrder.discussion }}
            tabIndex={0}
            className="group order-2 cursor-pointer rounded-[1.75rem] bg-enquiry-pink p-7 text-enquiry-ink shadow-xl shadow-enquiry-pink/20 outline-none transition-shadow duration-300 hover:shadow-enquiry-pink/35 focus-visible:ring-2 focus-visible:ring-enquiry-purple focus-visible:ring-offset-4 md:col-span-1 lg:order-1 lg:col-span-1 lg:-mr-4 lg:min-h-[31rem] lg:aspect-[0.78]"
          >
            <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-enquiry-light/70">
                <MessagesSquare className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black">Project discussion</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-enquiry-ink/75">
              Choose a service and describe the outcome you want to create.
            </p>
          </motion.article>

          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            layout={!reducedMotion}
            layoutId="contact-card-next"
            animate={cardMotion('next', 2)}
            whileHover={reducedMotion ? undefined : { y: -14 }}
            whileTap={reducedMotion ? undefined : { scale: 1.02 }}
            transition={{ default: cardTransition, layout: stackTransition }}
            onClick={() => selectCard('next')}
            onKeyDown={event => handleCardKeyDown(event, 'next')}
            role="button"
            aria-pressed={activeCard === 'next'}
            aria-label="Bring next steps card to the front"
            style={{ order: cardOrder.next }}
            tabIndex={0}
            className="group order-3 cursor-pointer rounded-[1.75rem] bg-enquiry-blue p-7 text-enquiry-ink shadow-xl shadow-enquiry-blue/20 outline-none transition-shadow duration-300 hover:shadow-enquiry-blue/35 focus-visible:ring-2 focus-visible:ring-enquiry-purple focus-visible:ring-offset-4 md:col-span-1 lg:order-3 lg:col-span-1 lg:-ml-4 lg:min-h-[31rem] lg:aspect-[0.78]"
          >
            <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-enquiry-light/70">
                <ListChecks className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
              <CircleCheckBig className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black">Next steps</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-enquiry-ink/75">
              We&apos;ll discuss scope and shape a clear way forward together.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
