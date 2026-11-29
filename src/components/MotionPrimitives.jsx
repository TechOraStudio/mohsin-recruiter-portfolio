import { useEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function AnimatedCounter({
  end,
  prefix = '',
  suffix = '',
  duration = 1200,
  formatLocale = false,
}) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? end : 0))
  const elRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const node = elRef.current
    if (!node) return undefined

    let rafId = null
    const startAnimation = () => {
      if (startedRef.current) return
      startedRef.current = true
      const startTime = performance.now()

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(eased * end))
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick)
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [end, duration])

  const formatted = formatLocale ? value.toLocaleString() : String(value)

  return (
    <span ref={elRef}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

export function Reveal({ children, delay = 0, className = '', style = {} }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-revealed' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
    >
      {children}
    </div>
  )
}
