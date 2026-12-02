export interface ExpertiseCapability {
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExpertiseProject {
  title: string;
  tag: string;
  summary: string;
  impact: string;
  surface: 'navy' | 'blue' | 'ice' | 'white';
}

export interface ExpertiseStep {
  num: string;
  title: string;
  detail: string;
}

export interface ExpertiseField {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  cardTheme: 'blue' | 'dark' | 'ice' | 'white' | 'periwinkle';
  icon: 'pen' | 'mic' | 'chart' | 'people' | 'chat';
  cardItems: string[];
  heroHeadline: string;
  heroLead: string;
  overview: string;
  metrics: { value: string; label: string }[];
  capabilities: ExpertiseCapability[];
  projects: ExpertiseProject[];
  process: ExpertiseStep[];
  ctaHeading: string;
  ctaCopy: string;
}

export const expertiseFields: ExpertiseField[] = [
  {
    slug: 'creative-design',
    num: '01',
    title: 'Creative Design',
    shortTitle: 'Creative Design',
    cardTheme: 'blue',
    icon: 'pen',
    cardItems: [
      'Branding & identity',
      'Posters & brochures',
      'Social & event creatives',
    ],
    heroHeadline: 'Visual identities built for clarity and lasting recall.',
    heroLead:
      'From foundational brand architecture to editorial print and high-impact digital campaigns — crafted with typographic discipline and unmistakable presence.',
    overview:
      'Great design is never decorative noise. Every color, grid, and typeface is chosen to clarify what a brand stands for and make people feel an immediate connection across digital and physical touchpoints.',
    metrics: [
      { value: 'Brand Systems', label: 'Logos, guidelines & visual language' },
      { value: 'Editorial Print', label: 'Posters, brochures & compendiums' },
      { value: 'Campaign Assets', label: 'Social kits & event creatives' },
    ],
    capabilities: [
      {
        title: 'Branding & Identity',
        description:
          'Cohesive visual identity systems designed to scale seamlessly from business cards to stage backdrops and digital interfaces.',
        deliverables: [
          'Logo marks & wordmarks',
          'Color & typography systems',
          'Brand guidelines & stationery',
        ],
      },
      {
        title: 'Posters & Brochures',
        description:
          'High-contrast editorial layouts engineered to command attention in exhibitions, campuses, conferences, and corporate publications.',
        deliverables: [
          'Keynote & exhibition posters',
          'Multi-page corporate brochures',
          'Print-ready artwork & layouts',
        ],
      },
      {
        title: 'Social & Event Creatives',
        description:
          'Consistent digital storytelling kits and spatial creatives that keep audiences engaged before, during, and after launch.',
        deliverables: [
          'Social campaign templates',
          'Speaker & countdown cards',
          'Stage screens & digital invites',
        ],
      },
    ],
    projects: [
      {
        title: 'Apex Brand Identity System',
        tag: 'BRANDING & IDENTITY',
        summary:
          'End-to-end visual architecture including monogram, type scale, packaging accents, and digital brand playbook.',
        impact: 'Unified 14+ brand touchpoints',
        surface: 'navy',
      },
      {
        title: 'Editorial Exhibition Poster Series',
        tag: 'POSTERS & PRINT',
        summary:
          'Bold Swiss-inspired typographic poster collection balancing geometric contrast with clear visual hierarchy.',
        impact: 'Featured across 6 live venues',
        surface: 'ice',
      },
      {
        title: 'Global Talent Program Compendium',
        tag: 'BROCHURES',
        summary:
          'Executive multi-page print and interactive PDF guide crafted for leadership onboarding and partner briefings.',
        impact: 'Adopted company-wide',
        surface: 'white',
      },
      {
        title: 'National Conclave Visual Kit',
        tag: 'SOCIAL & EVENT CREATIVES',
        summary:
          'Complete digital campaign system spanning speaker spotlights, agenda graphics, lanyards, and main-stage LEDs.',
        impact: '3.2x audience social engagement',
        surface: 'blue',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Brand Immersion',
        detail: 'Audit audience, positioning, tone, and real-world touchpoints before opening a canvas.',
      },
      {
        num: '02',
        title: 'Direction & Craft',
        detail: 'Explore bold visual territories, refine typography and grids, and stress-test across formats.',
      },
      {
        num: '03',
        title: 'System Handoff',
        detail: 'Deliver print-ready files, editable templates, and clean documentation for effortless consistency.',
      },
    ],
    ctaHeading: 'Need a sharper visual identity or campaign?',
    ctaCopy: 'Let’s craft branding, posters, or creative systems that make your audience stop and remember.',
  },
  {
    slug: 'events-experiences',
    num: '02',
    title: 'Events & Experiences',
    shortTitle: 'Events & Experiences',
    cardTheme: 'dark',
    icon: 'mic',
    cardItems: [
      'Event management',
      'Hosting & anchoring',
      'Event branding',
    ],
    heroHeadline: 'Live moments orchestrated with energy, poise, and precision.',
    heroLead:
      'From stage direction and high-energy anchoring to cohesive spatial branding — turning gatherings into unforgettable shared experiences.',
    overview:
      'An exceptional event lives in the rhythm between backstage logistics and onstage warmth. By combining event production discipline with natural stage presence and visual storytelling, every moment feels intentional.',
    metrics: [
      { value: 'Live Production', label: 'Run-of-show & end-to-end execution' },
      { value: 'Stage Hosting', label: 'Keynote anchoring & panel moderation' },
      { value: 'Spatial Identity', label: 'Stage visuals, wayfinding & collateral' },
    ],
    capabilities: [
      {
        title: 'Event Management',
        description:
          'Structured planning, vendor coordination, show-flow scripting, and crisp on-ground execution so hosts can stay present.',
        deliverables: [
          'End-to-end run-of-show design',
          'Speaker & backstage coordination',
          'Guest journey & flow management',
        ],
      },
      {
        title: 'Hosting & Anchoring',
        description:
          'Commanding, articulate stage hosting that connects with audiences, keeps pacing sharp, and adapts gracefully in real time.',
        deliverables: [
          'Corporate conclaves & summits',
          'Awards nights & cultural showcases',
          'Fireside chats & panel moderation',
        ],
      },
      {
        title: 'Event Branding',
        description:
          'Visual cohesion across every touchpoint—from registration desks and standees to LED backdrop motion frames.',
        deliverables: [
          'Theme identity & stage backdrops',
          'Badges, passes & welcome kits',
          'Directional signage & photo zones',
        ],
      },
    ],
    projects: [
      {
        title: 'National Business Conclave',
        tag: 'HOSTING & ANCHORING',
        summary:
          'Anchored a full-day executive leadership summit featuring C-suite keynotes, live Q&As, and high-stakes panels.',
        impact: '600+ live attendees',
        surface: 'navy',
      },
      {
        title: 'Verve Annual Summit Experience',
        tag: 'EVENT MANAGEMENT & BRANDING',
        summary:
          'Directed environmental branding, stage layout, agenda pacing, and attendee onboarding from concept to curtain call.',
        impact: '98% attendee satisfaction',
        surface: 'blue',
      },
      {
        title: 'Campus-to-Corporate Showcase',
        tag: 'LIVE PRODUCTION',
        summary:
          'Curated multi-track interactive sessions, live hosting segments, and unified collateral for emerging professionals.',
        impact: '18+ speakers coordinated',
        surface: 'ice',
      },
      {
        title: 'Signature Event Styling — 2020+',
        tag: 'EXPERIENTIAL DESIGN',
        summary:
          'Bespoke aesthetic styling and visual direction blending lighting, spatial typography, and warm hospitality.',
        impact: 'Zero run-of-show delays',
        surface: 'white',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Blueprint & Narrative',
        detail: 'Define the audience arc, pacing beats, visual theme, and logistical milestones.',
      },
      {
        num: '02',
        title: 'Cue Sheets & Design',
        detail: 'Build tight scripts, speaker briefs, stage graphics, and contingency checklists.',
      },
      {
        num: '03',
        title: 'Live Execution',
        detail: 'Lead the room with warmth and precision while keeping backstage transitions seamless.',
      },
    ],
    ctaHeading: 'Planning a summit, showcase, or corporate event?',
    ctaCopy: 'Let’s make your next live experience effortless to run and impossible to forget.',
  },
  {
    slug: 'business-analytics',
    num: '03',
    title: 'Business & Analytics',
    shortTitle: 'Business & Analytics',
    cardTheme: 'ice',
    icon: 'chart',
    cardItems: [
      'Business analysis',
      'Data insights',
      'Reporting & dashboards',
    ],
    heroHeadline: 'Turning complex numbers into clear executive decisions.',
    heroLead:
      'Bridging MBA analytical rigor with visual clarity — transforming raw operational data into structured insights, KPI dashboards, and actionable strategy.',
    overview:
      'Data only creates value when decision-makers can read it in seconds. By combining structured business analysis with strong visual hierarchy, reports shift from cluttered spreadsheets into crisp tools for growth.',
    metrics: [
      { value: 'KPI Clarity', label: 'Decision-ready executive dashboards' },
      { value: 'Process Rigor', label: 'Requirement mapping & gap analysis' },
      { value: 'Visual Stories', label: 'Board decks & insight narratives' },
    ],
    capabilities: [
      {
        title: 'Business Analysis',
        description:
          'Breaking down workflows, stakeholder goals, and bottlenecks into clear requirements and measurable operational improvements.',
        deliverables: [
          'Process & workflow mapping',
          'Requirement & scope documentation',
          'Feasibility & impact assessments',
        ],
      },
      {
        title: 'Data Insights',
        description:
          'Cleaning, structuring, and interpreting operational, customer, and people datasets to uncover trends that move the needle.',
        deliverables: [
          'Trend & cohort diagnostics',
          'Root-cause performance reviews',
          'Strategic recommendation briefs',
        ],
      },
      {
        title: 'Reporting & Dashboards',
        description:
          'Clean, scannable KPI dashboards and recurring executive reports designed so leadership sees signal without noise.',
        deliverables: [
          'Interactive KPI dashboards',
          'Automated weekly/monthly reporting',
          'Executive presentation visuals',
        ],
      },
    ],
    projects: [
      {
        title: 'Cross-Department KPI Command View',
        tag: 'REPORTING & DASHBOARDS',
        summary:
          'Consolidated fragmented team spreadsheets into one clean visual reporting layer tracking SLA, output, and utilization.',
        impact: '65% faster weekly reviews',
        surface: 'navy',
      },
      {
        title: 'Workforce & Hiring Funnel Analytics',
        tag: 'DATA INSIGHTS',
        summary:
          'Analyzed stage-by-stage conversion drop-offs and time-to-fill bottlenecks to streamline recruitment velocity.',
        impact: '28% shorter hiring cycle',
        surface: 'ice',
      },
      {
        title: 'Operational Workflow Diagnostic',
        tag: 'BUSINESS ANALYSIS',
        summary:
          'Mapped stakeholder handoffs and surfaced recurring friction points with a prioritized 90-day optimization roadmap.',
        impact: 'Clear quarterly OKR alignment',
        surface: 'white',
      },
      {
        title: 'Quarterly Growth Narrative Deck',
        tag: 'EXECUTIVE REPORTING',
        summary:
          'Merged analytical models with clean editorial data visualization for confident leadership presentations.',
        impact: 'Adopted as standard template',
        surface: 'blue',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Question Framing',
        detail: 'Identify the exact business decision each metric needs to support—eliminating vanity numbers.',
      },
      {
        num: '02',
        title: 'Modeling & Validation',
        detail: 'Clean datasets, cross-check anomalies, and surface patterns with statistical clarity.',
      },
      {
        num: '03',
        title: 'Visual Synthesis',
        detail: 'Design clear dashboards and executive briefs built for immediate action.',
      },
    ],
    ctaHeading: 'Want sharper clarity from your business data?',
    ctaCopy: 'Let’s turn scattered metrics into clean dashboards and structured insights your team actually uses.',
  },
  {
    slug: 'people-hr',
    num: '04',
    title: 'People & HR',
    shortTitle: 'People & HR',
    cardTheme: 'white',
    icon: 'people',
    cardItems: [
      'Talent acquisition',
      'HR support',
      'Employer branding',
    ],
    heroHeadline: 'Human-centered talent strategy that attracts and retains.',
    heroLead:
      'Uniting MBA HR foundations with design thinking — building structured hiring pipelines, supportive people operations, and compelling employer brands.',
    overview:
      'Strong organizations grow when talent processes feel both structured and genuinely human. From sourcing standout candidates to shaping how a company presents its culture, every touchpoint builds trust.',
    metrics: [
      { value: 'Talent Pipelines', label: 'Structured sourcing & screening' },
      { value: 'People Ops', label: 'Onboarding & HR workflow support' },
      { value: 'Employer Brand', label: 'Culture storytelling & hiring assets' },
    ],
    capabilities: [
      {
        title: 'Talent Acquisition',
        description:
          'Full-cycle recruitment support with crisp role alignment, proactive candidate sourcing, and respectful candidate experiences.',
        deliverables: [
          'Role scoping & scorecard templates',
          'Targeted sourcing & screening',
          'Interview coordination & follow-through',
        ],
      },
      {
        title: 'HR Support',
        description:
          'Practical HR operations, onboarding frameworks, and employee engagement initiatives that keep growing teams aligned.',
        deliverables: [
          'Structured onboarding checklists',
          'HR documentation & policy clarity',
          'Engagement & pulse initiatives',
        ],
      },
      {
        title: 'Employer Branding',
        description:
          'Where HR meets creative design—crafting recruitment campaigns, culture decks, and authentic workplace storytelling.',
        deliverables: [
          'Hiring campaign creative kits',
          'Candidate culture handbooks',
          'LinkedIn & campus brand presence',
        ],
      },
    ],
    projects: [
      {
        title: 'Structured Hiring Playbook',
        tag: 'TALENT ACQUISITION',
        summary:
          'Built standardized role intake briefs, candidate evaluation rubrics, and communication templates for faster alignment.',
        impact: 'Higher shortlist-to-offer ratio',
        surface: 'navy',
      },
      {
        title: 'Employer Brand Visual Kit',
        tag: 'EMPLOYER BRANDING',
        summary:
          'Designed cohesive hiring announcements, team spotlight series, and role decks that elevate brand appeal to top talent.',
        impact: '2.4x inbound applicant quality',
        surface: 'blue',
      },
      {
        title: 'First-30-Days Onboarding Journey',
        tag: 'HR SUPPORT',
        summary:
          'Redesigned new-hire orientation into a clear, welcoming milestone experience reducing early friction.',
        impact: 'Smoother ramp-up experience',
        surface: 'ice',
      },
      {
        title: 'Campus Talent Connect Program',
        tag: 'TALENT & ENGAGEMENT',
        summary:
          'Combined live campus hosting, branded collateral, and streamlined screening to connect emerging graduates with teams.',
        impact: 'Strong campus brand recall',
        surface: 'white',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Culture & Role Alignment',
        detail: 'Understand team dynamics, non-negotiable skills, and what makes the opportunity compelling.',
      },
      {
        num: '02',
        title: 'Structured Execution',
        detail: 'Pair clear evaluation workflows with warm, transparent communication at every stage.',
      },
      {
        num: '03',
        title: 'Long-Term Fit',
        detail: 'Support smooth onboarding and employer-brand storytelling that compounds over time.',
      },
    ],
    ctaHeading: 'Building a stronger team or employer brand?',
    ctaCopy: 'Let’s align your hiring, people processes, and culture storytelling around genuine connection.',
  },
  {
    slug: 'communication-leadership',
    num: '05',
    title: 'Communication & Leadership',
    shortTitle: 'Communication & Leadership',
    cardTheme: 'periwinkle',
    icon: 'chat',
    cardItems: [
      'Public speaking',
      'Team leadership',
      'Workshops & coaching',
    ],
    heroHeadline: 'Clear voice, steady leadership, and rooms that listen.',
    heroLead:
      'Equipping teams and audiences through articulate public speaking, collaborative leadership, and practical communication workshops.',
    overview:
      'Ideas only travel as far as the clarity with which they are shared. Whether speaking to an auditorium, guiding a multidisciplinary crew, or coaching emerging professionals, the goal is always clarity, confidence, and genuine connection.',
    metrics: [
      { value: 'Public Speaking', label: 'Keynotes, talks & guest sessions' },
      { value: 'Team Leadership', label: 'Cross-functional alignment & ownership' },
      { value: 'Workshops', label: 'Interactive communication coaching' },
    ],
    capabilities: [
      {
        title: 'Public Speaking',
        description:
          'Engaging, structured talks on design thinking, career intersections, personal branding, and confident communication.',
        deliverables: [
          'Keynote & guest lectures',
          'Campus & youth leadership talks',
          'Interactive audience Q&A sessions',
        ],
      },
      {
        title: 'Team Leadership',
        description:
          'Bringing creative, technical, and operational contributors together with calm direction, clear expectations, and shared pride.',
        deliverables: [
          'Cross-functional project leadership',
          'Stakeholder alignment & facilitation',
          'Collaborative critique & mentoring',
        ],
      },
      {
        title: 'Workshops & Coaching',
        description:
          'Hands-on practical sessions helping students and professionals sharpen presentation skills, presence, and structured storytelling.',
        deliverables: [
          'Presentation & pitching clinics',
          'Confidence & stage presence drills',
          'Personal positioning & portfolio reviews',
        ],
      },
    ],
    projects: [
      {
        title: 'Designed to Connect — Guest Talk Series',
        tag: 'PUBLIC SPEAKING',
        summary:
          'Interactive sessions exploring how combining creativity, analytics, and people skills builds a resilient modern career.',
        impact: 'Engaged 500+ students & peers',
        surface: 'navy',
      },
      {
        title: 'Multidisciplinary Project Direction',
        tag: 'TEAM LEADERSHIP',
        summary:
          'Led designers, event coordinators, and analysts under tight deadlines with clear communication rituals and calm pacing.',
        impact: 'Consistent on-time delivery',
        surface: 'ice',
      },
      {
        title: 'Executive Presence & Storytelling Clinic',
        tag: 'WORKSHOPS & COACHING',
        summary:
          'Practical workshop guiding participants from cluttered slides to confident, concise narrative delivery.',
        impact: 'Immediate presentation lift',
        surface: 'blue',
      },
      {
        title: 'Career & Portfolio Mentorship Circles',
        tag: 'COACHING',
        summary:
          '1-on-1 and small-group feedback sessions helping young creatives articulate their work and interview with poise.',
        impact: 'Actionable personal roadmaps',
        surface: 'white',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Audience Understanding',
        detail: 'Tailor every talk or workshop to the real challenges, energy, and level of the room.',
      },
      {
        num: '02',
        title: 'Structured Storytelling',
        detail: 'Distill core takeaways into memorable frameworks backed by lived examples.',
      },
      {
        num: '03',
        title: 'Interactive Momentum',
        detail: 'Leave participants with practical tools and renewed confidence they can apply immediately.',
      },
    ],
    ctaHeading: 'Looking for a speaker, facilitator, or workshop lead?',
    ctaCopy: 'Let’s design a session or leadership collaboration that brings energy and clarity to your audience.',
  },
];

export function getExpertiseBySlug(slug: string): ExpertiseField | undefined {
  return expertiseFields.find((item) => item.slug === slug);
}
