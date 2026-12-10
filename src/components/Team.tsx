const teamRoles = [
  {
    number: '01',
    title: 'Direction & discovery',
    description: 'Clarify the problem, understand the users, and agree the outcomes and scope before work starts.',
    accent: 'from-red-700 to-orange-500',
  },
  {
    number: '02',
    title: 'Technology & product',
    description: 'Choose practical tools, design the solution, and build or configure the technology for the agreed need.',
    accent: 'from-amber-600 to-yellow-400',
  },
  {
    number: '03',
    title: 'Delivery & support',
    description: 'Test the work, help with rollout, and provide a clear handover with next steps.',
    accent: 'from-rose-700 to-red-400',
  },
]

export function Team() {
  return (
    <section className="relative overflow-hidden bg-[#f4f1ec] px-6 py-24 text-[#171411] sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-800">The team</p>
            <h2 id="team-heading" className="mt-4 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              The right people for the right problem.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-[#514b45]">
            Every project needs clear ownership from the first conversation to the final handover. Our team approach brings the work together around the problem, the technology, and the people who will use it.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {teamRoles.map((role) => (
            <article key={role.number} className="group overflow-hidden rounded-3xl bg-white shadow-[0_18px_50px_rgba(40,24,13,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(40,24,13,0.14)]">
              <div className={`h-2 bg-gradient-to-r ${role.accent}`} />
              <div className="p-7 sm:p-8">
                <span className="font-mono text-sm text-red-800/70">{role.number}</span>
                <h3 className="mt-7 text-2xl font-bold leading-snug">{role.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#625b53]">{role.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#d8d0c5] bg-[#eee9e1] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[#514b45]">
            We keep roles clear and bring in the skills a project needs. Tell us what you are working on and we will discuss the right next step.
          </p>
          <a href="#contact" className="inline-flex w-fit shrink-0 items-center rounded-full bg-[#1a1511] px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2">
            Start a conversation <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
