// Content the site shipped with. Shown when the CMS has no entries yet (or the
// database is unreachable), and used to seed the CMS the first time.

export type ProgramSummary = {
  slug: string
  title: string
  pillarLabel: string
  thematicPillar: string
  summary: string
  image: string
  highlights: string[]
  status: string
  partner?: string
}

export const FALLBACK_PROGRAMS: ProgramSummary[] = [
  {
    slug: 'computer-appreciation',
    title: 'Computer Appreciation & Office Productivity',
    pillarLabel: 'Digital Inclusion',
    thematicPillar: 'digital-economy',
    summary:
      'Free, beginner-friendly training equipping young people with computing fundamentals, typing dexterity, Microsoft Office competency, and internet research skills.',
    image: '/images/programs/computer-lab.jpg',
    highlights: ['12-Week Practical Lab Cohorts', '100% Tuition-Free Workstations', 'Office Software Certification'],
    status: 'active',
  },
  {
    slug: 'music-training',
    title: 'Creative Arts, Drumming & Music Training',
    pillarLabel: 'Creative Expression',
    thematicPillar: 'music',
    summary:
      'Hands-on studio music training nurturing young talent in drum kit mastery, keyboard chord progressions, vocal control, and digital audio mixing.',
    image: '/images/hero/website-banner.png',
    highlights: ['Live Performance Skills', 'Digital Audio Workstation Intro', 'Mentorship with Musicians'],
    status: 'active',
  },
  {
    slug: 'youth-rehabilitation',
    title: 'Youth Rehabilitation & Social Reintegration',
    pillarLabel: 'Dignity & Recovery',
    thematicPillar: 'rehabilitation',
    summary:
      'Comprehensive recovery support for youth battling substance abuse, offering confidential cognitive behavioral counseling, peer therapy, and family reconciliation.',
    image: '/images/community/field-visit-2.jpg',
    highlights: ['Clinical Psychosocial Therapy', 'Relapse Prevention Support', 'Dignified Community Reintegration'],
    status: 'active',
  },
  {
    slug: 'volunteerism-academy',
    title: 'Volunteerism Academy & Corporate Internships',
    pillarLabel: 'Workforce Readiness',
    thematicPillar: 'volunteerism',
    summary:
      'Structured career development pairing university graduates with 6-month corporate internships across leading industrial partners including NLNG and PHCCIMA.',
    image: '/images/programs/volunteer-academy.jpg',
    highlights: ['6-Month Paid Corporate Placements', 'ATS Resume & Interview Coaching', '80%+ Direct Employment Transition'],
    status: 'active',
  },
  {
    slug: 'youth-health-awareness',
    title: 'Youth Health, Wellness & Routine Immunization',
    pillarLabel: 'Public Health',
    thematicPillar: 'health',
    summary:
      'School-based wellness assemblies, menstrual hygiene advocacy, and community road shows promoting childhood immunization under our IMPA initiative.',
    image: '/images/gallery/workshop-2.jpg',
    highlights: ['Routine Vaccine Awareness', 'Menstrual Hygiene Kit Distributions', 'School Health Club Mentorship'],
    status: 'active',
  },
  {
    slug: 'girl-child-advocacy',
    title: 'Girl Child Advocacy, STEM & Mentorship',
    pillarLabel: 'Gender Equity',
    thematicPillar: 'advocacy',
    summary:
      'Empowering young girls through educational retention scholarships, leadership development, STEM mentorship, and advocacy for the Child Rights Act.',
    image: '/images/hero/cbf-banner-2.png',
    highlights: ['Full School Retention Scholarships', 'Assertive Leadership Labs', 'Protection Against Early Marriage'],
    status: 'active',
  },
]

export type TestimonialItem = {
  personName: string
  roleOrProgram: string
  programLabel: string
  quote: string
  photo?: string
  headline?: string
  isFeaturedStory?: boolean
}

export const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    personName: 'Mrs. A.',
    roleOrProgram: 'Office Assistant & Small Business Administrator, Port Harcourt',
    programLabel: 'Computer Appreciation Program',
    headline: 'Free Computer Training Turned My Job Outputs Around',
    isFeaturedStory: true,
    quote:
      'For years, I was a full-time young housewife. When I eventually stepped into the workforce as an office assistant, I quickly realized that my lack of computer skills was holding me back. The cost of commercial classes was out of reach on my modest salary. Just when I was about to give up, a concerned friend told me about the free computer appreciation training at Caywood Brown Foundation. With hesitation and hope, I walked through their doors in Port Harcourt. What I found was not just a training program, but a lifeline. Today, my work output has dramatically improved, my confidence soared, my boss took notice — and I was recently promoted!',
  },
  {
    personName: 'Blessing E., 22',
    roleOrProgram: 'Office Assistant, Rivers State',
    programLabel: 'Digital Literacy',
    photo: '/images/testimonials/madam-1.png',
    quote:
      'Learning the basics changed my entire career path. From having zero confidence on a keyboard to mastering Microsoft Office and data entry, I am now gainfully employed.',
  },
  {
    personName: 'Peterson Tochukwu',
    roleOrProgram: 'Session Drummer, Port Harcourt',
    programLabel: 'Music Academy',
    photo: '/images/testimonials/madam-2.png',
    quote:
      'A skill that now pays my bills. The practical drum kit and live performance sessions took my raw interest and turned it into a viable career as a session instrumentalist.',
  },
  {
    personName: 'Rio P.',
    roleOrProgram: 'Rehabilitation Graduate & Peer Mentor',
    programLabel: 'Youth Rehabilitation',
    photo: '/images/testimonials/madam-4.png',
    quote:
      'When substance addiction almost destroyed my future, the foundation gave me a structured path to recovery, psychosocial counseling, and a true second chance at life.',
  },
  {
    personName: 'Hope S.',
    roleOrProgram: 'Multinational Professional, Academy Alumna',
    programLabel: 'Volunteerism Academy',
    quote:
      'As an unemployed graduate, six months of volunteer internship in a partner firm gave me workplace ethics, leadership habits, and the professional network that led to full-time employment.',
  },
  {
    personName: 'Evelyn',
    roleOrProgram: 'SS2 Student, Rivers Secondary School',
    programLabel: 'Youth Health & Wellness',
    quote:
      'The school-based health session taught us about hygiene, nutrition, and emotional wellness. I finally understand how to take charge of my health and help my younger siblings.',
  },
  {
    personName: 'Mercy P.',
    roleOrProgram: 'Youth Advocate & Scholarship Recipient',
    programLabel: 'Girl Child Advocacy',
    quote:
      'The leadership workshops and safe-space dialogues broke the fear holding me back. For the first time, I felt confident speaking up and advocating for my education.',
  },
]

export type TeamMemberItem = {
  name: string
  role: string
  bio: string
  photo?: string
  email?: string
  location?: string
}

// Only the founder is listed: the page's own copy introduces the founder, and
// the other names it used to show had placeholder email addresses.
export const FALLBACK_TEAM: TeamMemberItem[] = [
  {
    name: 'Senator Dr. Ipalibo Harry Banigo',
    role: 'Founder & Chairperson',
    bio: 'Visionary public health leader and philanthropist who established the Caywood Brown Foundation in 2006 in memory of her late father, Caywood Brown. Dedicated to empowering youth across the Niger Delta.',
    photo: '/images/about/senator-scaled.jpg',
    email: 'caywoodbrowndocs@gmail.com',
    location: 'Rivers State, NG',
  },
]
