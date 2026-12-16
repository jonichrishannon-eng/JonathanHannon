export interface CapabilityPillar {
  index: string;
  title: string;
  metric: string;
  description: string;
  stack: string[];
}

export interface ProjectEntry {
  index: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  url: string;
  highlight?: string;
}

export const capabilities: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Bespoke Web Architecture',
    metric: 'ZERO BLOAT',
    description:
      'Handcrafted Astro and TypeScript architectures engineered from scratch — no cookie-cutter templates, no dead runtime weight, razor-sharp semantics and SEO.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'HTML5'],
  },
  {
    index: '02',
    title: '60fps GSAP Choreography',
    metric: 'GPU LOCKED',
    description:
      'Editorial motion systems built with GSAP and ScrollTrigger using strictly GPU-composited transforms, adaptive mobile matchMedia rules, and reduced-motion accessibility.',
    stack: ['GSAP 3', 'ScrollTrigger', 'SVG Motion', 'Responsive UX'],
  },
  {
    index: '03',
    title: 'Systems & IT Engineering',
    metric: 'REAL WORLD',
    description:
      'Grounded by an active IT apprenticeship — bridging clean frontend craft with Windows utilities, hardware integration, deployment pipelines, and dependable infrastructure.',
    stack: ['IT Systems', 'GitHub Actions', 'CLI & Tooling', 'Diagnostics'],
  },
  {
    index: '04',
    title: 'Invention & Language R&D',
    metric: 'FIRST PRINCIPLES',
    description:
      'Designing original developer concepts from scratch — including custom syntax experiments like .poly / .polm and unconventional tools built to push boundaries.',
    stack: ['.poly / .polm', 'CCC', 'Prototyping', 'Architecture'],
  },
];

export const selectedWork: ProjectEntry[] = [
  {
    index: '01',
    name: 'TdoT2026',
    category: 'Event Web Experience',
    summary:
      'Modern Astro-powered showcase built for Tag der offenen Tür 2026 — crisp navigation, responsive layout, and rapid static delivery.',
    stack: ['Astro', 'TypeScript', 'CSS'],
    url: 'https://github.com/jonichrishannon-eng/TdoT2026',
  },
  {
    index: '02',
    name: 'SaftLAN',
    category: 'Interactive Event Site',
    summary:
      'Custom-built Astro web platform crafted for a LAN community event with high-impact visual hierarchy and instant page loads.',
    stack: ['Astro', 'Tailwind', 'Web UI'],
    url: 'https://github.com/jonichrishannon-eng/SaftLAN',
  },
  {
    index: '03',
    name: 'onediologwebsite',
    category: 'Brand Web Architecture',
    summary:
      'Bespoke multi-section web presence engineered with Astro for clean structure, sharp typography, and dependable cross-device rendering.',
    stack: ['Astro', 'Responsive Design', 'Frontend'],
    url: 'https://github.com/jonichrishannon-eng/onediologwebsite',
  },
  {
    index: '04',
    name: 'Scan2Key4Windows',
    category: 'Hardware-to-Windows Utility',
    summary:
      'The only working solution bridging reliable Unitech PA700 barcode scanner transmission to Windows via Scan2Key — real-world systems problem solving.',
    stack: ['Windows', 'Hardware Bridge', 'Systems'],
    url: 'https://github.com/jonichrishannon-eng/Scan2Key4Windows',
    highlight: 'Systems Fix',
  },
];
