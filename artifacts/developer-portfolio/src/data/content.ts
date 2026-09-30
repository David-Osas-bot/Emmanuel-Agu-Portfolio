export type EducationGroup = { label: string; items: string[] };
export type Experience = { period: string; role: string; company: string; description: string; tags: string[] };
export type Project = { id: string; number: string; title: string; category: string; description: string; tags: string[]; color: string; href: string };
export type Award = {
  year: string;
  name: string;
  organization: string; // role line
  category: string;
  description: string;
  tags: string[];
  highlight?: string;
  image?: string; // 'https://…' or a path inside /public, e.g. 'projects/x.png'
  href?: string;
  color: string;
};
export type Article = { category: string; title: string; readTime: string; href: string };
export type Testimonial = { quote: string; name: string; role: string; initials: string };
import priscaImg from '@assets/prisca.png';
import sandwichImg from '@assets/sandwich.png';
import foodiebancImg from '@assets/foodiebanc.png';
import rubelsImg from '@assets/rubelsandangels.png';

export const content = {
  name: 'GenZ Manager',
  role: 'Managing Director',
  company: 'Rubels and Angels Food Court',
  location: 'Lagos, Nigeria · working across hospitality',
  email: 'nmesomaagu@gmail.com',
  phone: '+234 803 452 1186',
  profile: 'A hospitality operator and business leader building memorable places to eat, gather, and return to.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nmesoma-agu-b59773155/' },
    { label: 'Instagram', href: 'https://www.instagram.com/agunmesoma?stkn=N3oxZWdwZDVpM2d6&utm_source=qr' },
    { label: 'WhatsApp', href: 'https://wa.me/2349154094474' },
  ],

  video: {
    title: 'The 3 Skills Every Unicorn Founder Needs.',
    description: 'GenZ Manager breaks down 3 skills needed to build a successful unicorn that rarely get said out loud.',
    youtubeId: 'oVLKh40zX1g',
    channelUrl: 'https://www.youtube.com/@Gen-ZManager', // TODO: swap in the real channel URL
  },

  educations: [
    {
      label: 'Academic & Legal Foundations',
      items: [
        'THE NIGERIAN LAW SCHOOL – AUGUSTINE NNAMANI CAMPUS, ENUGU – 2018/2019',
        'LAGOS STATE UNIVERSITY – OJO, LAGOS – 2013 -2018',
      ],
    },
    {
      label: 'Certifications & Compliance',
      items: [
        'Barrister at Law (BL) – Second Class (Lower Division) Honors',
        'Bachelor of Laws (LLB) – Second Class (Upper Division) Honors',
      ],
    },
  ] satisfies EducationGroup[],

  experience: [
    {
      period: '2024 — Present',
      role: 'Co-founder & CEO',
      company: 'PRISCA AI · Analytics & ML Platform',
      description: 'Founded and lead an analytics and ML platform that lets individuals and teams upload, connect, and explore their own data — pairing AI-guided suggestions with full control over cleaning, visualization, and forecasting.',
      tags: ['Founder', 'AI / ML', 'Product Strategy'],
    },
    {
      period: 'February 2024 — Present',
      role: 'Founder & CEO',
      company: 'SANDWICH AI · Restaurant Operations Platform',
      description: 'Founded an AI-powered operations platform that unifies kitchen, procurement, stock control, finance, and HR into one real-time system — replacing guesswork with data across every department of a restaurant business.',
      tags: ['Product Strategy', 'AI/Automation', 'Restaurant Tech'],
    },
    {
      period: 'January 2024 — Present',
      role: 'Founder & CEO',
      company: 'FOODIEBANC · Food Delivery & Subscription Platform',
      description: 'Launched a subscription-based food delivery platform giving members flexible monthly plans for planned meals and reliable delivery — extending hospitality expertise into a scalable, tech-driven consumer product.',
      tags: ['Product Strategy', 'Subscriptions', 'Consumer Growth'],
    },
    { period: 'January 2020 — Present', role: 'Managing Director & CEO', company: 'RUBELS AND ANGELS LIMITED · Lagos', description: 'Leading the commercial and operational direction of a hospitality destination, balancing warm service with disciplined systems, profitable growth, and a culture people want to be part of.', tags: ['Operations', 'Leadership', 'Guest experience'] },
    { period: 'November 2019 — Present', role: 'Operations Manager & CEO', company: 'RUBELS AND ANGELS LIMITED · Lagos', description: 'Built practical service rhythms across front and back of house, introduced clearer team ownership, and turned guest feedback into visible improvements on the floor.', tags: ['Service design', 'Team development', 'Quality'] },
    {
      period: 'November 2020 — June 2022',
      role: 'Strategy/Marketing',
      company: 'CHAPTERS & HEIGHTS GROUP · Nigeria',
      description: 'Led strategic marketing campaigns and brand positioning across business units, aligning consumer engagement with commercial goals to drive brand visibility and venue footfall.',
      tags: ['Brand Strategy', 'Market Growth', 'Campaigns']
    }
  ] satisfies Experience[],
  education: [
    { title: 'Hospitality & Business Leadership' },
    { title: 'Operations Management' },
    { title: 'Food Safety & Service Standards' },
    { title: 'Business Administration' },
  ],
  projects: [
    { id: 'guest-journey', number: '01', title: 'The guest journey', category: 'EXPERIENCE / SERVICE', description: 'A practical service reset across arrival, ordering, dining, and return visits — making every handoff feel clear, warm, and intentional.', tags: ['Guest experience', 'Standards', 'Feedback'], color: 'art-saffron', href: '#contact' },
    { id: 'team-playbook', number: '02', title: 'The team playbook', category: 'PEOPLE / OPERATIONS', description: 'Simple routines that help a growing hospitality team know what good looks like, own their shift, and keep improving together.', tags: ['Training', 'SOPs', 'Culture'], color: 'art-terracotta', href: '#contact' },
    { id: 'partner-table', number: '03', title: 'The partner table', category: 'GROWTH / PARTNERSHIPS', description: 'A considered approach to suppliers, collaborators, and community partners that grows the business without losing its character.', tags: ['Partnerships', 'Commercial', 'Community'], color: 'art-olive', href: '#contact' },
  ] satisfies Project[],
  awards: [
    {
      year: '2024 – Present',
      name: 'Prisca AI',
      organization: 'Founder & CEO',
      category: 'Analytics / AI',
      description:
        'Analytics and machine learning platform for individuals and businesses. Upload a spreadsheet or connect a database and Prisca cleans, enriches and visualizes your data and trains ML models, with no code required.',
      tags: ['Data cleaning', 'Dashboards', 'Machine learning'],
      image: priscaImg,
      href: 'https://priscaai.com/',
      color: 'art-saffron',
    },
    {
      year: '2024 – Present',
      name: 'Sandwich AI',
      organization: 'Founder & CEO',
      category: 'Restaurant Ops',
      description:
        'All-in-one restaurant management platform that brings orders, inventory, procurement, staff scheduling, payments, finance and HR into one real-time system.',
      tags: ['Orders & inventory', 'Staff scheduling', 'Payments'],
      image: sandwichImg,
      href: 'https://sandwichai.co/',
      color: 'art-terracotta',
    },
    {
      year: '2024 – Present',
      name: 'FoodieBanc',
      organization: 'Founder & CEO',
      category: 'Food Delivery',
      description:
        'Subscription-based food delivery platform giving members flexible monthly plans for planned meals and reliable delivery.',
      tags: ['Meal plans', 'Delivery', 'Subscriptions'],
      image: foodiebancImg,
      href: 'https://foodiebanc.com/',
      color: 'art-olive',
    },
    {
      year: '2024 – Present',
      name: 'Recruit AI',
      organization: 'Founder & CEO',
      category: 'Recruitment',
      description:
        'AI-powered job platform that connects job seekers and employers. Candidates discover and apply for openings that fit their skills, while employers post roles and get AI-assisted matching and shortlisting, so hiring takes days instead of weeks.',
      tags: ['Job board', 'AI matching', 'Hiring'],
      // image: recruitImg, // add once you have a screenshot
      href: '#contact', // swap for the live URL when available
      color: 'art-saffron',
    },
    {
      year: '2022 – Present',
      name: 'Rubels & Angels',
      organization: 'Group Managing Director & CEO',
      category: 'Hospitality',
      description:
        'Nigerian restaurant and events destination in Lagos serving authentic dishes with a modern twist across three branches (Surulere, Akoka and Festac), with online ordering, table reservations and event hosting for up to 150 guests.',
      highlight: 'Revenue scaled from $150K to $30M+',
      tags: ['Restaurants', 'Events', 'Online ordering'],
      image: rubelsImg,
      href: 'https://rubelsandangels.com/',
      color: 'art-terracotta',
    },
  ] satisfies Award[],

  articles: [
    { category: 'OPERATIONS', title: 'A good service standard should make the room feel more human', readTime: '6 min read', href: '#contact' },
    { category: 'PEOPLE', title: 'The shift starts before the doors open', readTime: '5 min read', href: '#contact' },
    { category: 'GROWTH', title: 'Hospitality grows stronger when every partner has a seat', readTime: '4 min read', href: '#contact' },
  ] satisfies Article[],

  testimonials: [
    { quote: 'GenZ Manager brings calm to a busy room. He sees the commercial picture without losing sight of the guest or the person serving them.', name: 'Chinonso Eze', role: 'Hospitality partner', initials: 'CE' },
    { quote: 'He has a rare ability to turn a big ambition into the next clear shift, the next conversation, and the next measurable improvement.', name: 'Tomi Adeyemi', role: 'Operations colleague', initials: 'TA' },
    { quote: 'The standard is high, but it is never cold. Agu makes people feel trusted enough to do their best work.', name: 'Ifeoma Nwosu', role: 'Food and beverage partner', initials: 'IN' },
  ] satisfies Testimonial[],
}









