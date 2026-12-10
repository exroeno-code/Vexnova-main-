import { ArrowDown } from 'lucide-react'

export function ServiceStory() {
  return (
    <section
      id="service-story"
      className="relative isolate flex min-h-[84vh] min-h-[84svh] items-center justify-center overflow-hidden bg-slate-950 text-white"
      aria-labelledby="service-story-heading"
    >
      <img
        src="/images/network-cabling.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/80"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-24 text-center sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300 sm:text-sm">
          Network installation
        </p>
        <h2
          id="service-story-heading"
          className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-7xl"
        >
          A better-connected business starts with a reliable network.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Wi-Fi configuration, network cabling, and connection checks for your workspace.
        </p>
        <a
          href="#services"
          className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950 sm:text-base"
        >
          Explore network services
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
