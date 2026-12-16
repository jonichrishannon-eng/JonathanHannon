export interface InventionSyntaxPreview {
  filename: string;
  languageLabel: string;
  lines: string[];
}

export interface InventionItem {
  id: string;
  index: string;
  codename: string;
  /** Animated automatically with the GSAP scramble/decode effect */
  title: string;
  status: string;
  origin: string;
  /**
   * Auto-stylized animated statement!
   * Simply edit this plain string — wrap phrases in:
   *   [[gold:highlighted text]]    -> warm brushed-gold kinetic accent
   *   [[italic:editorial phrase]]  -> Instrument Serif italic emphasis
   *   [[code:.poly]]               -> crisp JetBrains Mono syntax chip
   * The page automatically parses, styles, and choreographs every token.
   */
  statement: string;
  details: string;
  syntaxPreview?: InventionSyntaxPreview;
  tags: string[];
  hasDemoRequest: boolean;
  demoCtaLabel?: string;
}

/**
 * Easy-to-edit data source for the "My next best Inventions" section.
 * Add, reorder, or edit items here — typography styling and GSAP
 * animations adapt automatically.
 */
export const inventions: InventionItem[] = [
  {
    id: 'poly-polm',
    index: '01',
    codename: 'CCC / SYNTAX ARCHITECTURE',
    title: '.poly / .polm Syntax',
    status: 'Active R&D · Private Demo Available',
    origin: 'CCC Repository',
    statement:
      'A custom [[code:.poly]] & [[code:.polm]] syntax built from first principles for [[gold:expressive, modular structure]] — engineered to turn complex intent into [[italic:effortless, readable clarity]].',
    details:
      'Conceived inside my CCC repository as an experimental language and module syntax. Designed to rethink how structured definitions, reusable modules (.polm), and polymorphic blueprints (.poly) compose together without boilerplate friction.',
    syntaxPreview: {
      filename: 'blueprint.poly  ·  module.polm',
      languageLabel: 'CCC / .POLY + .POLM',
      lines: [
        '# Edit this preview anytime in src/data/inventions.ts',
        '@import core.primitives from "std.polm"',
        '',
        'poly Architecture :: Precision {',
        '  mode   -> "expressive"',
        '  target -> ["web", "systems", "next-gen"]',
        '  emit   => compile(.polm -> clean_ir)',
        '}',
      ],
    },
    tags: ['.poly', '.polm', 'CCC Repo', 'Custom Syntax', 'Language Design'],
    hasDemoRequest: true,
    demoCtaLabel: 'Request a Demo',
  },
  {
    id: 'next-invention-slot',
    index: '02',
    codename: 'INVENTION PIPELINE',
    title: 'Hardware-to-Web Bridges',
    status: 'Ongoing Exploration',
    origin: 'Real-World Systems Lab',
    statement:
      'From solving stubborn industrial device gaps like [[code:Scan2Key4Windows]] to crafting [[gold:zero-latency web interfaces]], every invention starts with a problem [[italic:everyone else accepted as unsolvable]].',
    details:
      'Combining hands-on IT apprenticeship systems knowledge with modern TypeScript and web architecture to build practical tools, developer utilities, and unconventional prototypes.',
    tags: ['Systems Engineering', 'Tooling', 'Prototyping', 'Automation'],
    hasDemoRequest: true,
    demoCtaLabel: 'Request a Demo',
  },
  /*
   * ── ADD YOUR NEXT INVENTION IN 10 SECONDS ──────────────────────────────
   * Copy this template, uncomment it, and save — styling & GSAP animations
   * apply automatically!
   *
   * {
   *   id: 'my-new-idea',
   *   index: '03',
   *   codename: 'LAB EXPERIMENT',
   *   title: 'Your Next Invention Title',
   *   status: 'In Progress',
   *   origin: 'Personal R&D',
   *   statement:
   *     'A bold [[gold:one-sentence pitch]] with [[code:.custom]] syntax and [[italic:visionary flair]].',
   *   details: 'Short paragraph explaining what it solves and why it matters.',
   *   tags: ['Tag 1', 'Tag 2'],
   *   hasDemoRequest: true,
   *   demoCtaLabel: 'Request a Demo',
   * },
   */
];
