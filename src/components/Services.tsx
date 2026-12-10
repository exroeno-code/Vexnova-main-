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
    <section className="relative bg-white py-20 text-black sm:py-28" aria-labelledby="services-heading">
      <div className="container relative mx-auto px-4 sm:px-8 lg:px-12">
        <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-black/60">IT and technology services</p>
          <h2 id="services-heading" className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Straightforward support for the work you do</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-black/65 sm:text-lg">Choose a service to discuss what you need, the scope, and a clear way forward.</p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 sm:gap-6">
          {services.map(({ title, description, icon: Icon, items }) => (
            <article key={title} className="flex h-full flex-col rounded-2xl border border-black/10 bg-black/[0.02] p-5 transition duration-300 ease-out hover:-translate-y-1 hover:border-black/25 hover:shadow-lg hover:shadow-black/10 sm:p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-black/[0.05] text-black">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
              <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-black/65">{description}</p>
              <ul className="mt-5 space-y-3 text-sm text-black/75">
                {items.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-black" aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
              <p className="mt-6 border-t border-black/10 pt-4 text-sm font-semibold text-black/70">Starting from KES [PRICE]</p>
              <a
                href={`${whatsappBase}${encodeURIComponent(`Hello VEXNOVA LABS, I would like to ask about ${title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl border border-black/50 px-4 py-3 text-center text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                Ask about this service
              </a>
            </article>
          ))}
        </div>

        <section className="mt-20 sm:mt-28" aria-labelledby="testimonials-heading">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-black/60">Customer feedback</p>
            <h2 id="testimonials-heading" className="text-3xl font-black sm:text-4xl">What customers say</h2>
            <p className="mt-3 text-sm text-black/60">These are placeholders, not real testimonials. Replace them with approved customer feedback before publication.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((number) => (
              <figure key={number} className="rounded-2xl border border-dashed border-black/15 bg-black/[0.02] p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-black/60">Placeholder — replace before publishing</p>
                <blockquote className="mt-4 text-base leading-relaxed text-black/70">“[TESTIMONIAL — REPLACE WITH REAL CUSTOMER FEEDBACK]”</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-black/55">[CLIENT NAME / BUSINESS]</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
