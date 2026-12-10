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
    <section className="relative overflow-hidden bg-[#090a0b] py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(153,27,27,0.12),_transparent_40%),radial-gradient(ellipse_at_bottom_right,_rgba(180,83,9,0.08),_transparent_38%)]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/55">About VEXNOVA LABS</p>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/65">
            <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
            Kenya-based technology company
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <article className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#111214] p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-red-900/10 blur-3xl" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/75">Useful ideas. Real-world progress.</p>
              <h2 id="about-heading" className="mt-5 max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                Technology for everyday business needs.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
                VEXNOVA LABS is a Kenya-based technology company focused on practical ways to solve everyday business and technology problems.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base">
                We help with computer and network support, business technology, and AI workflow audits. Our direction is to turn useful ideas into tools people can put to work.
              </p>
              <a
                href="#services"
                className="mt-8 inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-200/40 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
              >
                Explore our services <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article className="rounded-[28px] border border-white/[0.08] bg-[#111214] p-7 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">How we work</p>
            <div className="mt-6 space-y-0">
              {principles.map((principle, index) => (
                <div key={principle.number} className={`flex gap-4 py-5 ${index < principles.length - 1 ? 'border-b border-white/[0.08]' : ''}`}>
                  <span className="pt-1 font-mono text-xs text-amber-200/75">{principle.number}</span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[28px] border border-white/[0.08] bg-[#111214] p-7 sm:p-8 lg:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/75">Our direction</p>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Areas we are exploring</h3>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-white/45">
                Research and product directions—not launched VEXNOVA products or current service promises.
              </p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {explorationAreas.map((area, index) => (
                <div key={area.title} className="rounded-2xl border border-white/[0.07] bg-black/25 p-5 transition-colors hover:border-white/[0.14]">
                  <span className="font-mono text-[11px] text-white/35">0{index + 1}</span>
                  <h4 className="mt-4 text-sm font-semibold text-white/90">{area.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/45">{area.description}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
