import { useRef } from 'react'

export default function SpotlightCard({
  as = 'div',
  className = '',
  dark = false,
  tilt = false,
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}) {
  const cardRef = useRef(null)
  const Tag = as

  const handleMouseMove = (event) => {
    const el = cardRef.current
    if (el) {
      const rect = el.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      el.style.setProperty('--spot-x', `${x}px`)
      el.style.setProperty('--spot-y', `${y}px`)
      el.style.setProperty('--spot-opacity', '1')

      if (tilt && window.matchMedia('(pointer: fine)').matches) {
        const px = (x / rect.width - 0.5) * 2
        const py = (y / rect.height - 0.5) * 2
        el.style.setProperty('--tilt-x', `${(-py * 3.5).toFixed(2)}deg`)
        el.style.setProperty('--tilt-y', `${(px * 3.5).toFixed(2)}deg`)
      }
    }
    if (onMouseMove) onMouseMove(event)
  }

  const handleMouseLeave = (event) => {
    const el = cardRef.current
    if (el) {
      el.style.setProperty('--spot-opacity', '0')
      if (tilt) {
        el.style.setProperty('--tilt-x', '0deg')
        el.style.setProperty('--tilt-y', '0deg')
      }
    }
    if (onMouseLeave) onMouseLeave(event)
  }

  return (
    <Tag
      ref={cardRef}
      className={`spotlight-card ${dark ? 'is-dark' : ''} ${tilt ? 'has-tilt' : ''} ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
