import { useEffect, useState } from 'react'
import profileImg from './assets/mohsin-profile.jpg'
import CaseStudyModal from './components/CaseStudyModal'
import {
  CaseStudyVisual,
  JssGaugeSvg,
  MiniSparklineSvg,
} from './components/CaseStudyVisual'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  BuildingIcon,
  CheckCircleIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CpuIcon,
  DollarIcon,
  FileTextIcon,
  GraduationCapIcon,
  LayersIcon,
  MenuIcon,
  MessageSquareIcon,
  MoonIcon,
  SearchIcon,
  SendIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TargetIcon,
  LinkedInIcon,
  UserCheckIcon,
  WhatsAppIcon,
} from './components/Icons'
import { AnimatedCounter, Reveal } from './components/MotionPrimitives'
import MouseFollower from './components/MouseFollower'
import SpotlightCard from './components/SpotlightCard'
import {
  CASE_STUDIES,
  EDUCATION_CREDENTIALS,
  ENDORSEMENTS,
  RECRUITER_CREDENTIALS,
  SERVICES_DATA,
  TESTIMONIALS,
  TOOL_STACK,
} from './data/portfolioData'

const SERVICE_ICONS = {
  briefcase: BriefcaseIcon,
  search: SearchIcon,
  cpu: CpuIcon,
  fileText: FileTextIcon,
  target: TargetIcon,
  messageSquare: MessageSquareIcon,
}

const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'reviews', label: 'Reviews' },
]

const HERO_SPECIALTIES = [
  'Software, QA, DevOps & Data Hiring',
  'US Healthcare & Clinical Pipelines',
  'AI-Powered CV & Talent Scoring',
  'Executive Reverse Recruiting',
]

const UPWORK_PROFILE_URL = 'https://www.upwork.com/freelancers/~0120552d1de4c09f0e'
const WHATSAPP_NUMBER = '923082428516'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Mohsin%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.`
const LINKEDIN_URL = 'https://www.linkedin.com/in/mohsin-musheer-467766440'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [specialtyIdx, setSpecialtyIdx] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeServiceTab, setActiveServiceTab] = useState('companies')
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'hiring',
    message: '',
  })
  const [formError, setFormError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % HERO_SPECIALTIES.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 18)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0)

      let current = 'overview'
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160) {
            current = sec.id
          }
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToContact = (presetType) => {
    if (presetType) {
      setFormData((prev) => ({ ...prev, inquiryType: presetType }))
      setSubmitted(false)
    }
    setMobileMenuOpen(false)
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.name.trim()) {
      setFormError('Please enter your name.')
      return
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError('Please enter a valid email address.')
      return
    }
    if (formData.message.trim().length < 10) {
      setFormError(
        'Please share a brief note about your hiring need or target role (at least 10 characters).',
      )
      return
    }
    setFormError('')
    setSubmitted(true)
  }

  const currentServices = SERVICES_DATA[activeServiceTab]

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <MouseFollower />

      {/* 1. Sticky Glass Navbar */}
      <header className="navbar-wrap">
        <nav className={`navbar ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary Navigation">
          <div className="nav-brand-group">
            <a href="#overview" className="nav-brand">
              <img
                src={profileImg}
                alt="Mohsin Musheer portrait"
                className="nav-avatar"
                width={36}
                height={36}
              />
              <span>Mohsin M.</span>
            </a>
            <span
              className="status-pill"
              title="Available for full-cycle recruiting and reverse recruiting"
            >
              <span className="status-dot" aria-hidden="true" />
              Available
            </span>
          </div>

          <div className="nav-links">
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`nav-link ${activeSection === sec.id ? 'is-active' : ''}`}
              >
                {sec.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to Daylight theme' : 'Switch to Midnight theme'}
            >
              {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>
            <button
              type="button"
              className="btn btn-primary nav-cta-sm"
              onClick={() => scrollToContact()}
            >
              Book a Call
              <ArrowUpRightIcon size={14} />
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </nav>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
          {NAV_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`nav-link ${activeSection === sec.id ? 'is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {sec.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-teal"
            style={{ marginTop: '6px', width: '100%' }}
            onClick={() => scrollToContact()}
          >
            Book a Call
            <ArrowRightIcon size={15} />
          </button>
        </div>
      </header>

      <main>
        {/* 2. Hero Bento Grid */}
        <section id="overview" className="section section-hero">
          <div className="hero-ambient" aria-hidden="true">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
          </div>

          <div className="container">
            <div className="bento-grid-12">
              {/* Primary Hero Value Card */}
              <SpotlightCard className="hero-main-card">
                <div>
                  <div className="hero-eyebrow hero-stagger hero-stagger-1">
                    <span className="hero-eyebrow-icon">
                      <SparklesIcon size={15} />
                    </span>
                    Full-Cycle Recruiter • Reverse Recruiter • Sourcing Expert
                  </div>

                  <h1 className="hero-title hero-stagger hero-stagger-2">
                    Connecting High-Growth Teams with{' '}
                    <span className="hero-title-accent">Elite Talent.</span>
                  </h1>

                  <p className="hero-description hero-stagger hero-stagger-3">
                    With 5+ years of recruiting experience, I help startups, agencies, and hiring
                    managers fill critical technical, healthcare, and operational roles—while
                    empowering job seekers to land high-fit roles through strategic reverse
                    recruiting.
                  </p>

                  <div className="hero-live-ticker hero-stagger hero-stagger-3" aria-live="polite">
                    <span className="status-dot" aria-hidden="true" />
                    <span className="hero-ticker-label">Active Focus:</span>
                    <span key={specialtyIdx} className="hero-ticker-value">
                      {HERO_SPECIALTIES[specialtyIdx]}
                    </span>
                  </div>
                </div>

                <div className="hero-stagger hero-stagger-4">
                  <div className="hero-cta-row">
                    <button
                      type="button"
                      className="btn btn-teal"
                      onClick={() => {
                        setActiveServiceTab('companies')
                        scrollToContact('hiring')
                      }}
                    >
                      Hire for Your Team
                      <ArrowRightIcon size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setActiveServiceTab('seekers')
                        scrollToContact('reverse')
                      }}
                    >
                      Job Seeker Support
                    </button>
                  </div>

                  <div className="hero-micro-proof">
                    <span className="hero-micro-item">
                      <CheckCircleIcon size={15} />
                      Technical, Healthcare &amp; Ops
                    </span>
                    <span className="hero-micro-item">
                      <CheckCircleIcon size={15} />
                      0–4 hr Avg. Response
                    </span>
                    <span className="hero-micro-item">
                      <CheckCircleIcon size={15} />
                      30+ hrs/week Availability
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Executive Portrait Bento Card with Conic Glow & 3D Tilt */}
              <SpotlightCard dark tilt className="hero-portrait-card hero-stagger hero-stagger-2">
                <div className="hero-portrait-inner">
                  <div className="portrait-frame">
                    <img
                      src={profileImg}
                      alt="Mohsin Musheer — Full-Cycle Recruiter and Sourcing Specialist"
                      className="portrait-img"
                    />
                    <div className="portrait-floating-kpi">
                      <SparklesIcon size={13} />
                      200+ Hires / yr
                    </div>
                    <div className="portrait-top-badge">
                      <ShieldCheckIcon size={14} />
                      ID Verified
                    </div>
                    <div className="portrait-glass-overlay">
                      <div>
                        <div className="portrait-name">Mohsin Musheer</div>
                        <div className="portrait-role">Global Talent &amp; LinkedIn Sourcing</div>
                      </div>
                      <span className="portrait-yoe-pill">5+ YOE</span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>

              {/* Four Stat / Highlight Bento Tiles */}
              <SpotlightCard className="stat-tile">
                <div className="stat-top">
                  <span className="stat-icon-box">
                    <DollarIcon size={18} />
                  </span>
                  <span className="stat-badge">23 Projects</span>
                </div>
                <div>
                  <div className="stat-value-row">
                    <div className="stat-value">
                      <AnimatedCounter end={10} prefix="$" suffix="K+" duration={1050} />
                    </div>
                    <MiniSparklineSvg />
                  </div>
                  <p className="stat-label">
                    Upwork earnings delivered across <strong>23</strong> global client projects.
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="stat-tile">
                <div className="stat-top">
                  <span className="stat-icon-box">
                    <AwardIcon size={18} />
                  </span>
                  <span className="stat-badge">5.0 ★ Reviews</span>
                </div>
                <div>
                  <div className="stat-value-row">
                    <div className="stat-value">
                      <AnimatedCounter end={100} suffix="%" duration={1150} />
                    </div>
                    <JssGaugeSvg percent={100} />
                  </div>
                  <p className="stat-label">
                    Upwork Job Success Score backed by 5-star client feedback.
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="stat-tile">
                <div className="stat-top">
                  <span className="stat-icon-box">
                    <ClockIcon size={18} />
                  </span>
                  <span className="stat-badge">Deep Execution</span>
                </div>
                <div>
                  <div className="stat-value">
                    <AnimatedCounter end={2178} suffix="+" formatLocale duration={1350} />
                  </div>
                  <p className="stat-label">
                    Logged freelance sourcing, screening &amp; placement hours.
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="stat-tile stat-tile-stack">
                <div className="stat-top">
                  <span className="stat-icon-box">
                    <LayersIcon size={18} />
                  </span>
                  <span className="stat-badge">Core Stack</span>
                </div>
                <div>
                  <div className="stack-chips">
                    <span className="stack-chip stack-chip-dot">LinkedIn Recruiter</span>
                    <span className="stack-chip stack-chip-dot">Boolean Search</span>
                    <span className="stack-chip stack-chip-dot">AI CV Scoring</span>
                    <span className="stack-chip stack-chip-dot">ATS Pipelines</span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* 3. Dual-Track Services (Interactive Tabs) */}
        <section id="services" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header-row">
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <span className="section-eyebrow">Dual-Track Expertise</span>
                  <h2 className="section-title">Tailored Solutions for Both Sides of Hiring</h2>
                  <p className="section-subtitle">
                    Whether you are scaling a lean startup team or positioning yourself for your
                    next career leap, switch tracks below to explore the playbook.
                  </p>
                </div>

                <div className="tabs-container" role="tablist" aria-label="Service tracks">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeServiceTab === 'companies'}
                    className={`tab-btn ${activeServiceTab === 'companies' ? 'is-active' : ''}`}
                    onClick={() => setActiveServiceTab('companies')}
                  >
                    <BuildingIcon size={16} />
                    For Companies &amp; Agencies
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeServiceTab === 'seekers'}
                    className={`tab-btn ${activeServiceTab === 'seekers' ? 'is-active' : ''}`}
                    onClick={() => setActiveServiceTab('seekers')}
                  >
                    <UserCheckIcon size={16} />
                    For Job Seekers (Reverse)
                  </button>
                </div>
              </div>
            </Reveal>

            <div key={activeServiceTab} className="services-grid" role="tabpanel">
              {currentServices.map((service, index) => {
                const IconComponent = SERVICE_ICONS[service.icon] || BriefcaseIcon
                return (
                  <SpotlightCard key={service.id} className="service-card">
                    <div>
                      <div className="service-card-top">
                        <div className="service-icon-wrap">
                          <IconComponent size={21} />
                        </div>
                        <span className="service-step-num">0{index + 1}</span>
                      </div>
                      <div style={{ marginTop: '18px' }}>
                        <span className="service-tag">{service.tag}</span>
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-desc">{service.description}</p>
                      </div>
                    </div>

                    <ul className="service-points">
                      {service.points.map((point) => (
                        <li key={point}>
                          <CheckIcon size={15} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                )
              })}
            </div>

            <Reveal delay={80}>
              <div className="service-banner">
                <p className="service-banner-text">
                  {activeServiceTab === 'companies' ? (
                    <>
                      <strong>Hiring urgently?</strong> Get vetted candidate shortlists and
                      structured scorecards within days—not months.
                    </>
                  ) : (
                    <>
                      <strong>Ready to stand out?</strong> Turn a flat resume into interviews with
                      recruiter-grade targeting and outreach.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    scrollToContact(activeServiceTab === 'companies' ? 'hiring' : 'reverse')
                  }
                >
                  {activeServiceTab === 'companies'
                    ? 'Start a Hiring Request'
                    : 'Request Reverse Recruiting'}
                  <ArrowRightIcon size={15} />
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Featured Case Studies (Clickable Cards + Modal + Figma UI Previews) */}
        <section id="case-studies" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="section-eyebrow">Proven Outcomes</span>
                <h2 className="section-title">Featured Recruiting Case Studies</h2>
                <p className="section-subtitle">
                  Select any project below to inspect the Challenge, Approach, Result, and tools
                  behind the engagement.
                </p>
              </div>
            </Reveal>

            <div className="cases-grid">
              {CASE_STUDIES.map((study, idx) => (
                <Reveal
                  key={study.id}
                  delay={idx * 90}
                  style={{ display: 'flex' }}
                  className="case-reveal-cell"
                >
                  <SpotlightCard
                    as="button"
                    type="button"
                    className="case-card"
                    style={{ width: '100%', gridColumn: 'unset' }}
                    onClick={() => setSelectedCaseStudy(study)}
                  >
                    <div>
                      <div className="case-card-top">
                        <span className="case-category">{study.category}</span>
                        <span className="case-arrow" aria-hidden="true">
                          <ArrowUpRightIcon size={16} />
                        </span>
                      </div>

                      <h3 className="case-title" style={{ marginTop: '18px' }}>
                        {study.title}
                      </h3>
                      <p className="case-summary">{study.summary}</p>

                      <CaseStudyVisual studyId={study.id} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div className="case-metric-box">
                        <span className="case-metric-value">{study.metricValue}</span>
                        <span className="case-metric-label">{study.metricLabel}</span>
                      </div>

                      <span className="case-cta-hint">
                        View Challenge, Approach &amp; Result
                        <ArrowRightIcon size={14} />
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Background & Tools Strip */}
        <section className="section">
          <div className="container">
            <Reveal>
              <div className="dark-strip">
                <div className="dark-strip-header">
                  <div>
                    <span className="dark-eyebrow">Credentials &amp; Infrastructure</span>
                    <h2 className="dark-title">Academic Rigor Meets Modern Recruiting Ops</h2>
                  </div>
                  <p className="dark-subtitle">
                    Grounded in formal HRM education, certified recruiting methodology, and a
                    production-tested sourcing &amp; ATS stack.
                  </p>
                </div>

                <div className="credentials-grid">
                  <div className="cred-card">
                    <div className="cred-head">
                      <span className="cred-icon">
                        <GraduationCapIcon size={18} />
                      </span>
                      <h3 className="cred-title">Education &amp; HRM Foundation</h3>
                    </div>
                    <ul className="cred-list">
                      {EDUCATION_CREDENTIALS.map((item) => (
                        <li key={item.title}>
                          <div className="cred-item-title">{item.title}</div>
                          <div className="cred-item-meta">{item.meta}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="cred-card">
                    <div className="cred-head">
                      <span className="cred-icon">
                        <ShieldCheckIcon size={18} />
                      </span>
                      <h3 className="cred-title">Certifications &amp; Track Record</h3>
                    </div>
                    <ul className="cred-list">
                      {RECRUITER_CREDENTIALS.map((item) => (
                        <li key={item.title}>
                          <div className="cred-item-title">{item.title}</div>
                          <div className="cred-item-meta">{item.meta}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="cred-card is-tools">
                    <div className="cred-head">
                      <span className="cred-icon">
                        <CpuIcon size={18} />
                      </span>
                      <h3 className="cred-title">Sourcing, ATS &amp; Screening Stack</h3>
                    </div>
                    <p className="cred-tools-desc">
                      End-to-end command over enterprise talent databases, Boolean architecture, AI
                      resume scoring, and funnel analytics.
                    </p>
                    <div className="marquee-viewport">
                      <div className="marquee-track">
                        {[...TOOL_STACK, ...TOOL_STACK].map((tool, index) => (
                          <span key={`${tool}-${index}`} className="dark-tool-pill">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. Client Testimonials */}
        <section id="reviews" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="section-eyebrow">Client Feedback</span>
                <h2 className="section-title">Trusted for Quality, Speed &amp; Clarity</h2>
                <p className="section-subtitle">
                  Verified client endorsements and 5.0-star Upwork reviews across CV screening,
                  healthcare sourcing, and full-cycle talent acquisition.
                </p>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="endorsement-strip" aria-label="Client endorsement counts">
                {ENDORSEMENTS.map((item) => (
                  <span key={item.label} className="endorsement-pill">
                    <span>{item.label}</span>
                    <span className="endorsement-count">• {item.count}</span>
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="reviews-grid">
              {TESTIMONIALS.map((review) => (
                <SpotlightCard key={review.id} as="article" className="review-card">
                  <span className="review-quote-mark" aria-hidden="true">
                    “
                  </span>
                  <div>
                    <div className="review-stars-row">
                      <div className="stars" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, idx) => (
                          <StarIcon key={idx} size={16} />
                        ))}
                      </div>
                      <span className="review-score">{review.rating} ★</span>
                    </div>

                    <blockquote style={{ margin: '18px 0 0' }}>
                      <p className="review-quote">“{review.quote}”</p>
                    </blockquote>
                  </div>

                  <div>
                    <div className="stack-chips" style={{ marginBottom: '14px' }}>
                      {review.endorsed.map((tag) => (
                        <span key={tag} className="stack-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="review-footer">
                      <div>
                        <div className="review-project">{review.project}</div>
                        <div className="review-meta">{review.category}</div>
                      </div>
                      <span className="review-verified">
                        <CheckCircleIcon size={14} />
                        Verified Client
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contact Form & Footer */}
        <section id="contact" className="section">
          <div className="container">
            <Reveal>
              <div className="contact-grid">
                {/* Left Dark Info Card */}
                <SpotlightCard dark className="contact-info-card">
                  <div>
                    <span className="dark-eyebrow">Start a Conversation</span>
                    <h2 className="dark-title" style={{ marginTop: '14px' }}>
                      Let’s Build Your Pipeline—or Land Your Next Role.
                    </h2>
                    <p
                      style={{
                        marginTop: '12px',
                        color: '#cbd5e1',
                        fontSize: '15px',
                        lineHeight: 1.65,
                      }}
                    >
                      Share your hiring targets or career goals. I review every brief personally
                      and respond with clear next steps.
                    </p>
                  </div>

                  <div className="contact-bullets">
                    <div className="contact-bullet">
                      <span className="contact-bullet-icon">
                        <ClockIcon size={18} />
                      </span>
                      <div>
                        <div className="contact-bullet-title">0–4 Hours Avg. Response</div>
                        <div className="contact-bullet-desc">
                          Open to contract, retainer, and 30+ hrs/week engagements
                        </div>
                      </div>
                    </div>
                    <div className="contact-bullet">
                      <span className="contact-bullet-icon">
                        <CheckCircleIcon size={18} />
                      </span>
                      <div>
                        <div className="contact-bullet-title">Dual-Track Support</div>
                        <div className="contact-bullet-desc">
                          Dedicated workflows for Employers &amp; Reverse Recruiting clients
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={UPWORK_PROFILE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="upwork-link-btn"
                  >
                    <span>View Verified Upwork Profile</span>
                    <ArrowUpRightIcon size={17} />
                  </a>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="whatsapp-link-btn"
                    aria-label="Chat on WhatsApp"
                  >
                    <span className="whatsapp-btn-left">
                      <WhatsAppIcon size={20} />
                      Chat on WhatsApp
                    </span>
                    <span className="whatsapp-btn-num">+92 308 2428516</span>
                  </a>

                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="linkedin-link-btn"
                    aria-label="Connect on LinkedIn"
                  >
                    <span className="linkedin-btn-left">
                      <LinkedInIcon size={20} />
                      Connect on LinkedIn
                    </span>
                    <ArrowUpRightIcon size={16} />
                  </a>
                </SpotlightCard>

                {/* Right Form Card */}
                <SpotlightCard className="contact-form-card">
                  {submitted ? (
                    <div className="form-success-box" role="status" aria-live="polite">
                      <span className="success-icon-circle">
                        <CheckIcon size={24} />
                      </span>
                      <h3 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                        Inquiry Received, {formData.name.split(' ')[0]}!
                      </h3>
                      <p style={{ fontSize: '15px', color: '#475569', maxWidth: '46ch' }}>
                        Thank you for reaching out regarding{' '}
                        <strong>
                          {formData.inquiryType === 'hiring'
                            ? 'Hiring & Talent Acquisition'
                            : 'Reverse Recruiting & Career Support'}
                        </strong>
                        . Mohsin typically replies within 0–4 hours to confirm a call slot.
                      </p>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ marginTop: '6px' }}
                        onClick={() => {
                          setSubmitted(false)
                          setFormData({
                            name: '',
                            email: '',
                            inquiryType: formData.inquiryType,
                            message: '',
                          })
                        }}
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate>
                      <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                          Book a Discovery Call
                        </h3>
                        <p style={{ marginTop: '4px', fontSize: '14.5px', color: '#64748b' }}>
                          Select your track and drop a short brief below.
                        </p>
                      </div>

                      <div className="form-grid">
                        <div className="field">
                          <label htmlFor="contact-name">Full Name</label>
                          <input
                            id="contact-name"
                            type="text"
                            placeholder="Alex Morgan"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="contact-email">Work or Personal Email</label>
                          <input
                            id="contact-email"
                            type="email"
                            placeholder="alex@company.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>

                        <div className="field is-full">
                          <label>Inquiry Type</label>
                          <div className="inquiry-pills" role="group" aria-label="Inquiry type">
                            <button
                              type="button"
                              className={`inquiry-pill-btn ${
                                formData.inquiryType === 'hiring' ? 'is-selected' : ''
                              }`}
                              onClick={() => setFormData({ ...formData, inquiryType: 'hiring' })}
                            >
                              <BuildingIcon size={16} />
                              Hiring for My Team
                            </button>
                            <button
                              type="button"
                              className={`inquiry-pill-btn ${
                                formData.inquiryType === 'reverse' ? 'is-selected' : ''
                              }`}
                              onClick={() => setFormData({ ...formData, inquiryType: 'reverse' })}
                            >
                              <UserCheckIcon size={16} />
                              Reverse Recruiting (Job Seeker)
                            </button>
                          </div>
                        </div>

                        <div className="field is-full">
                          <label htmlFor="contact-message">Project Details or Target Roles</label>
                          <textarea
                            id="contact-message"
                            placeholder={
                              formData.inquiryType === 'hiring'
                                ? 'Tell me about the roles you are hiring for (e.g., Senior Software Engineer, Healthcare, Operations), timeline, and location...'
                                : 'Share your target job titles, industry, and where you want help (Resume/LinkedIn, Outreach, Interview Prep)...'
                            }
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                          />
                        </div>

                        {formError && (
                          <div className="field is-full">
                            <span className="form-error" role="alert">
                              {formError}
                            </span>
                          </div>
                        )}

                        <div className="field is-full" style={{ marginTop: '4px' }}>
                          <button type="submit" className="btn btn-teal" style={{ width: '100%' }}>
                            Send Inquiry &amp; Request Call
                            <SendIcon size={15} />
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </SpotlightCard>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="nav-brand-group">
            <img
              src={profileImg}
              alt="Mohsin Musheer"
              className="nav-avatar"
              width={32}
              height={32}
              style={{ width: '32px', height: '32px' }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>Mohsin Musheer</div>
              <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                Full-Cycle &amp; Reverse Recruiter • Sourcing Specialist
              </div>
            </div>
          </div>

          <div className="footer-links">
            <a href="#overview">Overview</a>
            <a href="#services">Services</a>
            <a href="#case-studies">Case Studies</a>
            <a href="#reviews">Reviews</a>
            <a href={UPWORK_PROFILE_URL} target="_blank" rel="noreferrer">
              Upwork Profile
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>

          <div className="footer-copy">
            © {new Date().getFullYear()} Mohsin Musheer. All rights reserved.
          </div>
        </div>
      </footer>

      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onInquire={(presetType) => scrollToContact(presetType)}
      />

      {/* Floating WhatsApp Bubble */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Contact Mohsin on WhatsApp"
        title="Chat on WhatsApp — +92 308 2428516"
      >
        <WhatsAppIcon size={28} />
        <span className="whatsapp-fab-ping" aria-hidden="true" />
      </a>

      {/* Floating LinkedIn Bubble */}
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noreferrer"
        className="linkedin-fab"
        aria-label="Connect with Mohsin on LinkedIn"
        title="Connect on LinkedIn"
      >
        <LinkedInIcon size={26} />
      </a>
    </>
  )
}
