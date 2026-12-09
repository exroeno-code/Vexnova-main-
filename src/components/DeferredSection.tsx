import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

type DeferredSectionProps = {
  id: string
  label: string
  estimatedHeight: number
  reserveHeightWithPadding?: boolean
  children: ReactNode
}

function ContentMounted({ onMount }: { onMount: () => void }) {
  useEffect(() => onMount(), [onMount])
  return null
}

export function DeferredSection({ id, label, estimatedHeight, reserveHeightWithPadding = false, children }: DeferredSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [isNearViewport, setIsNearViewport] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const markMounted = useCallback(() => setIsMounted(true), [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (!('IntersectionObserver' in window)) {
      setIsNearViewport(true)
      return
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsNearViewport(true)
        observer.disconnect()
      }
    }, { rootMargin: '800px 0px' })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const reservedHeight = isMounted ? undefined : estimatedHeight
  const placeholder = <div className="deferred-section-placeholder" aria-hidden="true" style={{ minHeight: estimatedHeight }} />

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={label}
      style={reserveHeightWithPadding
        ? { paddingBottom: reservedHeight }
        : { minHeight: reservedHeight }}
    >
      {isNearViewport ? (
        <Suspense fallback={placeholder}>
          <ContentMounted onMount={markMounted} />
          {children}
        </Suspense>
      ) : placeholder}
    </section>
  )
}
