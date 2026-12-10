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
    description: 'Agree what will be delivered, what it costs, and what responsibilities each side has.',
  },
  {
    number: '03',
    title: 'Build with care',
    description: 'Test the work, consider privacy and safety, and hand it over with clear next steps.',
  },
]

export function About() {
  return (
    <section className="relative overflow-hidden bg-[#0b0d12] py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(153,27,27,0.18),_transparent_42%),radial-gradient(ellipse_at_bottom_right,_rgba(180,83,9,0.12),_transparent_38%)]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <div className="mb-6 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-amber-200/80">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden="true" />
              About VEXNOVA LABS
            </div>
            <h2 id="about-heading" className="max-w-2xl text-4xl font-black leading-tight text-amber-50 sm:text-5xl lg:text-6xl">
              Useful ideas. Real-world progress.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">
              VEXNOVA LABS is a Kenya-based technology company focused on practical ways to solve everyday business and technology problems.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65">
              We help with computer and network support, business technology, and AI workflow audits. Our direction is to turn useful ideas into tools people can put to work.
            </p>
            <a
              href="#services"
              className="mt-8 inline-flex items-center rounded-full border border-amber-200/40 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:bg-amber-100 hover:text-[#17100c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              Explore our services <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">How we work</p>
            <div className="mt-7 space-y-6">
              {principles.map((principle) => (
                <article key={principle.number} className="flex gap-5 border-b border-white/10 pb-6 last:border-0 last:pb-0">
                  <span className="pt-1 font-mono text-sm text-red-300">{principle.number}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{principle.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-200">Our direction</p>
              <h3 className="mt-3 text-3xl font-bold text-white">Areas we are exploring</h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-white/55">
              These are research and product directions, not launched VEXNOVA products or current service promises.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {explorationAreas.map((area, index) => (
              <article key={area.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <span className="font-mono text-xs text-red-300">0{index + 1}</span>
                <h4 className="mt-4 text-base font-semibold text-white">{area.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
