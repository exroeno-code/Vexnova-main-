const explorationAreas = [
  {
    title: 'AI and useful software',
    description: 'Assistants, workflow tools, and ways to test product ideas.',
  },
  {
    title: 'Immersive learning',
    description: 'VR and AR experiences for training, demonstration, and testing.',
  },
  {
    title: 'Business operations',
    description: 'Digital tools for hospitality, healthcare administration, and commerce.',
  },
  {
    title: 'Secure digital services',
    description: 'Privacy-minded mobile tools and financial technology directions.',
  },
]

const principles = [
  {
    number: '01',
    title: 'Start with a real need',
    description: 'Understand the people, problem, and current way of working before proposing technology.',
  },
  {
    number: '02',
    title: 'Keep the scope clear',
    description: 'Agree what will be delivered, what it costs, and each side’s responsibilities.',
  },
  {
    number: '03',
    title: 'Build with care',
    description: 'Test the work, consider privacy and safety, and hand it over with clear next steps.',
  },
]

export function About() {
  return (
    <section className="relative bg-background py-20 sm:py-28" aria-labelledby="about-heading">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-emerald">
            About VEXNOVA LABS
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
            Kenya-based technology company
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <article className="rounded-2xl border border-border bg-card p-7 shadow-xs sm:p-10 lg:col-span-7 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-emerald">
              Useful ideas. Real-world progress.
            </p>
            <h2 id="about-heading" className="mt-5 max-w-2xl text-4xl font-black leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Technology for everyday business needs.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              VEXNOVA LABS is a Kenya-based technology company focused on practical ways to solve everyday business and technology problems.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              We help with computer and network support, business technology, and AI workflow audits. Our direction is to turn useful ideas into tools people can put to work.
            </p>
            <a
              href="#services"
              className="mt-8 inline-flex items-center rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              Explore our services <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </article>

          <article className="rounded-2xl border border-border bg-card p-7 shadow-xs sm:p-8 lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              How we work
            </p>
            <div className="mt-4">
              {principles.map((principle, index) => (
                <div key={principle.number} className={`flex gap-4 py-5 ${index < principles.length - 1 ? 'border-b border-border' : ''}`}>
                  <span className="pt-1 font-mono text-xs font-semibold text-accent-emerald">{principle.number}</span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-border bg-card p-7 shadow-xs sm:p-8 lg:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-emerald">
                  Our direction
                </p>
                <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                  Areas we are exploring
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                Research and product directions—not launched VEXNOVA products or current service promises.
              </p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {explorationAreas.map((area, index) => (
                <div key={area.title} className="rounded-2xl border border-border bg-background p-5 transition-colors hover:bg-secondary/60">
                  <span className="font-mono text-[11px] font-semibold text-accent-emerald">0{index + 1}</span>
                  <h4 className="mt-4 text-sm font-semibold text-foreground">{area.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
