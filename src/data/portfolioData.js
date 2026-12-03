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
    {
      id: 'recruitment-operations',
      tag: 'Hiring Operations',
      title: 'Recruitment Operations & Process',
      description:
        'Build a consistent, measurable hiring operation from role intake and interview planning to ATS hygiene, funnel reporting, and offer execution.',
      points: [
        'Recruitment workflows, scorecards, and KPI dashboards',
        'Interview coordination and stakeholder communication',
        'Process improvements that reduce time-to-fill and drop-off',
      ],
      icon: 'layers',
    },
    {
      id: 'international-hiring',
      tag: 'US, UK & Global Markets',
      title: 'International & Remote Hiring',
      description:
        'Recruitment support for companies hiring across the US, UK, Europe, GCC, and remote global markets, with role-specific sourcing and local talent understanding.',
      points: [
        'US and UK technical, healthcare, operations & business hiring',
        'GCC and international talent outreach and market mapping',
        'Time-zone-ready interview coordination and candidate pipelines',
      ],
      icon: 'building',
    },
    {
      id: 'diversity-volume-hiring',
      tag: 'Scale & Inclusion',
      title: 'Volume & Diversity Hiring',
      description:
        'Scalable hiring campaigns for growing teams, staffing agencies, and organizations seeking stronger diversity, quality, and pipeline consistency.',
      points: [
        'High-volume sourcing and structured candidate screening',
        'Diversity-led talent outreach and inclusive role branding',
        'Pipeline reporting for hiring managers and agency leaders',
      ],
      icon: 'users',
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
    {
      id: 'career-positioning',
      tag: 'Career Strategy',
      title: 'Career Positioning & Market Fit',
      description:
        'Clarify your strongest target roles, market value, and career story with practical recruiter insight and a focused job-search plan.',
      points: [
        'Target-role, industry, and compensation positioning',
        'Recruiter-led career narrative and story development',
        'A prioritized 30-day application and networking plan',
      ],
      icon: 'target',
    },
    {
      id: 'application-support',
      tag: 'Application Quality',
      title: 'Application & Referral Support',
      description:
        'Improve application quality and build stronger referral pathways through tailored submissions, follow-ups, and professional networking support.',
      points: [
        'Tailored applications for priority US, UK & global roles',
        'Referral and warm-introduction outreach strategies',
        'Weekly application and recruiter-response tracking',
      ],
      icon: 'fileText',
    },
    {
      id: 'global-career-plan',
      tag: 'International Career Growth',
      title: 'Global Job Search Strategy',
      description:
        'Create a market-specific plan for professionals targeting competitive remote or international opportunities across technical, healthcare, and operations roles.',
      points: [
        'US, UK, Europe & GCC market targeting',
        'Country and role-specific resume positioning',
        'Compensation, relocation, and remote-work guidance',
      ],
      icon: 'search',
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
  {
    id: 'technical-remote-pipelines',
    category: 'Remote Technical Recruiting',
    title: 'Remote Technical Team & Niche Role Staffing',
    summary:
      'Full-cycle sourcing and placement for software, data, cloud, engineering, and technical specialist roles across competitive remote markets.',
    metricValue: '40% Lift',
    metricLabel: 'Qualified Pipeline Growth',
    challenge:
      'Remote technical teams needed highly relevant candidates quickly but faced low response rates, large applicant pools, and limited access to passive specialists.',
    approach:
      'Used LinkedIn Recruiter, GitHub, Boolean and X-Ray search, referral networks, and targeted talent campaigns. Combined technical screening with structured funnel tracking and hiring-manager alignment.',
    result:
      'Built stronger passive-talent pipelines, improved qualified candidate coverage by 40%, reduced hiring friction, and supported technical teams with interview-ready shortlists.',
    metrics: [
      { value: '40%', label: 'Qualified pipeline increase' },
      { value: '25%', label: 'Time-to-hire improvement' },
      { value: '30%', label: 'Higher diversity sourcing impact' },
    ],
    tools: ['LinkedIn Recruiter', 'GitHub', 'Boolean Search', 'Greenhouse & Workday'],
  },
  {
    id: 'placement-coordinator-staffing',
    category: 'Domestic Staffing',
    title: 'Placement Coordination for Domestic Staffing',
    summary:
      'End-to-end placement coordination for a domestic staffing firm, from nanny candidate sourcing and screening through interviews, offer coordination, and onboarding.',
    metricValue: 'Fast Placement',
    metricLabel: 'Candidate-to-Interview Speed',
    challenge:
      'The staffing client needed dependable, pre-screened placement candidates while maintaining quick response times, clear family requirements, and a positive candidate experience.',
    approach:
      'Defined role requirements, sourced qualified candidates, reviewed resumes and availability, conducted pre-screen calls, and coordinated interviews and placement follow-ups in an organized ATS-style pipeline.',
    result:
      'Improved coordination between the staffing firm and shortlisted candidates, shortened the screening-to-interview stage, and delivered better-fit placements with consistent communication.',
    metrics: [
      { value: 'Nanny', label: 'Domestic staffing specialization' },
      { value: 'Pre-Screened', label: 'Candidate quality control' },
      { value: 'End-to-End', label: 'Placement coordination' },
    ],
    tools: ['Candidate Screening', 'Interview Coordination', 'Applicant Tracking', 'Client Communication'],
  },
  {
    id: 'employer-branding-hiring',
    category: 'Recruitment Marketing',
    title: 'Employer Branding & Application Growth',
    summary:
      'A targeted recruitment marketing and employer-branding campaign designed to improve application volume, candidate relevance, and hiring-funnel conversion.',
    metricValue: '35% Growth',
    metricLabel: 'Job Application Lift',
    challenge:
      'Hiring teams needed stronger applicant volume and better-role relevance across competitive markets, while job posts were not consistently attracting the intended talent audience.',
    approach:
      'Optimized job descriptions and job-board positioning, developed targeted outreach messaging, and launched multi-platform employer-branding campaigns aligned with role requirements and company identity.',
    result:
      'Improved application activity by 35%, strengthened candidate-role alignment, and gave hiring stakeholders a more consistent, measurable recruitment campaign.',
    metrics: [
      { value: '35%', label: 'Increase in application rates' },
      { value: 'Multi-Channel', label: 'Targeted recruitment outreach' },
      { value: 'Role-Aligned', label: 'Higher candidate relevance' },
    ],
    tools: ['Employer Branding', 'Job Posting Optimization', 'Recruitment Marketing', 'Hiring Analytics'],
  },
]

export const PROFESSIONAL_EXPERIENCE = [
  {
    title: 'Technical Recruiter',
    meta: 'Recruiting Simple • Local & Remote • Mar 2023 – Present',
  },
  {
    title: 'Technical & Healthcare Recruiter',
    meta: 'Twenty80 • Dec 2024 – Feb 2026',
  },
  {
    title: 'Reverse Recruiter',
    meta: 'CarerPK Recruitment Agency • Local Career Services • Mar 2024 – Apr 2025',
  },
  {
    title: 'Full-Cycle Recruiter',
    meta: 'ConsultingWhiz LLC • Jun 2023 – Nov 2023',
  },
  {
    title: 'Recruitment Specialist',
    meta: 'Al Hadi Placement Services • Local Placement • Apr 2023 – Mar 2024',
  },
  {
    title: 'Operations Manager',
    meta: 'Star International Recruiting Agency • Local Operations',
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
  {
    id: 'review-sourcing',
    project: 'LinkedIn Talent Sourcer',
    category: 'LinkedIn Sourcing & Candidate Research',
    rating: '5.0',
    quote:
      'Great work by Mohsin. Professional, reliable, and delivered quality results on time. Highly recommended.',
    endorsed: ['Reliable', 'Committed to Quality'],
  },
  {
    id: 'review-career',
    project: 'Career Placement Specialist',
    category: 'Career Coaching & Placement',
    rating: '5.0',
    quote:
      'Great work - strong sourcing quality, clear communication, and on-time delivery.',
    endorsed: ['Clear Communicator', 'Detail Oriented'],
  },
  {
    id: 'review-technical',
    project: 'Technical Recruiter – Candidate Sourcing',
    category: 'Technical Talent Sourcing',
    rating: '5.0',
    quote:
      'Excellent sourcing skills. Sent relevant candidates with a solid technical background.',
    endorsed: ['Professional', 'Solution Oriented'],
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
