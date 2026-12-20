/**
 * Centralized editable content & placeholder data for Save the Children website.
 * PLACEHOLDER NOTICE: Figures, contact info, bank transfer details, registration
 * numbers, team names, and story names are sample placeholders for demonstration.
 * Replace every value marked with `PLACEHOLDER` before publishing live.
 */

export const IMAGES = {
  hero: '/src/assets/images/hero_children_1797782200131.jpg',
  education: '/src/assets/images/program_education_1797782202498.jpg',
  health: '/src/assets/images/program_health_1797782201867.jpg',
  protection: '/src/assets/images/program_protection_1797782203265.jpg',
  emergency: '/src/assets/images/program_emergency_1797782202049.jpg',
  storyAmina: '/src/assets/images/story_amina_1797782202909.jpg',
} as const;

export const SITE_INFO = {
  name: 'Save the Children',
  tagline: 'A BRIGHTER FUTURE FOR EVERY CHILD',
  // PLACEHOLDER: Replace with verified official registration & contact details
  foundedYear: '1919',
  registrationNumber: 'Charity Reg. No. [000000-PLACEHOLDER]',
  copyright: '© 2026 Save the Children. All rights reserved. Sample placeholder content.',
  helplinePhone: '+1 (800) 555-0199', // PLACEHOLDER
  helplineEmail: 'safeguarding@example-ngo.org', // PLACEHOLDER
  generalEmail: 'info@example-ngo.org', // PLACEHOLDER
  officePhone: '+1 (212) 555-0140', // PLACEHOLDER
  headOfficeAddress: '501 Kings Highway East, Suite 400, Sample City, SC 00000', // PLACEHOLDER
  officeHours: 'Monday to Friday, 9:00 AM – 5:00 PM',
  social: {
    facebook: 'https://facebook.com',
    x: 'https://x.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
  },
};

export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'Our Story', to: '/about#story', description: 'How our mission began and grew' },
      { label: 'Mission and Vision', to: '/about#mission', description: 'What drives our work every day' },
      { label: 'Our Team', to: '/about#team', description: 'Leaders and board members' },
      { label: 'Governance and Transparency', to: '/about#governance', description: 'Annual audits and accountability' },
    ],
  },
  {
    label: 'Our Work',
    to: '/our-work',
    children: [
      { label: 'Education', to: '/our-work/education', description: 'Help every child learn and succeed' },
      { label: 'Health and Nutrition', to: '/our-work/health-nutrition', description: 'Ensure healthy growth and development' },
      { label: 'Child Protection', to: '/our-work/child-protection', description: 'Keep children safe from harm' },
      { label: 'Emergency Response', to: '/our-work/emergency-response', description: 'Support children in crisis and disaster' },
    ],
  },
  {
    label: 'Get Involved',
    to: '/get-involved',
    children: [
      { label: 'Volunteer', to: '/get-involved#volunteer', description: 'Give your time and skills' },
      { label: 'Partner With Us', to: '/get-involved#partner', description: 'Corporate and institutional alliances' },
      { label: 'Fundraise', to: '/get-involved#fundraise', description: 'Rally your community for children' },
      { label: 'Careers', to: '/get-involved#careers', description: 'Join our mission-driven team' },
    ],
  },
  { label: 'News and Stories', to: '/news' },
  {
    label: 'Resources',
    to: '/resources',
    children: [
      { label: 'Annual Reports', to: '/resources#annual-reports', description: 'Yearly impact and financial reviews' },
      { label: 'Policies', to: '/resources#policies', description: 'Safeguarding, anti-fraud, and ethics' },
      { label: 'Publications', to: '/resources#publications', description: 'Research briefs and field studies' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const HOME_HERO = {
  plainTitle: 'Every Child Deserves a',
  accentTitle: 'Future',
  description:
    'We work to give children a healthy start in life, the opportunity to learn, and protection from harm. Together, we can reach the children who need us most.',
  primaryCta: { label: 'Donate Now', to: '/donate' },
  secondaryCta: { label: 'Get Involved', to: '/get-involved' },
  imageAlt: 'Three smiling South Asian children outdoors, with a young girl in a red sweater resting her chin on her hands in the foreground',
};

// PLACEHOLDER: Sample figures from the specification; replace with verified data
export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  icon: 'users' | 'home' | 'book' | 'plus';
}

export const HOME_STATS: StatItem[] = [
  { id: 'children', target: 2.5, decimals: 1, suffix: 'M+', label: 'Children Reached Each Year', icon: 'users' },
  { id: 'communities', target: 1000, suffix: '+', label: 'Communities Supported', icon: 'home' },
  { id: 'schools', target: 5000, suffix: '+', label: 'Schools and Learning Centers', icon: 'book' },
  { id: 'health', target: 1200, suffix: '+', label: 'Health and Nutrition Programs', icon: 'plus' },
];

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  icon: 'book' | 'heart' | 'shield' | 'siren';
  route: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'education',
    slug: 'education',
    title: 'Education',
    shortDesc: 'Help every child learn and succeed.',
    image: IMAGES.education,
    imageAlt: 'Smiling schoolchildren at desks in a bright classroom as a young girl raises her hand eagerly',
    icon: 'book',
    route: '/our-work/education',
  },
  {
    id: 'health-nutrition',
    slug: 'health-nutrition',
    title: 'Health and Nutrition',
    shortDesc: 'Ensure healthy growth and development.',
    image: IMAGES.health,
    imageAlt: 'Smiling toddler happily eating a nutritious meal from a bowl with a spoon',
    icon: 'heart',
    route: '/our-work/health-nutrition',
  },
  {
    id: 'child-protection',
    slug: 'child-protection',
    title: 'Child Protection',
    shortDesc: 'Keep children safe from harm.',
    image: IMAGES.protection,
    imageAlt: 'Young girl smiling warmly while hugging a soft teddy bear inside a safe sunlit room',
    icon: 'shield',
    route: '/our-work/child-protection',
  },
  {
    id: 'emergency-response',
    slug: 'emergency-response',
    title: 'Emergency Response',
    shortDesc: 'Support children in crisis and disaster.',
    image: IMAGES.emergency,
    imageAlt: 'Resilient smiling child wearing a bright red knit hat standing near humanitarian relief tents',
    icon: 'siren',
    route: '/our-work/emergency-response',
  },
];

export const WHY_IT_MATTERS = {
  plainTitle: 'Why It',
  accentTitle: 'Matters',
  body: 'Millions of children still grow up without enough food, a classroom, or a safe place to call home. Your support turns their story from one of struggle to one of hope.',
  ctaLabel: 'Our Impact',
  ctaTo: '/our-work',
};

export interface StoryItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: 'Impact Stories' | 'Press Releases' | 'Events' | 'Blog';
  date: string;
  author: string;
  readTime: string;
  content: string[];
  featured?: boolean;
}

// PLACEHOLDER: Sample stories (placeholder names used to protect privacy)
export const STORIES: StoryItem[] = [
  {
    id: 'story-amina',
    slug: 'a-brighter-tomorrow-for-amina',
    title: 'A Brighter Tomorrow for Amina',
    excerpt: 'With your support, Amina is back in school and dreaming big for the future.',
    image: IMAGES.storyAmina,
    imageAlt: 'Smiling young schoolgirl wearing a pink backpack walking outside a sunlit community school',
    category: 'Impact Stories',
    date: 'October 14, 2026',
    author: 'Field Communications Team',
    readTime: '4 min read',
    featured: true,
    content: [
      'Every morning as the sun climbs over the hills, ten-year-old Amina adjusts the straps of her pink backpack and walks briskly along the path to her community primary school. A year ago, heavy seasonal flooding damaged her old classroom and forced her family to relocate temporarily, putting her studies on hold.',
      'Through our Education and Safe Learning Spaces program, local educators received emergency teaching kits, repaired classroom roofs, and established a welcoming catch-up curriculum so children like Amina could return without falling behind.',
      '“My favorite subject is mathematics, and I love reading aloud with my friends,” Amina shares with a bright smile. Today, more than 240 students in her village attend daily classes supported by trained teachers and a parent-led school committee.',
      'Note: Amina’s name and details are illustrative placeholders created for this website prototype.',
    ],
  },
  {
    id: 'story-classroom',
    slug: 'training-teachers-rural-classrooms',
    title: 'How Trained Teachers Transform Rural Classrooms',
    excerpt: 'Inside five community schools where child-centered reading methods lifted literacy rates.',
    image: IMAGES.education,
    imageAlt: 'Children raising hands enthusiastically in a bright sunlit classroom',
    category: 'Impact Stories',
    date: 'September 28, 2026',
    author: 'Education Advisory Unit',
    readTime: '5 min read',
    content: [
      'Quality teaching is the single strongest factor in whether a child stays in school and thrives. Across our partner districts, teachers are adopting interactive reading corners, storybooks in local languages, and inclusive seating so every student participates confidently.',
      'Within twelve months of continuous mentoring, partner schools recorded stronger attendance among girls and renewed enthusiasm from parents participating in monthly learning fairs.',
      'When educators are equipped and valued, classrooms become engines of confidence and opportunity for an entire generation.',
    ],
  },
  {
    id: 'story-nutrition',
    slug: 'healthy-meals-stronger-starts',
    title: 'Healthy Meals for Stronger First Thousand Days',
    excerpt: 'Community nutrition workers are helping families turn local ingredients into balanced toddler meals.',
    image: IMAGES.health,
    imageAlt: 'Smiling toddler enjoying a bowl of healthy home-prepared food',
    category: 'Blog',
    date: 'September 12, 2026',
    author: 'Health & Nutrition Team',
    readTime: '3 min read',
    content: [
      'Early childhood nutrition lays the foundation for lifelong health, cognitive growth, and resilience against illness. Mobile clinics and neighborhood mothers’ groups partner closely to demonstrate simple, affordable meal preparation using seasonal produce and legumes.',
      'Alongside growth monitoring and immunization drives, clean water access and hygiene workshops ensure families have practical tools to keep young children thriving year-round.',
    ],
  },
  {
    id: 'story-safe-spaces',
    slug: 'safe-spaces-where-children-heal',
    title: 'Building Safe Spaces Where Children Can Heal and Play',
    excerpt: 'Child-friendly centers offer counseling, creative play, and steady protection for vulnerable youth.',
    image: IMAGES.protection,
    imageAlt: 'Young girl smiling and hugging a brown teddy bear in a comforting room',
    category: 'Impact Stories',
    date: 'August 30, 2026',
    author: 'Child Protection Desk',
    readTime: '4 min read',
    content: [
      'Every child deserves a protected environment free from exploitation, neglect, and fear. Our community-led child protection committees connect trained social workers, teachers, and local leaders to spot risks early and support families directly.',
      'Inside child-friendly centers, simple joys — art supplies, reading circles, and reassuring companionship — help children regain confidence and emotional well-being.',
    ],
  },
  {
    id: 'story-emergency-winter',
    slug: 'rapid-winter-relief-displaced-families',
    title: 'Rapid Relief Kits Reach Families Ahead of Winter',
    excerpt: 'Warm clothing, blankets, and temporary classrooms deployed within 72 hours of severe storms.',
    image: IMAGES.emergency,
    imageAlt: 'Smiling child in a warm red knit hat near emergency relief tents',
    category: 'Press Releases',
    date: 'August 15, 2026',
    author: 'Emergency Response Hub',
    readTime: '3 min read',
    content: [
      'When sudden disasters force families from their homes, children are always the most vulnerable. Pre-positioned supplies enabled our local response teams to distribute warm knitwear, solar lamps, clean water filters, and hygiene kits rapidly.',
      'In parallel, temporary learning tents ensure education continues uninterrupted while communities rebuild safer homes and public infrastructure.',
    ],
  },
  {
    id: 'story-annual-forum',
    slug: 'community-child-rights-forum-2026',
    title: 'Join Our Annual Child Rights & Community Forum',
    excerpt: 'Educators, youth advocates, and supporters gather online and in person to shape 2027 goals.',
    image: IMAGES.storyAmina,
    imageAlt: 'Young girl smiling outside her school holding a notebook',
    category: 'Events',
    date: 'July 29, 2026',
    author: 'Public Engagement Office',
    readTime: '2 min read',
    content: [
      'Our annual forum welcomes teachers, parents, volunteers, and institutional partners to review verified annual outcomes and co-design next year’s community priorities.',
      'Sessions cover girls’ education access, maternal and newborn care, child safeguarding standards, and climate-resilient school construction. Registration is open to all community members.',
    ],
  },
];

export const CTA_BANNER = {
  headline: 'Be the reason a child smiles tomorrow.',
  subtext: 'Join thousands of supporters changing children’s lives.',
  buttonLabel: 'Donate Today',
  buttonTo: '/donate',
};

export const NEWSLETTER = {
  title: 'Get Updates',
  subtitle: 'Receive the latest news and stories about our work.',
  placeholder: 'Your email address',
  buttonLabel: 'Subscribe',
  successMessage: 'Thank you for subscribing! You will now receive our latest stories and updates.',
};

export const FOOTER_COLUMNS = [
  {
    title: 'About',
    links: [
      { label: 'Our Story', to: '/about#story' },
      { label: 'Mission and Vision', to: '/about#mission' },
      { label: 'Our Team', to: '/about#team' },
      { label: 'Governance and Transparency', to: '/about#governance' },
      { label: 'Annual Reports', to: '/resources#annual-reports' },
    ],
  },
  {
    title: 'Our Work',
    links: [
      { label: 'Education', to: '/our-work/education' },
      { label: 'Health and Nutrition', to: '/our-work/health-nutrition' },
      { label: 'Child Protection', to: '/our-work/child-protection' },
      { label: 'Emergency Response', to: '/our-work/emergency-response' },
      { label: 'Our Approach', to: '/our-work#approach' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Donate Now', to: '/donate' },
      { label: 'Volunteer', to: '/get-involved#volunteer' },
      { label: 'Partner With Us', to: '/get-involved#partner' },
      { label: 'Fundraise', to: '/get-involved#fundraise' },
      { label: 'Careers & Internships', to: '/get-involved#careers' },
    ],
  },
];

export const ABOUT_DATA = {
  story: {
    founded: '[1919 — PLACEHOLDER]',
    communities: '[1,000+ — PLACEHOLDER]',
    paragraphs: [
      'Save the Children was founded on a bold and simple belief: every child deserves a future. For over a century, alongside parents, teachers, health workers, and local partners, we have championed children’s rights in times of calm and in moments of urgent crisis.',
      'Today, working across communities in urban neighborhoods and remote rural regions alike, our teams deliver lasting solutions rooted in local leadership and measurable outcomes.',
    ],
  },
  mission: 'To inspire breakthroughs in the way the world treats children, and to achieve immediate and lasting change in their lives.',
  vision: 'A world in which every child attains the right to survival, protection, development and participation.',
  values: [
    { name: 'Accountability', desc: 'We take personal responsibility for using our resources efficiently, achieving measurable results, and being accountable to supporters, partners, and children.' },
    { name: 'Ambition', desc: 'We are demanding of ourselves and our colleagues, set high goals, and are committed to improving the quality of everything we do for children.' },
    { name: 'Collaboration', desc: 'We respect and value each other, thrive on our diversity, and work with partners to leverage our global strength in making a difference for children.' },
    { name: 'Creativity', desc: 'We are open to new ideas, embrace change, and take disciplined risks to develop sustainable solutions for and with children.' },
    { name: 'Integrity', desc: 'We aspire to live to the highest standards of personal honesty and behavior; we never compromise our reputation and always act in the best interests of children.' },
  ],
  childRights:
    'Every program we design is rooted in the UN Convention on the Rights of the Child. We believe children are active rights-holders whose voices, dignity, and safety must guide policy, budgeting, and community action.',
  // PLACEHOLDER: Sample leadership profiles
  team: [
    { name: 'Dr. Ananya Mehta', role: 'Chief Executive Officer (Placeholder)', bio: '20+ years leading community health and child education initiatives across South Asia and globally.' },
    { name: 'David Okafor', role: 'Director of Programs (Placeholder)', bio: 'Specializes in inclusive schooling, emergency education continuity, and participatory community design.' },
    { name: 'Farah Rahman', role: 'Head of Child Safeguarding (Placeholder)', bio: 'Leads global protection frameworks, helpline operations, and UNCRC compliance audits.' },
    { name: 'Thomas Lindholm', role: 'Chief Financial Officer (Placeholder)', bio: 'Oversees annual independent financial audits, donor stewardship, and transparent reporting.' },
    { name: 'Meera Nair', role: 'Board Chair (Placeholder)', bio: 'Former public education commissioner and lifelong advocate for girls’ secondary schooling.' },
    { name: 'Samuel Alvarez', role: 'Emergency Operations Lead (Placeholder)', bio: 'Coordinates rapid humanitarian relief teams, shelter logistics, and disaster preparedness.' },
  ],
};

export interface ProgramDetail {
  slug: string;
  heroPlain: string;
  heroAccent: string;
  seoTitle: string;
  seoDesc: string;
  heroImage: string;
  heroImageAlt: string;
  challengeTitle: string;
  challengeText: string;
  solutions: { title: string; desc: string }[];
  impactCounters: { value: string; label: string }[];
  tiers: { amount: number; desc: string }[];
  ctaLabel: string;
  emergencyAppeal?: {
    title: string;
    raised: number;
    goal: number;
    note: string;
  };
  safeguardingBox?: boolean;
}

export const PROGRAM_DETAILS: Record<string, ProgramDetail> = {
  education: {
    slug: 'education',
    heroPlain: 'Education: Every Child',
    heroAccent: 'Learning',
    seoTitle: 'Children’s Education Programs | Save the Children',
    seoDesc: 'Help every child access safe classrooms, trained teachers, early childhood learning, and essential reading and life skills.',
    heroImage: IMAGES.education,
    heroImageAlt: 'Smiling children in a sunlit classroom with a girl raising her hand',
    challengeTitle: 'Barriers Standing Between Children and the Classroom',
    challengeText:
      'Poverty, long and unsafe distances to school, shortages of trained teachers, and persistent barriers for girls keep millions of children out of classrooms — robbing them of the chance to read, build confidence, and shape their own futures.',
    solutions: [
      { title: 'Early childhood learning', desc: 'Play-based preschool centers preparing young minds for a strong start in primary school.' },
      { title: 'Access to school', desc: 'School kits, safe transport stipends, and community outreach to enroll out-of-school children.' },
      { title: 'Quality teaching', desc: 'Continuous coaching, modern lesson guides, and literacy toolkits for local educators.' },
      { title: 'Safe learning spaces', desc: 'Child-friendly, weather-resilient classrooms equipped with clean water and separate restrooms.' },
      { title: 'Girls’ education', desc: 'Mentorship, scholarships, and family dialogue removing barriers that hold girls back.' },
      { title: 'Reading and life skills', desc: 'Local-language libraries, reading camps, and practical problem-solving for adolescents.' },
    ],
    impactCounters: [
      { value: '1.2M+', label: 'Children Enrolled (Placeholder)' },
      { value: '48,000+', label: 'Teachers Trained (Placeholder)' },
      { value: '5,000+', label: 'Schools Supported (Placeholder)' },
    ],
    tiers: [
      { amount: 10, desc: 'Provides a complete school kit with notebooks, pencils, and a durable backpack.' },
      { amount: 25, desc: 'Supports practical teacher training workshops and classroom reading aids.' },
      { amount: 50, desc: 'Helps sponsor a girl’s education supplies and mentorship for an entire year.' },
    ],
    ctaLabel: 'Donate to Education',
  },
  'health-nutrition': {
    slug: 'health-nutrition',
    heroPlain: 'Health and Nutrition: A Healthy Start for Every',
    heroAccent: 'Child',
    seoTitle: 'Child Health and Nutrition Programs | Save the Children',
    seoDesc: 'Preventable illnesses and malnutrition threaten young lives. Support maternal care, immunization, nutrition, and clean water.',
    heroImage: IMAGES.health,
    heroImageAlt: 'Healthy smiling toddler eating nutritious food from a bowl',
    challengeTitle: 'Preventable Risks in the Earliest Years',
    challengeText:
      'Malnutrition, diarrhea, pneumonia, and lack of skilled birth care remain leading threats to children under five. Too many families in rural or low-income communities live miles away from the nearest equipped clinic or clean drinking water source.',
    solutions: [
      { title: 'Maternal and newborn care', desc: 'Skilled birth attendants, prenatal checkups, and essential newborn warmth kits.' },
      { title: 'Immunization', desc: 'Cold-chain outreach drives ensuring children receive life-saving routine vaccines.' },
      { title: 'Nutrition', desc: 'Early screening, therapeutic foods, and cooking workshops using local crops.' },
      { title: 'Primary healthcare', desc: 'Strengthening neighborhood clinics with essential medicines and child-focused care.' },
      { title: 'Mobile clinics', desc: 'Bringing nurses, pediatric checkups, and health counseling straight to remote villages.' },
      { title: 'WASH (Water & Hygiene)', desc: 'Safe drinking water systems, handwashing stations, and community sanitation training.' },
    ],
    impactCounters: [
      { value: '840K+', label: 'Children Screened for Nutrition (Placeholder)' },
      { value: '1,200+', label: 'Health Programs Active (Placeholder)' },
      { value: '320K+', label: 'Mothers Supported (Placeholder)' },
    ],
    tiers: [
      { amount: 10, desc: 'Provides essential vitamin supplements and oral rehydration packs for ten children.' },
      { amount: 25, desc: 'Supports a week of nutritious therapeutic feeding for a recovering toddler.' },
      { amount: 50, desc: 'Helps equip a mobile health outreach day serving dozens of remote families.' },
    ],
    ctaLabel: 'Donate to Health',
  },
  'child-protection': {
    slug: 'child-protection',
    heroPlain: 'Child Protection: Every Child',
    heroAccent: 'Safe',
    seoTitle: 'Child Protection Programs | Stop Abuse, Child Labor and Exploitation',
    seoDesc: 'Protecting children from violence, child labor, early marriage, trafficking, and neglect through community-led safety networks.',
    heroImage: IMAGES.protection,
    heroImageAlt: 'Smiling young girl hugging a soft teddy bear inside a safe room',
    challengeTitle: 'Keeping Childhood Safe from Harm',
    challengeText:
      'Economic stress, displacement, and weak safety nets put children at heightened risk of child labor, early marriage, violence, trafficking, and neglect. True protection starts by listening to children and strengthening the families and communities around them.',
    solutions: [
      { title: 'Prevention awareness', desc: 'Community dialogues and school sessions teaching families how to recognize and prevent abuse.' },
      { title: 'Child protection committees', desc: 'Trained local groups monitoring child safety and connecting families to practical help.' },
      { title: 'Case management', desc: 'Dedicated social workers offering confidential individualized support and safe referral pathways.' },
      { title: 'Ending child labor and early marriage', desc: 'Household livelihood support paired with school re-enrollment and advocacy.' },
      { title: 'Safe spaces', desc: 'Welcoming centers for play, peer support, and psychosocial recovery after trauma.' },
      { title: 'Online safety', desc: 'Digital literacy training empowering youth and parents to stay safe in connected spaces.' },
    ],
    impactCounters: [
      { value: '410K+', label: 'Children in Safe Spaces (Placeholder)' },
      { value: '1,850+', label: 'Protection Committees (Placeholder)' },
      { value: '24/7', label: 'Confidential Helpline Access (Placeholder)' },
    ],
    tiers: [
      { amount: 10, desc: 'Supplies creative play and emotional recovery materials for a child-friendly space.' },
      { amount: 25, desc: 'Supports community training to prevent child labor and early marriage.' },
      { amount: 50, desc: 'Funds confidential case management visits for vulnerable families in need.' },
    ],
    ctaLabel: 'Support Child Protection',
    safeguardingBox: true,
  },
  'emergency-response': {
    slug: 'emergency-response',
    heroPlain: 'Emergency Response: First to Respond, Last to',
    heroAccent: 'Leave',
    seoTitle: 'Emergency Relief for Children | Floods, Earthquakes and Humanitarian Crisis',
    seoDesc: 'When disaster strikes, children are the most vulnerable. Support rapid relief, shelter, health care, and recovery.',
    heroImage: IMAGES.emergency,
    heroImageAlt: 'Resilient smiling child wearing a red knit hat at a relief camp',
    challengeTitle: 'When Disaster Strikes, Children Are the Most Vulnerable',
    challengeText:
      'Floods, earthquakes, extreme heat, and sudden displacement disrupt every pillar of a child’s life overnight. Our pre-positioned supplies and local teams act swiftly to save lives, restore safety, and help communities rebuild stronger than before.',
    solutions: [
      { title: 'Immediate relief', desc: 'Rapid delivery of clean water, blankets, warm clothing, hygiene kits, and temporary shelter.' },
      { title: 'Health and nutrition', desc: 'Emergency medical teams and infant feeding spaces operating inside relief zones.' },
      { title: 'Protection', desc: 'Tracing separated families and establishing secure child-friendly tents immediately.' },
      { title: 'Learning continuity', desc: 'Temporary learning spaces and school-in-a-box kits so children keep studying.' },
      { title: 'Recovery', desc: 'Repairing schools, health posts, and helping families restore everyday livelihoods.' },
      { title: 'Preparedness', desc: 'Training communities in early-warning plans and climate-resilient infrastructure.' },
    ],
    impactCounters: [
      { value: '72 hrs', label: 'Target Deployment Time (Placeholder)' },
      { value: '620K+', label: 'People Reached in Emergencies (Placeholder)' },
      { value: '95+', label: 'Rapid Response Teams (Placeholder)' },
    ],
    tiers: [
      { amount: 10, desc: 'Delivers warm knitwear and hygiene essentials for one displaced child.' },
      { amount: 25, desc: 'Provides safe drinking water filters and emergency food rations for a family.' },
      { amount: 50, desc: 'Helps equip a temporary learning tent so displaced children keep learning.' },
    ],
    ctaLabel: 'Give Emergency Aid',
    emergencyAppeal: {
      title: 'Current Emergency Appeal: Flood & Shelter Relief (Placeholder)',
      raised: 342500,
      goal: 500000,
      note: 'Sample placeholder progress figure. Replace with live verified fundraising data.',
    },
  },
};

export const DONATION_DATA = {
  // PLACEHOLDER: Sample allocation breakdown (mark clearly as placeholder in UI)
  breakdown: [
    { label: 'Programs & Direct Child Impact', pct: 85, color: '#E4002B' },
    { label: 'Fundraising & Outreach', pct: 8, color: '#FF3B4F' },
    { label: 'Administration & Governance', pct: 7, color: '#111111' },
  ],
  impacts: [
    { amount: 10, text: 'Provides a school kit with notebooks, pencils, and a backpack for one student.' },
    { amount: 25, text: 'Supports teacher training or a week of nutritious toddler recovery meals.' },
    { amount: 50, text: 'Helps sponsor a girl’s education support and safe learning materials for a year.' },
    { amount: 100, text: 'Equips an emergency family kit with clean water filters, blankets, and hygiene items.' },
  ],
  // PLACEHOLDER: Replace with verified official banking instructions
  bankDetails: {
    accountName: 'Save the Children [Placeholder Trust Name]',
    bankName: 'First Community Bank [Placeholder]',
    accountNumber: '0000-1234-5678-9012 [PLACEHOLDER]',
    swiftCode: 'PLACEHOLDERXX',
  },
};

export const JOBS_LIST = [
  { title: 'Regional Education Coordinator', location: 'Field Office – South Region (Placeholder)', type: 'Full-time' },
  { title: 'Child Safeguarding Specialist', location: 'Head Office / Hybrid (Placeholder)', type: 'Full-time' },
  { title: 'Community Health & Nutrition Officer', location: 'Mobile Outreach Unit (Placeholder)', type: 'Full-time' },
  { title: 'Communications & Storytelling Intern', location: 'Remote / Hybrid (Placeholder)', type: '6-month Internship' },
];

export const RESOURCE_GROUPS = [
  {
    id: 'annual-reports',
    title: 'Annual Reports',
    items: [
      { title: 'Annual Impact Report 2025', size: '4.2 MB PDF', year: '2025' },
      { title: 'Annual Impact Report 2024', size: '3.8 MB PDF', year: '2024' },
      { title: 'Annual Impact Report 2023', size: '3.5 MB PDF', year: '2023' },
    ],
  },
  {
    id: 'financials',
    title: 'Audited Financial Statements',
    items: [
      { title: 'Audited Financial Statements FY 2025', size: '2.1 MB PDF', year: '2025' },
      { title: 'Audited Financial Statements FY 2024', size: '1.9 MB PDF', year: '2024' },
    ],
  },
  {
    id: 'publications',
    title: 'Research and Publications',
    items: [
      { title: 'Closing the Rural Literacy Gap: 2026 Field Review', size: '5.4 MB PDF', year: '2026' },
      { title: 'Nutrition in the First 1,000 Days: Community Playbook', size: '3.1 MB PDF', year: '2025' },
      { title: 'Climate-Resilient Classrooms Brief', size: '2.7 MB PDF', year: '2025' },
    ],
  },
  {
    id: 'policies',
    title: 'Policies',
    items: [
      { title: 'Child Safeguarding Policy', size: '1.4 MB PDF', year: 'Updated 2026' },
      { title: 'Anti-Fraud and Bribery Policy', size: '1.1 MB PDF', year: 'Updated 2025' },
      { title: 'Global Code of Conduct', size: '1.6 MB PDF', year: 'Updated 2025' },
    ],
  },
  {
    id: 'media-kit',
    title: 'Media Kit',
    items: [
      { title: 'Brand Guidelines & Logo Package', size: '8.9 MB PDF', year: '2026' },
      { title: 'Press Fact Sheet & Key Figures (Placeholder)', size: '0.9 MB PDF', year: '2026' },
    ],
  },
  {
    id: 'tenders',
    title: 'Tenders',
    items: [
      { title: 'RFP: Solar Lighting for Community Learning Spaces', size: '1.2 MB PDF', year: 'Open' },
      { title: 'Supplier Registration & Ethics Guidelines', size: '1.0 MB PDF', year: 'Ongoing' },
    ],
  },
];

export const REGIONAL_OFFICES = [
  { name: 'Northern Field Office (Placeholder)', address: '120 Valley Road, North District', phone: '+1 (555) 201-0110' },
  { name: 'Southern Field Office (Placeholder)', address: '48 Harbor Avenue, South District', phone: '+1 (555) 202-0120' },
  { name: 'Eastern Response Hub (Placeholder)', address: '89 Riverfront Plaza, East Region', phone: '+1 (555) 203-0130' },
];

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'January 2026 (Placeholder)',
    sections: [
      { id: 'overview', heading: '1. Overview', body: 'This Privacy Policy explains how Save the Children collects, uses, and protects personal information shared through this website. All legal copy on this page is placeholder text and must be reviewed by qualified legal counsel prior to publication.' },
      { id: 'data-collected', heading: '2. Information We Collect', body: 'When you subscribe to updates, submit an inquiry, apply to volunteer, or make a donation, we may collect your name, email address, phone number, and message details. On this prototype website, form submissions remain strictly in your browser and are not transmitted to an external payment processor.' },
      { id: 'how-used', heading: '3. How We Use Information', body: 'We use provided details strictly to respond to your requests, issue donation receipts (once integrated), share requested newsletters, and maintain website security and accessibility.' },
      { id: 'cookies', heading: '4. Cookies & Preferences', body: 'Essential browser storage remembers your cookie consent banner choice. You may decline optional analytics cookies or clear browser storage at any time.' },
      { id: 'your-rights', heading: '5. Your Rights & Contact', body: 'You may request access to, correction of, or deletion of your personal data by contacting our privacy office at info@example-ngo.org (placeholder).' },
    ],
  },
  terms: {
    title: 'Terms of Use',
    updated: 'January 2026 (Placeholder)',
    sections: [
      { id: 'acceptance', heading: '1. Acceptance of Terms', body: 'By accessing this website, you agree to these Terms of Use. These paragraphs are clearly marked placeholder text for demonstration and should be replaced with approved organizational terms before launch.' },
      { id: 'content', heading: '2. Use of Content', body: 'All text, graphics, logos, and editorial materials displayed on this website are provided for informational and nonprofit engagement purposes. Please confirm authorization before reusing the Save the Children name, logo, or photography.' },
      { id: 'donations', heading: '3. Donations & Security', body: 'This prototype includes a front-end donation interface only. No real card or bank payments are processed here. A verified, PCI-compliant payment gateway must be connected prior to live fundraising.' },
      { id: 'links', heading: '4. Third-Party Links', body: 'Links to external social media channels or partner sites are provided for convenience. We are not responsible for the privacy practices or content of third-party websites.' },
      { id: 'changes', heading: '5. Updates to Terms', body: 'We may periodically revise these terms to reflect operational updates. Continued use of the site signifies acceptance of the latest published version.' },
    ],
  },
  safeguarding: {
    title: 'Child Safeguarding Policy',
    updated: 'January 2026 (Placeholder)',
    sections: [
      { id: 'commitment', heading: '1. Zero-Tolerance Commitment', body: 'Save the Children has zero tolerance for any form of child abuse, exploitation, neglect, or harassment. Every staff member, volunteer, partner, and contractor is expected to uphold the highest standards of child safeguarding.' },
      { id: 'standards', heading: '2. Core Safeguarding Principles', body: 'Our safeguarding framework prioritizes the best interests of the child, rigorous recruitment screening, mandatory annual training, safe digital and photographic consent practices, and transparent accountability.' },
      { id: 'photography', heading: '3. Ethical Photography & Privacy', body: 'Real children’s names, locations, and photos must never be published without documented informed consent from parents or guardians. Placeholder images and names are used throughout this prototype.' },
      { id: 'reporting', heading: '4. How to Report a Concern', body: 'If you suspect a child is at risk or witness any breach of our Code of Conduct, please contact our confidential safeguarding helpline immediately at +1 (800) 555-0199 or safeguarding@example-ngo.org (placeholder contact details).' },
      { id: 'response', heading: '5. Investigation & Survivor Support', body: 'All reported concerns are logged confidentially, assessed promptly by trained safeguarding officers, and handled in accordance with survivor-centered protocols and applicable local laws.' },
    ],
  },
};
