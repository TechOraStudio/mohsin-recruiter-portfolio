export const SERVICES_DATA = {
  companies: [
    {
      id: 'full-cycle',
      tag: 'End-to-End Hiring',
      title: 'Full-Cycle Recruiting',
      description:
        'Complete ownership from role intake and job description calibration to technical screening, interview coordination, offer negotiation, and onboarding.',
      points: [
        'Technical (Software, QA, DevOps, Data), Healthcare & Business roles',
        'Structured hiring manager intake & pipeline scorecards',
        'Offer closing & candidate experience management',
      ],
      icon: 'briefcase',
    },
    {
      id: 'sourcing-mapping',
      tag: 'Passive Talent Discovery',
      title: 'Candidate Sourcing & Mapping',
      description:
        'Precision headhunting across competitive talent markets using LinkedIn Recruiter, advanced Boolean strings, GitHub, and niche communities.',
      points: [
        'Deep Boolean & X-Ray search for hard-to-fill roles',
        'Targeted outbound engagement campaigns with high reply rates',
        'Live market mapping & competitor talent benchmarking',
      ],
      icon: 'search',
    },
    {
      id: 'ai-cv-scoring',
      tag: 'Structured Evaluation',
      title: 'AI CV Screening & Scoring',
      description:
        'Objective, rubric-driven candidate evaluation frameworks combining AI CV scoring tools with human domain judgment to eliminate screening noise.',
      points: [
        'Weighted competency rubrics tailored to each requisition',
        'Rapid shortlisting of top-decile applicants with scorecards',
        'Bias-aware, consistent evaluation across high-volume pipelines',
      ],
      icon: 'cpu',
    },
  ],
  seekers: [
    {
      id: 'resume-linkedin',
      tag: 'Executive Positioning',
      title: 'Resume & LinkedIn Optimization',
      description:
        'Transform your career narrative into an ATS-compatible resume and search-optimized LinkedIn profile built to pass both algorithms and human recruiters.',
      points: [
        'Keyword & impact-metric alignment for target roles',
        'LinkedIn headline, About, and recruiter-search SEO tuning',
        'Tailored positioning for technical, ops & leadership tracks',
      ],
      icon: 'fileText',
    },
    {
      id: 'targeted-outreach',
      tag: 'Done-With-You Search',
      title: 'Targeted Job Search & Outreach',
      description:
        'Strategic reverse recruiting that maps high-fit companies, crafts tailored applications, and executes direct outreach to hiring managers and internal recruiters.',
      points: [
        'Curated shortlist of high-probability, vetted job openings',
        'Personalized cold outreach & warm referral messaging',
        'Structured application tracking & weekly pipeline check-ins',
      ],
      icon: 'target',
    },
    {
      id: 'interview-prep',
      tag: 'Offer Readiness',
      title: 'Interview Prep & Strategy',
      description:
        'Practical coaching grounded in 5+ years of real hiring-side experience—so you know exactly what interviewers evaluate and how to negotiate stronger offers.',
      points: [
        'Mock recruiter screens & hiring-manager behavioral drills',
        'Role-specific storytelling & technical/case framing',
        'Compensation benchmarking & offer negotiation strategy',
      ],
      icon: 'messageSquare',
    },
  ],
}

export const CASE_STUDIES = [
  {
    id: 'ai-cv-scoring',
    category: 'Screening Automation',
    title: 'AI-Powered CV & Talent Scoring System',
    summary:
      'Designed a structured, multi-criteria AI CV screening and talent scoring framework to turn hundreds of unvetted applications into ranked, decision-ready shortlists.',
    metricValue: '40% Faster',
    metricLabel: 'Time-to-Shortlist',
    challenge:
      'High-growth clients and remote hiring managers were overwhelmed by hundreds of incoming applications per role, spending hours reviewing mismatched resumes while top candidates dropped out of slow pipelines.',
    approach:
      'Built a weighted talent scoring matrix pairing AI-assisted CV parsing with custom role rubrics (core technical skills, domain depth, tenure stability, and measurable impact). Integrated directly into ATS workflows with standardized recruiter screening notes.',
    result:
      'Cut initial screening turnaround dramatically, reduced overall time-to-hire by up to 40%, and delivered ranked, transparent candidate scorecards that let hiring leads interview only high-signal finalists.',
    metrics: [
      { value: '40%', label: 'Reduction in screening time' },
      { value: 'Top 10%', label: 'Shortlist precision focus' },
      { value: '100%', label: 'Standardized rubric scoring' },
    ],
    tools: ['AI CV Scoring Frameworks', 'Greenhouse ATS', 'Structured Rubrics', 'Spreadsheet Analytics'],
  },
  {
    id: 'tech-healthcare-pipelines',
    category: 'Technical & Healthcare',
    title: 'Technical & Healthcare Talent Pipelines',
    summary:
      'Built proactive passive-talent pipelines across Software Engineering, QA, DevOps, Data Analytics, and specialized US Healthcare roles for distributed teams.',
    metricValue: '200+ Hires',
    metricLabel: 'Annual Retention Focus',
    challenge:
      'Client teams needed simultaneous coverage across scarce technical specialties (Software Engineers, QA, DevOps, Data Analysts) and urgent regional healthcare hiring (Nurses, Healthcare Administrators) under tight timelines.',
    approach:
      'Combined LinkedIn Recruiter projects, advanced Boolean X-Ray search, GitHub sourcing, and niche healthcare communities. Ran multi-touch personalized outreach sequences and conducted thorough pre-screen interviews before client handoff.',
    result:
      'Consistently delivered interview-ready slates within days—including rapid turnaround on Ohio healthcare sourcing and Chicago-based long-term talent engagements—improving qualified pipelines by 40% and lifting offer acceptance.',
    metrics: [
      { value: '558+ hrs', label: 'Dedicated single-client talent build' },
      { value: '+40%', label: 'Qualified pipeline lift' },
      { value: '5.0 ★', label: 'Client rating on speed & fit' },
    ],
    tools: ['LinkedIn Recruiter', 'Boolean X-Ray Search', 'GitHub Sourcing', 'Workday & Greenhouse'],
  },
  {
    id: 'operators-reverse-recruiting',
    category: 'Dual-Track Placement',
    title: 'Operators-to-Executives & Reverse Recruiting',
    summary:
      'End-to-end placement spanning operational coordinators through leadership roles—paired with dedicated reverse recruiting that helps job seekers win interviews.',
    metricValue: '23 Projects',
    metricLabel: 'Global Client & Career Wins',
    challenge:
      'Founders and staffing firms struggled to hire reliable operational leaders and coordinators (including domestic staffing & remote operations), while skilled professionals struggled to break through crowded ATS filters.',
    approach:
      'On the employer side, ran full-cycle headhunting from JD design to reference checks and onboarding. On the candidate side (reverse recruiting), rebuilt resumes and LinkedIn profiles, executed targeted employer outreach, and coached candidates through interviews.',
    result:
      'Bridged both sides of the hiring table: helped organizations scale operational and executive teams efficiently while empowering individual professionals with clear positioning, higher recruiter response rates, and confident offer execution.',
    metrics: [
      { value: '89%', label: 'Upwork Job Success Score' },
      { value: '2,178+', label: 'Logged recruiting hours' },
      { value: '0–4 hrs', label: 'Avg. client response window' },
    ],
    tools: ['Reverse Recruiting Playbook', 'LinkedIn SEO', 'ATS Pipeline Management', 'Interview Scorecards'],
  },
]

export const EDUCATION_CREDENTIALS = [
  {
    title: 'MBA, Human Resource Management',
    meta: 'Islamia University Bahawalpur (IUB) • 2022 – 2024',
  },
  {
    title: 'BBA, Human Resource Management',
    meta: 'Islamia University Bahawalpur (IUB) • 2018 – 2022',
  },
  {
    title: 'MS & BS Business Administration',
    meta: 'Bahauddin Zakariya University (BZU) • Multan',
  },
  {
    title: 'Computer Science Foundation',
    meta: 'Punjab Group of Colleges • Technical Fluency',
  },
]

export const RECRUITER_CREDENTIALS = [
  {
    title: 'Certified Recruiter',
    meta: 'RecruitingSimple • Issued June 2023',
  },
  {
    title: 'Job Search Strategy Certification',
    meta: 'Corvit Systems • Reverse Recruiting & Career Strategy',
  },
  {
    title: 'Verified Global Talent Partner',
    meta: 'Upwork ID Verified • Military Veteran • >30 hrs/week',
  },
  {
    title: 'Proven Scale & Retention',
    meta: '200+ hires onboarded annually • Up to 40% faster time-to-hire',
  },
]

export const TOOL_STACK = [
  'LinkedIn Recruiter',
  'Greenhouse ATS',
  'Workday',
  'Boolean & X-Ray Search',
  'AI CV Scoring Frameworks',
  'GitHub Sourcing',
  'CRM & HRIS Systems',
  'Excel & Hiring Analytics',
  'Recruitment Automation',
  'Google Workspace',
  'Job Board Optimization',
  'Interview Scorecards',
]

export const TESTIMONIALS = [
  {
    id: 'review-quality',
    project: 'Resume Screening Specialist',
    category: 'CV Screening & Evaluation',
    rating: '5.0',
    quote:
      'The quality of his work exceeded my expectations. He is professional, skilled, and easy to work with.',
    endorsed: ['Committed to Quality', 'Professional'],
  },
  {
    id: 'review-healthcare',
    project: 'Healthcare Recruiter – Ohio Sourcing',
    category: 'Healthcare Candidate Pipeline',
    rating: '5.0',
    quote:
      'Mohsin does a great job sourcing strong candidates quickly and consistently delivers on time with reliable performance. Highly recommendable.',
    endorsed: ['Fast Delivery', 'Reliable Performance'],
  },
  {
    id: 'review-ta',
    project: 'Talent Acquisition & Placement',
    category: 'Full-Cycle & Shortlisting',
    rating: '5.0',
    quote:
      'Excellent performance on the Talent Acquisition project. The shortlisted candidates were highly relevant, well-screened, and delivered with great attention to detail and clear communication throughout.',
    endorsed: ['Clear Communicator', 'Detail Oriented'],
  },
]

export const ENDORSEMENTS = [
  { label: 'Committed to Quality', count: 13 },
  { label: 'Clear Communicator', count: 10 },
  { label: 'Accountable for Outcomes', count: 7 },
  { label: 'Reliable', count: 6 },
  { label: 'Solution Oriented', count: 6 },
  { label: 'Detail Oriented', count: 5 },
]
