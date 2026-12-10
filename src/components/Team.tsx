export function Team() {
  const productConcepts = [
    {
      name: 'AI Assistant',
      category: 'Business & Workplace',
      status: 'Concept / exploring',
      description: 'A practical AI assistant concept for business support and workflow guidance.',
      label: 'AI',
      title: 'Ask VEXNOVA',
      lines: ['How can we help?', 'Plan a smarter workflow'],
      gradient: 'from-violet-500 to-fuchsia-500',
    },
    {
      name: 'VR/AR Training & Testing',
      category: 'Training & Education',
      status: 'Concept / exploring',
      description: 'Immersive training, testing, and analytics concepts for teams and institutions.',
      label: 'XR',
      title: 'Training Lab',
      lines: ['Scenario 04', 'Simulation ready'],
      gradient: 'from-cyan-400 to-blue-600',
    },
    {
      name: 'AI Product & Sales Testing',
      category: 'Product Innovation',
      status: 'Concept / exploring',
      description: 'AI-powered testing concepts for product ideas, messaging, and customer response.',
      label: 'TEST',
      title: 'Product Pulse',
      lines: ['Audience response', '72% positive'],
      gradient: 'from-amber-400 to-orange-600',
    },
    {
      name: 'Trading Platform / Broker',
      category: 'Finance & Commerce',
      status: 'Concept / review required',
      description: 'A feasibility concept that would require detailed legal and regulatory review.',
      label: 'FIN',
      title: 'Market Desk',
      lines: ['Risk review', 'Concept only'],
      gradient: 'from-emerald-400 to-teal-600',
    },
    {
      name: 'Hotel & Hospital AI',
      category: 'Healthcare & Hospitality',
      status: 'Concept / exploring',
      description: 'Smart operations concepts for hospitality and healthcare environments.',
      label: 'OPS',
      title: 'Smart Operations',
      lines: ['Live overview', 'Privacy first'],
      gradient: 'from-rose-400 to-red-600',
    },
    {
      name: 'Phone Tracking & OS',
      category: 'Security & Mobile',
      status: 'Concept / exploring',
      description: 'Anti-theft protection and a simple mobile operating-system concept.',
      label: 'OS',
      title: 'Secure Device',
      lines: ['Protection status', 'Device protected'],
      gradient: 'from-slate-400 to-slate-700',
    },
    {
      name: 'Online Shop',
      category: 'Commerce & Business',
      status: 'Concept / exploring',
      description: 'A possible digital storefront for future VEXNOVA products and services.',
      label: 'SHOP',
      title: 'VEXNOVA Market',
      lines: ['Digital storefront', 'Concept preview'],
      gradient: 'from-pink-400 to-purple-600',
    },
  ]

  return (
    <section className="relative w-full bg-background px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Product Concepts
          </p>
          <h2 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Ideas we may build next
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Explore early-stage product directions designed to solve real business and everyday technology challenges.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            Discuss a product idea
          </a>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {productConcepts.map((product) => (
            <article key={product.name} className="group">
              <div className={`relative aspect-[1.65] overflow-hidden rounded-[2rem] bg-gradient-to-br ${product.gradient} p-5 shadow-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-xl`}>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-white/80">
                  <span>{product.label}</span>
                  <span className="rounded-full border border-white/40 px-2 py-1 text-[10px] tracking-normal">Preview</span>
                </div>
                <div className="absolute inset-x-8 bottom-6 rounded-2xl bg-black/75 p-5 text-white shadow-2xl backdrop-blur-sm sm:inset-x-12">
                  <div className="text-lg font-black tracking-tight sm:text-xl">{product.title}</div>
                  <div className="mt-4 grid gap-2 text-xs text-white/75 sm:grid-cols-2">
                    {product.lines.map((line) => <div key={line} className="rounded-lg bg-white/10 px-3 py-2">{line}</div>)}
                  </div>
                </div>
                <div className="absolute bottom-3 left-5 h-1 w-14 rounded-full bg-white/70" />
                <div className="absolute bottom-3 right-5 h-1 w-7 rounded-full bg-white/40" />
              </div>
              <div className="px-1 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{product.category}</p>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">{product.name}</h3>
                  <span className="mt-1 text-xl text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                <p className="mt-4 text-xs font-semibold text-foreground/70">{product.status}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
