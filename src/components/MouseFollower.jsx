import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .spotlight-card, input, select, textarea, label'

export default function MouseFollower() {
  const glowRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return undefined

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY
    let glowX = targetX
    let glowY = targetY
    let visible = false
    let rafId = null

    const setVisible = (nextVisible) => {
      if (visible === nextVisible) return
      visible = nextVisible
      const method = nextVisible ? 'add' : 'remove'
      glowRef.current?.classList[method]('is-visible')
      ringRef.current?.classList[method]('is-visible')
      dotRef.current?.classList[method]('is-visible')
    }

    const updateHoverState = (target) => {
      const isInteractive = Boolean(target && target.closest?.(INTERACTIVE_SELECTOR))
      const method = isInteractive ? 'add' : 'remove'
      ringRef.current?.classList[method]('is-hovering')
      dotRef.current?.classList[method]('is-hovering')
    }

    const handleMouseMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
      updateHoverState(event.target)
    }

    const handleMouseDown = () => {
      ringRef.current?.classList.add('is-pressed')
    }

    const handleMouseUp = () => {
      ringRef.current?.classList.remove('is-pressed')
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    const animate = () => {
      ringX += (targetX - ringX) * 0.17
      ringY += (targetY - ringY) * 0.17
      glowX += (targetX - glowX) * 0.11
      glowY += (targetY - glowY) * 0.11

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`
      }

      rafId = window.requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
