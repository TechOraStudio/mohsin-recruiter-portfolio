import { useEffect } from 'react'
import { ArrowRightIcon, CheckCircleIcon, CloseIcon } from './Icons'

export default function CaseStudyModal({ study, onClose, onInquire }) {
  useEffect(() => {
    if (!study) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [study, onClose])

  if (!study) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="case-category">{study.category}</span>
            <h3
              id="case-modal-title"
              style={{ marginTop: '12px', fontSize: '1.65rem', fontWeight: 800, lineHeight: 1.2 }}
            >
              {study.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close case study breakdown"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-metrics-row">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="modal-metric-pill">
              <div className="modal-metric-num">{metric.value}</div>
              <div className="modal-metric-txt">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="modal-section-grid">
          <div className="modal-block">
            <div className="modal-block-label">Challenge</div>
            <p>{study.challenge}</p>
          </div>
          <div className="modal-block">
            <div className="modal-block-label">Approach</div>
            <p>{study.approach}</p>
          </div>
          <div className="modal-block is-result">
            <div className="modal-block-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircleIcon size={15} />
              Result &amp; Impact
            </div>
            <p style={{ color: '#0f172a', fontWeight: 500 }}>{study.result}</p>
          </div>
        </div>

        <div style={{ marginTop: '18px' }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '8px',
            }}
          >
            Workflow &amp; Stack Used
          </div>
          <div className="stack-chips">
            {study.tools.map((tool) => (
              <span key={tool} className="stack-chip">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <span style={{ fontSize: '13.5px', color: '#64748b' }}>
            Need a similar hiring pipeline or screening system?
          </span>
          <button
            type="button"
            className="btn btn-teal"
            onClick={() => {
              onClose()
              onInquire(study.id === 'operators-reverse-recruiting' ? 'reverse' : 'hiring')
            }}
          >
            Discuss This Playbook
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
