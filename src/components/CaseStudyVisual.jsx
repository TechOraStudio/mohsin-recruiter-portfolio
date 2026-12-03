export function CaseStudyVisual({ studyId }) {
  if (studyId === 'ai-cv-scoring') {
    const candidates = [
      { label: 'Tier-1 Technical Match', score: 96 },
      { label: 'Domain & Rubric Fit', score: 92 },
      { label: 'Finalist Readiness', score: 89 },
    ]
    return (
      <div className="case-visual-box" aria-hidden="true">
        <div className="case-visual-head">
          <span className="case-visual-dot-group">
            <span />
            <span />
            <span />
          </span>
          <span className="case-visual-tag">AI Scorecard Matrix</span>
        </div>
        <div className="case-score-list">
          {candidates.map((row) => (
            <div key={row.label} className="case-score-row">
              <div className="case-score-meta">
                <span>{row.label}</span>
                <strong>{row.score}%</strong>
              </div>
              <div className="case-score-track">
                <div className="case-score-fill" style={{ width: `${row.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (studyId === 'tech-healthcare-pipelines') {
    const stages = [
      { label: 'Sourced', count: '140+', pct: 100 },
      { label: 'Screened', count: '34', pct: 68 },
      { label: 'Shortlist', count: '9', pct: 42 },
      { label: 'Placed', count: 'Top 5%', pct: 26 },
    ]
    return (
      <div className="case-visual-box" aria-hidden="true">
        <div className="case-visual-head">
          <span className="case-visual-dot-group">
            <span />
            <span />
            <span />
          </span>
          <span className="case-visual-tag">Tech &amp; Healthcare Funnel</span>
        </div>
        <div className="case-funnel-grid">
          {stages.map((stage) => (
            <div key={stage.label} className="case-funnel-col">
              <div className="case-funnel-bar-wrap">
                <div className="case-funnel-bar" style={{ height: `${stage.pct}%` }} />
              </div>
              <div className="case-funnel-count">{stage.count}</div>
              <div className="case-funnel-label">{stage.label}</div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (studyId === 'placement-coordinator-staffing') {
    const stages = [
      { label: 'Brief', count: '01', pct: 100 },
      { label: 'Sourced', count: '12+', pct: 82 },
      { label: 'Screened', count: '06', pct: 64 },
      { label: 'Placed', count: 'Ready', pct: 48 },
    ]
    return (
      <div className="case-visual-box" aria-hidden="true">
        <div className="case-visual-head">
          <span className="case-visual-dot-group">
            <span /><span /><span />
          </span>
          <span className="case-visual-tag">Domestic Staffing Pipeline</span>
        </div>
        <div className="case-funnel-grid">
          {stages.map((stage) => (
            <div key={stage.label} className="case-funnel-col">
              <div className="case-funnel-bar-wrap">
                <div className="case-funnel-bar" style={{ height: `${stage.pct}%` }} />
              </div>
              <div className="case-funnel-count">{stage.count}</div>
              <div className="case-funnel-label">{stage.label}</div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (studyId === 'employer-branding-hiring') {
    const candidates = [
      { label: 'Employer Brand Reach', score: 94 },
      { label: 'Application Volume', score: 88 },
      { label: 'Role Relevance', score: 91 },
    ]
    return (
      <div className="case-visual-box" aria-hidden="true">
        <div className="case-visual-head">
          <span className="case-visual-dot-group">
            <span /><span /><span />
          </span>
          <span className="case-visual-tag">Recruitment Campaign</span>
        </div>
        <div className="case-score-list">
          {candidates.map((row) => (
            <div key={row.label} className="case-score-row">
              <div className="case-score-meta">
                <span>{row.label}</span>
                <strong>{row.score}%</strong>
              </div>
              <div className="case-score-track">
                <div className="case-score-fill" style={{ width: `${row.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="case-visual-box" aria-hidden="true">
      <div className="case-visual-head">
        <span className="case-visual-dot-group">
          <span />
          <span />
          <span />
        </span>
        <span className="case-visual-tag">Dual-Track Match Engine</span>
      </div>
      <div className="case-dual-preview">
        <div className="case-dual-node">
          <span className="case-dual-pill">Employers</span>
          <strong>Ops → Exec Hires</strong>
          <small>Full-cycle headhunting</small>
        </div>
        <div className="case-dual-bridge">
          <span />
          <span className="case-dual-badge">Match</span>
          <span />
        </div>
        <div className="case-dual-node is-accent">
          <span className="case-dual-pill">Job Seekers</span>
          <strong>Reverse Support</strong>
          <small>ATS CV + Outreach</small>
        </div>
      </div>
    </div>
  )
}

export function JssGaugeSvg({ percent = 89 }) {
  const radius = 20
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - percent / 100)

  return (
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true" className="jss-gauge">
      <circle
        cx="26"
        cy="26"
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="4.5"
      />
      <circle
        cx="26"
        cy="26"
        r={radius}
        fill="none"
        stroke="url(#tealGaugeGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 26 26)"
      />
      <defs>
        <linearGradient id="tealGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function MiniSparklineSvg() {
  return (
    <svg width="92" height="32" viewBox="0 0 92 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M2 27C12 24 18 25 27 19C36 13 42 17 52 11C62 5 72 8 90 2V30H2V27Z"
        fill="url(#sparkFill)"
      />
      <path
        className="sparkline-path"
        d="M2 27C12 24 18 25 27 19C36 13 42 17 52 11C62 5 72 8 90 2"
        stroke="#0D9488"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="90" cy="2" r="2.8" fill="#14B8A6" />
    </svg>
  )
}
