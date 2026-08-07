export type SkillGroup = { label: string; items: string[] };
export type Experience = { period: string; role: string; company: string; description: string; tags: string[] };
export type Project = { id: string; number: string; title: string; category: string; description: string; tags: string[]; color: string; href: string };
export type Award = { year: string; name: string; organization: string };
export type Article = { category: string; title: string; readTime: string };
export type Testimonial = { quote: string; name: string; role: string; initials: string };

export const content = {
  name: 'Alex Morgan',
  role: 'Senior Software Engineer',
  location: 'New York · working globally',
  email: 'hello@alexmorgan.dev',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'Medium', href: 'https://medium.com' },
  ],
  skills: [
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Vue', 'Tailwind CSS', 'Motion'] },
    { label: 'Backend & API', items: ['Node.js', 'GraphQL', 'PostgreSQL', 'MongoDB', 'REST', 'Event systems'] },
    { label: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Docker', 'CI/CD', 'BigQuery', 'Observability'] },
  ] satisfies SkillGroup[],
  experience: [
    { period: '2022 — now', role: 'Senior Software Engineer', company: 'Northstar Health · New York', description: 'Led a small product engineering group turning a brittle care workflow into a composable platform used by 1.8M patients. Cut the critical path from 11 screens to 4.', tags: ['React', 'Node.js', 'GraphQL'] },
    { period: '2020 — 22', role: 'Product Engineer', company: 'Field Notes · Remote', description: 'Built the first version of a collaborative research workspace, from prototype to a 40-person beta. Partnered directly with design and customers each week.', tags: ['Next.js', 'Postgres', 'AWS'] },
    { period: '2017 — 20', role: 'Software Engineer', company: 'Morrow Studio · Brooklyn', description: 'Shipped digital products for teams in climate, finance, and culture. Learned to make ambitious systems feel obvious at the point of use.', tags: ['Vue', 'Python', 'GCP'] },
  ] satisfies Experience[],
  education: [
    { title: 'MSc, Human-Computer Interaction', school: 'Carnegie Mellon University · 2017' },
    { title: 'BSc, Computer Science', school: 'University of Maryland · 2015' },
    { title: 'Design Systems Intensive', school: 'School of Visual Concepts · 2021' },
    { title: 'AWS Certified Developer', school: 'Amazon Web Services · 2020' },
  ],
  projects: [
    { id: 'northstar', number: '01', title: 'Northstar Care', category: 'FULL-STACK / HEALTH', description: 'A calmer operating system for care teams. One shared view for the work that used to live in five disconnected tools.', tags: ['React', 'GraphQL', 'Node.js'], color: 'art-coral', href: 'https://github.com' },
    { id: 'ledger', number: '02', title: 'Ledgerline', category: 'DATA / FINTECH', description: 'A living financial model that makes the shape of a business legible to everyone in the room.', tags: ['Next.js', 'BigQuery'], color: 'art-cyan', href: 'https://github.com' },
    { id: 'fieldnotes', number: '03', title: 'Field Notes', category: 'COLLABORATION', description: 'Research synthesis without the handoff tax. Built for thoughtful teams with a lot to remember.', tags: ['Vue', 'Postgres'], color: 'art-lilac', href: 'https://github.com' },
  ] satisfies Project[],
  awards: [
    { year: '2024', name: 'Webby Honoree · Health & Wellness', organization: 'The Webby Awards' },
    { year: '2023', name: 'Best in Class · Product Design', organization: 'Awwwards' },
    { year: '2021', name: 'Top 40 Under 40 · Technology', organization: 'Brooklyn Tech Week' },
    { year: '2019', name: 'Site of the Day · Field Notes', organization: 'CSS Design Awards' },
  ] satisfies Award[],
  articles: [
    { category: 'ARCHITECTURE', title: 'The interface is part of the API', readTime: '7 min read' },
    { category: 'DEV', title: 'A small team’s guide to boring infrastructure', readTime: '5 min read' },
    { category: 'GROWTH', title: 'What shipping less taught me about speed', readTime: '4 min read' },
  ] satisfies Article[],
  testimonials: [
    { quote: 'Alex brings the rare combination of systems thinking and taste. Our hardest product problems got smaller in the room with him.', name: 'Maya Chen', role: 'VP Engineering, Northstar', initials: 'MC' },
    { quote: 'He can zoom out to the business and zoom in to the one interaction that is making someone hesitate. That range changes the quality of a team.', name: 'Jordan Bell', role: 'Head of Product, Field Notes', initials: 'JB' },
    { quote: 'The person you want when the brief is fuzzy, the stakes are real, and everyone needs a clear next step by Friday.', name: 'Rina Okafor', role: 'Founder, Morrow Studio', initials: 'RO' },
  ] satisfies Testimonial[],
};