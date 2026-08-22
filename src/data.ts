import { Project, Skill, TimelineItem } from './types';

// Import images directly so Vite bundles them properly in this environment
import frangipaneImg from './assets/images/person-front-computer-working-html.jpg';
import eclairImg from './assets/images/photo_2026-07-11_15-34-09.jpg';
import stellarImg from './assets/images/photo_2026-07-11_14-21-03.jpg';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'astonishing-frangipane',
    title: 'Developer',
    description: 'Turning ideas and designs into real, interactive web experiences using HTML, CSS, and JavaScript',
    longDescription: 'Frangipane is a state-wide collaborative portal supporting multiple workspace nodes, team permission filters, performance indicators, and asynchronous activity logs.',
    image: frangipaneImg,
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Express'],
    featured: true,
    category: 'Full-Stack'
  },
  {
    id: 'bejewelled-eclair',
    title: 'Graphic Design',
    description: 'Creating impactful visual assets and brand identities, turning creative concepts into engaging graphics using modern design tools',
    longDescription: 'Eclair integrates beautiful visual detail modals, precise cart operations with persistent browser memory, search indexes, and custom dynamic item sliders.',
    image: eclairImg,
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'State Persist', 'Motion'],
    featured: true,
    category: 'Front-End'
  },
  {
    id: 'stellar-lollipop',
    title: 'UI/UX Design',
    description: 'Designing intuitive digital interfaces and seamless user experiences focused on user needs, turning creative ideas into functional visual reality',
    longDescription: 'Stellar Lollipop embeds real-time simulation metrics, interactive layout structures, gorgeous glowing state cards, and a sleek central operational panel.',
    image: stellarImg,
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'Motion'],
    featured: false,
    category: 'AI'
  },
];

export const SKILLS_DATA: Skill[] = [
  { name: 'Next.js', level: 83, category: 'frontend', color: '#3b82f6' },
  { name: 'React', level: 85, category: 'frontend', color: '#06b6d4' },
  { name: 'TypeScript', level: 90, category: 'frontend', color: '#8b5cf6' },
  { name: 'Tailwind CSS', level: 93, category: 'frontend', color: '#06b6d4' },
  { name: 'Node.js', level: 88, category: 'backend', color: '#3b82f6' },
  { name: 'SQL', level: 86, category: 'backend', color: '#10b981' },
  { name: 'Git & GitHub', level: 95, category: 'tools', color: '#8b5cf6' }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'item-1',
    year: '2022',
    title: 'The Spark & Foundations',
    organization: 'Self-Study',
    description: 'Fell in love with web development. Started with simple HTML, CSS, and basic JavaScript. Mastered layouts and algorithmic fundamentals within months.',
    type: 'learning'
  },
  {
    id: 'item-2',
    year: '2025',
    title: 'TypeScript & React Breakthrough',
    organization: 'Self-Study / Community',
    description: 'Graduated to TypeScript and React architectures. Started building fully responsive frontend dashboards and realized the power of modern component design.',
    type: 'learning'
  },
  {
    id: 'item-3',
    year: '2026',
    title: 'Full-Stack Masterclass',
    organization: 'Independent Projects',
    description: 'Explored backend technologies. Set up express-based API gateways, connected secure non-relational MongoDB instances, and integrated Firebase for fast state delivery.',
    type: 'experience'
  },
];