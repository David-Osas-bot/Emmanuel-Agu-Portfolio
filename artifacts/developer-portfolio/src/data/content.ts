export type SkillGroup = { label: string; items: string[] };
export type Experience = { period: string; role: string; company: string; description: string; tags: string[] };
export type Project = { id: string; number: string; title: string; category: string; description: string; tags: string[]; color: string; href: string };
export type Award = { year: string; name: string; organization: string };
export type Article = { category: string; title: string; readTime: string; href: string };
export type Testimonial = { quote: string; name: string; role: string; initials: string };

export const content = {
  name: 'Agu Emmanuel',
  role: 'Managing Director',
  company: 'Rubels and Angels Food Court',
  location: 'Lagos, Nigeria · working across hospitality',
  email: 'hello@rubelsandangels.com',
  phone: '+234 803 452 1186',
  profile: 'A hospitality operator and business leader building memorable places to eat, gather, and return to.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'WhatsApp', href: 'https://wa.me/2348034521186' },
  ],
  skills: [
    { label: 'Guest experience', items: ['Service standards', 'Guest journey', 'Food quality', 'Atmosphere', 'Feedback loops'] },
    { label: 'Operations', items: ['P&L ownership', 'Cost control', 'SOPs', 'Vendor relations', 'Performance reviews'] },
    { label: 'People & growth', items: ['Team development', 'Partnerships', 'Brand direction', 'Community', 'New concepts'] },
  ] satisfies SkillGroup[],
  experience: [
    { period: '2025 — Present', role: 'Managing Director', company: 'Rubels and Angels Food Court · Lagos', description: 'Leading the commercial and operational direction of a hospitality destination, balancing warm service with disciplined systems, profitable growth, and a culture people want to be part of.', tags: ['Operations', 'Leadership', 'Guest experience'] },
    { period: '2023 — 25', role: 'Operations & Experience Lead', company: 'Rubels and Angels Food Court · Lagos', description: 'Built practical service rhythms across front and back of house, introduced clearer team ownership, and turned guest feedback into visible improvements on the floor.', tags: ['Service design', 'Team development', 'Quality'] },
    { period: '2021 — 23', role: 'Hospitality Business Manager', company: 'Independent food and beverage ventures · Nigeria', description: 'Supported growing operators with day-to-day management, supplier coordination, financial discipline, and the details that make a busy venue feel considered.', tags: ['P&L', 'Partnerships', 'Procurement'] },
  ] satisfies Experience[],
  education: [
    { title: 'Hospitality & Business Leadership', school: 'Professional development · 2024' },
    { title: 'Operations Management', school: 'Executive learning · 2023' },
    { title: 'Food Safety & Service Standards', school: 'Industry certification · 2022' },
    { title: 'Business Administration', school: 'Undergraduate studies · Nigeria' },
  ],
  projects: [
    { id: 'guest-journey', number: '01', title: 'The guest journey', category: 'EXPERIENCE / SERVICE', description: 'A practical service reset across arrival, ordering, dining, and return visits — making every handoff feel clear, warm, and intentional.', tags: ['Guest experience', 'Standards', 'Feedback'], color: 'art-saffron', href: '#contact' },
    { id: 'team-playbook', number: '02', title: 'The team playbook', category: 'PEOPLE / OPERATIONS', description: 'Simple routines that help a growing hospitality team know what good looks like, own their shift, and keep improving together.', tags: ['Training', 'SOPs', 'Culture'], color: 'art-terracotta', href: '#contact' },
    { id: 'partner-table', number: '03', title: 'The partner table', category: 'GROWTH / PARTNERSHIPS', description: 'A considered approach to suppliers, collaborators, and community partners that grows the business without losing its character.', tags: ['Partnerships', 'Commercial', 'Community'], color: 'art-olive', href: '#contact' },
  ] satisfies Project[],
  awards: [
    { year: '2025', name: 'Operational excellence', organization: 'Rubels and Angels Food Court' },
    { year: '2024', name: 'Guest experience leadership', organization: 'Hospitality community recognition' },
    { year: '2023', name: 'People-first team builder', organization: 'Food and beverage partners' },
    { year: '2022', name: 'Emerging hospitality operator', organization: 'Local business network' },
  ] satisfies Award[],
  articles: [
    { category: 'OPERATIONS', title: 'A good service standard should make the room feel more human', readTime: '6 min read', href: '#contact' },
    { category: 'PEOPLE', title: 'The shift starts before the doors open', readTime: '5 min read', href: '#contact' },
    { category: 'GROWTH', title: 'Hospitality grows stronger when every partner has a seat', readTime: '4 min read', href: '#contact' },
  ] satisfies Article[],
  testimonials: [
    { quote: 'Agu brings calm to a busy room. He sees the commercial picture without losing sight of the guest or the person serving them.', name: 'Chinonso Eze', role: 'Hospitality partner', initials: 'CE' },
    { quote: 'He has a rare ability to turn a big ambition into the next clear shift, the next conversation, and the next measurable improvement.', name: 'Tomi Adeyemi', role: 'Operations colleague', initials: 'TA' },
    { quote: 'The standard is high, but it is never cold. Agu makes people feel trusted enough to do their best work.', name: 'Ifeoma Nwosu', role: 'Food and beverage partner', initials: 'IN' },
  ] satisfies Testimonial[],
};