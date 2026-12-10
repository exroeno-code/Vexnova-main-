import { ArrowDown } from 'lucide-react'

type StoryPanelProps = {
  id: string
  imageSrc: string
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  fadeIntoLight?: boolean
}

export function StoryPanel({
  id,
  imageSrc,
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  fadeIntoLight = false,
}: StoryPanelProps) {
  const headingId = `${id}-heading`
  const imageMask = fadeIntoLight
    ? 'linear-gradient(to bottom, transparent 0%, #000 10%, #000 86%, transparent 100%)'
    : 'linear-gradient(to bottom, transparent 0%, #000 10%)'

  return (
    <section
      id={id}
      className="relative isolate z-10 -mt-20 flex min-h-[84vh] min-h-[84svh] items-center justify-center overflow-hidden bg-transparent text-white"
      aria-labelledby={headingId}
    >
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ maskImage: imageMask, WebkitMaskImage: imageMask }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-black/55 to-black/80"
        aria-hidden="true"
      />
      {fadeIntoLight && (
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background"
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-24 text-center sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300 sm:text-sm">
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-7xl"
        >
          {title}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          {description}
        </p>
        <a
          href={ctaHref}
          className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950 sm:text-base"
        >
          {ctaLabel}
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
