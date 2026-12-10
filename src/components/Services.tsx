type Service = {
  title: string
  description: string
  status: string
}

const coreServices: Service[] = [
  {
    title: 'Computer setup, repairs & networks',
    description: 'Set up computers, install business networks, and troubleshoot or repair existing equipment.',
    status: 'Available now',
  },
  {
    title: 'AI workflow audits',
    description: 'Review a business workflow and identify practical places to save time or improve handoffs with AI.',
    status: 'Available now',
  },
  {
    title: 'Business systems & software',
    description: 'Plan, configure, integrate, or build software for the way your organisation works.',
    status: 'Project scoping available',
  },
  {
    title: 'Websites & business automation',
    description: 'Build business websites, forms, notifications, reminders, reports, and task flows.',
    status: 'Project scoping available',
  },
  {
    title: 'Payments & financial software',
    description: 'Discuss payment and money-management software. Regulated financial activity requires separate compliance review.',
    status: 'Project scoping available',
  },
  {
    title: 'Digital skills training',
    description: 'Practical computer and digital-skills training for individuals, teams, and institutions.',
    status: 'Project scoping available',
  },
]

const productServices: Service[] = [
  {
    title: 'AI assistants & workflow tools',
    description: 'Design and build task-focused assistants for business support, internal knowledge, and routine workflows.',
    status: 'Ready for client scoping',
  },
  {
    title: 'VR/AR training & simulations',
    description: 'Create immersive training, demonstration, or testing experiences for teams and learning institutions.',
    status: 'Ready for client scoping',
  },
  {
    title: 'AI product & sales testing',
    description: 'Prototype tools to test product ideas, customer messaging, and sales workflows using AI.',
    status: 'Ready for client scoping',
  },
  {
    title: 'Hotel & hospital operations systems',
    description: 'Explore scheduling, service coordination, and administrative tools. Health-related data and workflows need privacy review.',
    status: 'Ready for client scoping',
  },
  {
    title: 'Mobile device recovery & management',
    description: 'Build owner-authorised device recovery and management tools with consent and privacy controls.',
    status: 'Ready for client scoping',
  },
  {
    title: 'E-commerce & online shops',
    description: 'Create product catalogues, storefronts, order flows, and integrations for selling online.',
    status: 'Ready for client scoping',
  },
  {
    title: 'Financial platform prototypes',
    description: 'Scope software prototypes for financial products. Brokerage, trading, or payment features require legal and regulatory review before launch.',
    status: 'Ready for client scoping',
  },
]

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-white/[0.07]">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
        <span className="rounded-full border border-emerald-200/20 bg-emerald-200/10 px-3 py-1 text-xs font-semibold text-emerald-100">
          {service.status}
        </span>
      </div>
      <h3 className="text-xl font-semibold leading-snug text-white">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{service.description}</p>
      <a
        className="mt-6 inline-flex w-fit items-center rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-emerald-200 hover:text-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
        href={`https://wa.me/254798303978?text=${encodeURIComponent(`Hello VEXNOVA LABS, I would like to discuss ${service.title}.`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Discuss this service <span className="ml-2" aria-hidden="true">↗</span>
      </a>
    </article>
  )
}

export function Services() {
  return (
    <section className="relative overflow-hidden bg-[#100b09] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.12),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">Services</p>
          <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">Technology that gets to work</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Start with a real business need. We will agree the scope, deliverables, fees, and next steps before work begins.
          </p>
        </header>

        <section aria-labelledby="core-services-heading">
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 id="core-services-heading" className="text-2xl font-bold text-white">IT and business technology</h3>
              <p className="mt-2 text-sm text-white/60">Computer, network, workflow, and implementation support.</p>
            </div>
            <span className="text-sm text-white/50">Available now or scoped to your needs</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="product-services-heading">
          <div className="mb-7 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-200">Custom builds</p>
            <h3 id="product-services-heading" className="text-2xl font-bold text-white sm:text-3xl">Product development services</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              These are services available for client projects, not off-the-shelf VEXNOVA products. Each starts with discovery and a scoped proposal; privacy, safety, and regulatory needs are reviewed where relevant.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productServices.map((service) => <ServiceCard key={service.title} service={service} />)}
          </div>
        </section>

        <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-white/55">
          Have a different idea? Tell us what you need and we can discuss whether it is a fit.
        </p>
      </div>
    </section>
  )
}
