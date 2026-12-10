import { Bot, Cable, Check, Computer, Wrench } from 'lucide-react'

const whatsappBase = 'https://wa.me/254798303978?text='
const services = [
  {
    title: 'Computer Setup',
    description: 'Get a computer ready for work, study, or a growing team. We can configure essential software and make the handover clear.',
    icon: Computer,
    items: ['Device setup and updates', 'Essential software configuration', 'User handover and basic guidance'],
  },
  {
    title: 'Network Installation',
    description: 'Set up dependable internet and local connectivity for your home office or business space.',
    icon: Cable,
    items: ['Router and Wi-Fi configuration', 'Network cabling and connection checks', 'Coverage and basic security review'],
  },
  {
    title: 'Repairs',
    description: 'Get practical help diagnosing computer and device issues, with clear next steps before work proceeds.',
    icon: Wrench,
    items: ['Initial troubleshooting and diagnostics', 'Hardware and software repair options', 'Testing and service handover'],
  },
  {
    title: 'AI Workflow Audit',
    description: 'Review a business workflow to find realistic opportunities to reduce repetitive work with AI and automation.',
    icon: Bot,
    items: ['Workflow discovery session', 'Opportunities and risks review', 'Prioritised next-step recommendations'],
  },
]

const testimonials = [1, 2, 3]

export function Services() {
  return (
    <section className="relative bg-[#0b0d12] py-20 text-white sm:py-28" aria-labelledby="services-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_50%)]" aria-hidden="true" />
      <div className="container relative mx-auto px-4 sm:px-8 lg:px-12">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">IT and technology services</p>
          <h2 id="services-heading" className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Straightforward support for the work you do</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">Choose a service to discuss what you need, the scope, and a clear way forward.</p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 sm:gap-6">
          {services.map(({ title, description, icon: Icon, items }) => (
            <article key={title} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl shadow-black/20 sm:p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
              <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-white/70">{description}</p>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {items.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-4 text-sm font-semibold text-emerald-200">Starting from KES [PRICE]</p>
              <a
                href={`${whatsappBase}${encodeURIComponent(`Hello VEXNOVA LABS, I would like to ask about ${title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl border border-emerald-300/50 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-emerald-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                Ask about this service
              </a>
            </article>
          ))}
        </div>

        <section className="mt-20 sm:mt-28" aria-labelledby="testimonials-heading">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Customer feedback</p>
            <h2 id="testimonials-heading" className="text-3xl font-black sm:text-4xl">What customers say</h2>
            <p className="mt-3 text-sm text-white/65">These are placeholders, not real testimonials. Replace them with approved customer feedback before publication.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((number) => (
              <figure key={number} className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-200">Placeholder — replace before publishing</p>
                <blockquote className="mt-4 text-base leading-relaxed text-white/75">“[TESTIMONIAL — REPLACE WITH REAL CUSTOMER FEEDBACK]”</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-white/60">[CLIENT NAME / BUSINESS]</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
