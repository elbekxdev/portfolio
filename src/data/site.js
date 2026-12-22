// Tilga bog'liq bo'lmagan ma'lumotlar: havolalar, texnologiyalar, rasmlar.
import mebelchi from '../assets/cover-mebelchi.webp';
import vipusknik from '../assets/cover-vipusknik.webp';
import demon from '../assets/cover-demon.webp';
// Fonsiz (shaffof) PNG tayyor bo'lsa, faqat shu yo'lni almashtiring.
import photo from '../assets/elbek.jpg';

export const profile = {
  name: 'Elbek Saparbayev',
  email: 'elbeksaparbayev05@gmail.com',
  github: 'https://github.com/elbekxdev',
  githubLabel: 'github.com/elbekxdev',
  brand: 'elbekxdev',
  sideTitle: 'Frontend Developer',
  sideSubtitle: 'React & TypeScript',
  photo,
};

export const sections = ['about', 'journey', 'projects', 'contact'];

export const coreTech = ['HTML', 'CSS', 'JS', 'TS', 'React', 'Tailwind', 'Git', 'AI'];

// Ko'nikma kartalaridagi teglar (tartibi data/uz.js dagi kartalar bilan bir xil)
export const skillGroups = [
  ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js'],
  ['Tailwind CSS', 'Responsive Web Design', 'UI/UX Principles'],
  ['AI Tools', 'Prompt Engineering', 'AI Web Integration'],
  ['Git', 'GitHub', 'Clean Architecture'],
];

const gh = 'https://github.com/elbekxdev/';

export const projects = [
  {
    id: 'mebelchi',
    title: 'MEBELCHI AI',
    mockTitle: 'MEBELCHI AI',
    cover: mebelchi,
    tech: ['React.js', 'TypeScript', 'React Router', 'Vite', 'CSS'],
    repo: gh + 'yangilik',
  },
  {
    id: 'lifeflow',
    tone: 'violet',
    title: 'LifeFlow',
    mockTitle: 'LifeFlow',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'React Router', 'Framer Motion', 'Recharts', 'Vite'],
    bot: 'https://t.me/LifeFlow_Assistant_bot',
    repo: gh + 'todo-platform',
  },
  {
    id: 'tezqafe',
    tone: 'lime',
    title: 'TezQafe',
    mockTitle: 'TezQafe',
    tech: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'vipusknik',
    title: 'VIPUSKNIK',
    mockTitle: 'VIPUSKNIK',
    cover: vipusknik,
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    demo: 'https://elbekxdev.github.io/GRADUATE-2027/',
    repo: gh + 'GRADUATE-2027',
  },
  {
    id: 'demon',
    title: 'Demon Slayer Website',
    mockTitle: 'Demon Slayer',
    cover: demon,
    tech: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
    demo: 'https://elbekxdev.github.io/demon-slayer-new-./',
    repo: gh + 'demon-slayer-new-.',
  },
  {
    id: 'mega',
    tone: 'violet',
    title: 'MEGA TECHNOLOGIES',
    mockTitle: 'MEGA TECH',
    tech: ['React.js', 'Tailwind CSS', 'UI/UX Design', 'Responsive Web Design'],
  },
];

// Statistika avtomatik hisoblanadi: yondashuvlar texnologiya sifatida sanalmaydi.
const practices = new Set([
  'Responsive Web Design',
  'UI/UX Principles',
  'UI/UX Design',
  'AI Tools',
  'Prompt Engineering',
  'AI Web Integration',
  'Clean Architecture',
]);

export const technologies = [
  ...new Set([...skillGroups.flat(), ...projects.flatMap((p) => p.tech)]),
].filter((t) => !practices.has(t));
