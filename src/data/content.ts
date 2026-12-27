/**
 * Central content source for the portfolio.
 * Replace the placeholder copy below with real projects, experience and bio —
 * every page and the AI chat read from this single file.
 */

import sapHero from '@/assets/sap/hero.png'
import sapHeroCase from '@/assets/sap/hero-case.png'
import avatarAlex from '@/assets/sap/avatar-alex.png'
import avatarSara from '@/assets/sap/avatar-sara.png'
import avatarDavid from '@/assets/sap/avatar-david.png'
import avatarIrene from '@/assets/sap/avatar-irene.png'
import sapPocFiori from '@/assets/sap/poc-fiori.png'
import sapRetail1 from '@/assets/sap/retail-1.png'
import sapRetail2 from '@/assets/sap/retail-2.png'
import sapRetail3 from '@/assets/sap/retail-3.png'
import sapRetail4 from '@/assets/sap/retail-4.png'
import sapFashion1 from '@/assets/sap/fashion-1.png'
import sapFashion2 from '@/assets/sap/fashion-2.png'
import sapStage2 from '@/assets/sap/stage-2.png'
import scenarioTaskManagement from '@/assets/sap/scenario-task-management.png'
import scenarioCounting from '@/assets/sap/scenario-counting.png'
import scenarioReceivingPallet from '@/assets/sap/scenario-receiving-pallet.png'
import scenarioRestocking from '@/assets/sap/scenario-restocking.png'
import scenarioCustomerService from '@/assets/sap/scenario-customer-service.png'
import justDancePartyCover from '@/assets/works/just-dance-party.jpg'
import stellarSynthesizerCover from '@/assets/works/stellar-synthesizer.jpg'
import theLastPlayCover from '@/assets/works/the-last-play.jpg'

export const profile = {
  name: 'Qingxi',
  fullName: 'Qingxi Hu',
  role: 'Product Designer',
  location: 'Shanghai, China',
  email: 'qingccch@gmail.com',
  /** Hero sentence — the one and only line of body copy on the Work hero */
  tagline: 'Qingxi Hu is a Product Designer who builds and makes.',
}

/** Brief Bio — final copy for the About page (two paragraphs, per Figma spec) */
export const bio: string[] = [
  "Hi, I'm Qingxi, a product designer who turns ambiguous problems into clear product strategy, and strategy into rapid prototypes, across both software and hardware.",
  'I currently focus on AI products design in B2B & B2C. Before that, I worked as a creative technologist, building entertainment experiences that blend interaction, technology, and storytelling.',
]

/** Current / previous roles, shown right under the Work hero (short form) */
export const positions = {
  current: { role: 'Product Design (Intern)', org: 'SAP' },
  previous: { role: 'Level Design (Intern)', org: 'Ubisoft' },
}

/** Footer "Find me" links */
export const socials: { label: string; href: string }[] = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/qingxi-hu-25b772301' },
]

export type Tone = 'clay' | 'olive' | 'sand' | 'ink' | 'rose' | 'mist'

/** Delivery form of a project */
export type WorkType = 'Web' | 'App' | 'Game' | 'XR' | 'Installation' | 'Immersive Theater'

/** Project stage — also signals how much can be said publicly (NDA-safe) */
export type WorkStatus = 'live' | 'released' | 'in-progress' | 'concept' | 'archived'

export const statusMeta: Record<WorkStatus, { label: string }> = {
  live: { label: 'Shipped' },
  released: { label: 'Released' },
  'in-progress': { label: 'In Progress' },
  concept: { label: 'Concept' },
  archived: { label: 'Archived' },
}

export interface WorkItem {
  id: string
  title: string
  type: WorkType
  /** Business domain — optional, some projects need no subdivision */
  category?: string
  status: WorkStatus
  /** One line: what it is + my role */
  summary: string
  tone: Tone
  /** Real cover image (the case study hero); falls back to the tonal placeholder */
  cover?: string
  /** Temporarily hidden from the Work gallery (kept in data for later) */
  hidden?: boolean
}

export const works: WorkItem[] = [
  {
    id: 'sap',
    title: 'Store AI',
    type: 'App',
    category: 'SaaS · B2B',
    status: 'released',
    summary:
      'An AI-native store management system for medium-to-large retail and fashion chains.',
    tone: 'ink',
    cover: sapHero,
  },
  {
    id: 'stellar-synthesizer',
    title: 'Stellar Synthesizer',
    type: 'Installation',
    category: 'Education',
    status: 'released',
    summary: 'An interactive astronomy-education installation for the Shanghai Astronomy Museum.',
    tone: 'mist',
    cover: stellarSynthesizerCover,
  },
  {
    id: 'just-dance-party',
    title: 'Just Dance: Party',
    type: 'Game',
    category: 'Sports & Fitness (B2C)',
    status: 'live',
    summary: 'A mobile dance-and-fitness party game, designed at Ubisoft.',
    tone: 'rose',
    cover: justDancePartyCover,
  },
  {
    id: 'the-last-play',
    title: 'THE LAST PLAY',
    type: 'XR',
    status: 'released',
    summary: 'An interactive narrative experience blending VR and MR.',
    tone: 'clay',
    cover: theLastPlayCover,
  },
  {
    id: 'moodtips',
    title: 'MoodTips',
    type: 'Installation',
    status: 'released',
    summary: "A public interactive installation for Shanghai's Zhangjiang community.",
    tone: 'sand',
    hidden: true,
  },
  {
    id: 'the-hive-sanctuary',
    title: 'The Hive Sanctuary',
    type: 'Immersive Theater',
    category: 'Location-based Entertainment',
    status: 'released',
    summary: 'An immersive theatre experience staged in a real-world venue.',
    tone: 'olive',
    hidden: true,
  },
]

export interface CaseStudyImage {
  src: string
  alt: string
}

/** Interactive persona — detail fields omitted for roles not yet documented */
export interface Persona {
  id: string
  name: string
  role: string
  avatar: string
  /** Role is planned but not yet in scope — renders as a disabled entry */
  upcoming?: boolean
  tagline?: string
  quote?: string
  age?: string
  techComfort?: string
  painPoints?: string[]
  needs?: string[]
  successMetric?: string
}

/** Ordered content blocks inside a case study section — mirrors the source doc */
export type CaseStudyBlock =
  | { type: 'subheading'; text: string }
  | { type: 'paragraphs'; items: string[] }
  | { type: 'bullets'; plain?: boolean; items: { lead?: string; text: string }[] }
  | { type: 'cards'; items: { lead: string; text: string }[] }
  | { type: 'flow'; steps: string[] }
  | { type: 'stepper'; intro: string[]; items: { lead: string; text: string }[] }
  | { type: 'images'; label?: string; carousel?: boolean; perSlide?: number; items: CaseStudyImage[] }
  | { type: 'scenarios'; items: { label: string; image: CaseStudyImage }[] }
  | { type: 'personas'; description?: string; items: Persona[] }
  | { type: 'table'; header: string[]; rows: string[][] }
  | { type: 'note'; text: string }

export interface CaseStudySection {
  heading: string
  blocks: CaseStudyBlock[]
}

export interface CaseStudyMeta {
  label: string
  value: string
}

export interface CaseStudy {
  slug: string
  title: string
  /** Shown as a single accent tag under the title */
  status: string
  /** Plain blue tags next to the status tag */
  tags?: string[]
  intro: string
  meta: CaseStudyMeta[]
  heroImage: CaseStudyImage
  sections: CaseStudySection[]
}

const confidentialityNote = '(Due to project confidentiality, only selected pages are shown.)'

/** SAP "Store AI" case study — mirrors the Notion spec, images included */
export const sapCaseStudy: CaseStudy = {
  slug: 'sap',
  title: 'Store AI',
  intro:
    'An AI-native store management system built from the ground up for medium-to-large retail and fashion chains. My role focuses on translating ambiguous business needs into intuitive product experiences.',
  status: 'MVP Released',
  tags: ['B2B'],
  meta: [
    { label: 'Timeline', value: 'Sep 2026–Present' },
    { label: 'Team', value: '1 of 3 Designers · 4 PMs' },
    { label: 'Scope', value: 'User Research & Product Design' },
    { label: 'Tools', value: 'Figma, Claude, Codex' },
  ],
  heroImage: { src: sapHeroCase, alt: 'Store AI product visual' },
  sections: [
    {
      heading: 'Overview',
      blocks: [
        { type: 'subheading', text: 'Current Challenges' },
        {
          type: 'cards',
          items: [
            {
              lead: 'Systems disconnected from daily work',
              text: 'ERP systems hold business data, but remain disconnected from day-to-day store operations. Staff must find information across systems and translate it into action themselves.',
            },
            {
              lead: 'Fragmented tools and workflows',
              text: 'Daily work relies on verbal communication, paper records and standalone devices such as scanners, with tasks spread across separate tools and interfaces.',
            },
            {
              lead: 'Information overload',
              text: 'Staff must search through operational data, investigate issues and determine how to respond. For managers, turning store performance data into actionable decisions is complex and time-consuming.',
            },
            {
              lead: 'Unclear task priorities',
              text: 'Daily planning depends heavily on individual judgment. Relevant information can be missed, and priorities are difficult to adapt as conditions change.',
            },
          ],
        },
        { type: 'subheading', text: 'Product Solution' },
        {
          type: 'paragraphs',
          items: [
            'Store AI embeds an AI assistant into daily workflows, connecting operational data, management decisions and task execution.',
            'The system monitors store performance and KPIs, explains issues, recommends next steps and dynamically prioritizes work. It routes the right task to the right person at the right time, linking each task directly to the relevant transactional ERP screen.',
          ],
        },
        {
          type: 'flow',
          steps: [
            'IoT, ERP and partner data',
            'AI monitoring, analysis and recommendations',
            'Task planning, dynamic prioritization and assignment',
            'Complete business operations in the relevant ERP screen',
          ],
        },
        { type: 'subheading', text: 'Product Direction & Progress' },
        {
          type: 'stepper',
          intro: [
            'The broader system is designed to serve four roles: Store Associate, Store Manager, District Manager and IT Administrator. Work to date has focused on the first two.',
          ],
          items: [
            {
              lead: 'Stage 1 — Store Associate',
              text: 'A mobile task management app and POC supporting associates’ daily work, with retail and fashion scenario adaptations and visual explorations for customer demos.',
            },
            {
              lead: 'Stage 2 — Store Manager',
              text: 'Building on Stage 1, integration with SAP Joule extends the experience to managers: monitoring store performance, understanding issues, planning and prioritizing tasks, and tracking the impact of operational adjustments.',
            },
          ],
        },
        { type: 'subheading', text: 'Personas' },
        {
          type: 'personas',
          description:
            'Who Store AI serves, the challenges they face and what success looks like for each role.',
          items: [
            {
              id: 'alex',
              name: 'Alex',
              role: 'Store Associate',
              avatar: avatarAlex,
              tagline: 'Frontline store associate; responsible for a section or set of tasks during a shift',
              quote:
                'When I arrive for my shift, I want to know immediately what the most important task is so I can start working without asking anyone. When I scan a product, I want the system to take me directly to the right action so I don’t have to navigate menus.',
              age: '18–45',
              techComfort: 'Smartphone-native; prefers simple, consumer-like UI',
              painPoints: [
                'Doesn’t always know what’s most urgent',
                'Switches between too many apps',
                'Manual data entry is slow and error-prone',
                'Gets interrupted by manager for information the system should already know',
              ],
              needs: [
                'A clear, prioritised task list',
                'One scan as the entry point to any action',
                'Confirmation that what they did was recorded correctly — without extra steps',
              ],
              successMetric: 'Completes shift tasks without asking the manager what to do next',
            },
            {
              id: 'sara',
              name: 'Sara',
              role: 'Store Manager',
              avatar: avatarSara,
              tagline: 'Manages a store, responsible for operations, staff, and KPIs',
              quote:
                'When conditions in the store change (delivery arrives, shelf empties, associate calls in sick), I want the task list to update automatically so I don’t have to reallocate work manually. When a task is at risk of being missed, I want to be notified before it becomes a problem so I can intervene in time.',
              age: '28–50',
              techComfort: 'Moderate; uses ERP and other work tools daily',
              painPoints: [
                'Spends the first hour of every shift allocating work manually',
                'Doesn’t have real-time visibility into what’s actually happening on the floor',
                'Learns about problems (out-of-shelf, missed count) too late',
              ],
              needs: [
                'Real-time view of task status and workload',
                'The ability to override AI decisions with clear context',
                'Automatic escalation when things go wrong',
              ],
              successMetric:
                'Spends less than 15 minutes on task allocation per shift; knows about exceptions before customers do',
            },
            { id: 'david', name: 'David', role: 'District Manager', avatar: avatarDavid, upcoming: true },
            { id: 'irene', name: 'Irene', role: 'Retail IT Administrator', avatar: avatarIrene, upcoming: true },
          ],
        },
      ],
    },
    {
      heading: 'Stage 1 — Store Associate',
      blocks: [
        { type: 'subheading', text: 'Problem' },
        {
          type: 'paragraphs',
          items: [
            'Associates juggle replenishment, inventory counting, goods receipt and customer requests throughout each shift. Without clear priorities, visibility into teammates’ work or a direct connection to ERP, tasks are missed and urgent work goes unnoticed. Navigating complex ERP screens takes time away from serving the store and its customers.',
          ],
        },
        {
          type: 'cards',
          items: [
            {
              lead: 'Limited visibility',
              text: 'Associates cannot see what teammates are working on.',
            },
            {
              lead: 'Unclear priorities',
              text: 'Urgent tasks can be overlooked without a clear prioritization system.',
            },
            {
              lead: 'Disconnected systems',
              text: 'Complex ERP navigation interrupts work on the shop floor.',
            },
          ],
        },
        { type: 'subheading', text: 'Solution' },
        {
          type: 'paragraphs',
          items: [
            'Put an AI-orchestrated task engine in every associate’s pocket through a mobile app.',
            'Using IoT signals, ERP data and partner inputs, the system dynamically prioritizes and assigns work. Direct links to transactional ERP screens keep task context and execution connected.',
          ],
        },
        { type: 'subheading', text: 'User Research' },
        {
          type: 'paragraphs',
          items: [
            'The design team conducted research with retail and fashion store associates to understand their daily routines and needs when performing specific tasks. We focused on five scenarios:',
          ],
        },
        {
          type: 'scenarios',
          items: [
            {
              label: 'Task Management',
              image: { src: scenarioTaskManagement, alt: 'Associates reviewing tasks together at a workstation' },
            },
            {
              label: 'Counting',
              image: { src: scenarioCounting, alt: 'Associate counting stock on shelves' },
            },
            {
              label: 'Receiving Pallet',
              image: { src: scenarioReceivingPallet, alt: 'Associate receiving a pallet delivery' },
            },
            {
              label: 'Restocking',
              image: { src: scenarioRestocking, alt: 'Associate restocking store shelves' },
            },
            {
              label: 'Customer Service',
              image: { src: scenarioCustomerService, alt: 'Associate helping a customer in store' },
            },
          ],
        },
        { type: 'subheading', text: 'POC & Scope' },
        {
          type: 'images',
          items: [{ src: sapPocFiori, alt: 'Store Associate POC screens' }],
        },
        { type: 'note', text: confidentialityNote },
        {
          type: 'table',
          header: ['Domain', 'Capabilities'],
          rows: [
            [
              'Foundation',
              'Mobile app shell, central scanning, AI intent routing, voice-to-text / text-to-speech, computer vision',
            ],
            [
              'Task Management',
              'Dynamic prioritization, work-center and individual assignment, escalation, ERP object linking',
            ],
            ['Product', 'Product details'],
            ['Ordering', 'Review order proposals, order products'],
            ['Receiving', 'Goods receipt'],
            ['Inventory', 'Stock counting, stock adjustment, product transfers'],
            ['Task Planning', 'Creation and planning for at least one defined task type'],
          ],
        },
        { type: 'subheading', text: 'Visual Exploration' },
        {
          type: 'paragraphs',
          items: [
            'Alternative visual directions I explored to present the product to different customer types.',
          ],
        },
        {
          type: 'images',
          label: 'Retail Visual Exploration',
          carousel: true,
          perSlide: 2,
          items: [
            { src: sapRetail1, alt: 'Retail visual exploration — version 1' },
            { src: sapRetail2, alt: 'Retail visual exploration — version 2' },
            { src: sapRetail3, alt: 'Retail visual exploration — version 3' },
            { src: sapRetail4, alt: 'Retail visual exploration — version 4' },
          ],
        },
        {
          type: 'images',
          label: 'Fashion Visual Exploration',
          items: [
            { src: sapFashion1, alt: 'Fashion visual exploration — version 1' },
            { src: sapFashion2, alt: 'Fashion visual exploration — version 2' },
          ],
        },
      ],
    },
    {
      heading: 'Stage 2 — Store Manager',
      blocks: [
        { type: 'subheading', text: 'Problem' },
        {
          type: 'bullets',
          plain: true,
          items: [
            {
              lead: 'Facts without context, work by gut feeling',
              text: 'Managers have access to operational data, but must investigate causes and decide what to do themselves. Performance metrics do not translate directly into clear decisions and coordinated action.',
            },
          ],
        },
        {
          type: 'cards',
          items: [
            {
              lead: 'Manual analysis',
              text: 'Managers check KPIs every 1–2 hours and investigate the causes themselves.',
            },
            {
              lead: 'Execution gaps',
              text: 'Promotions fall short in execution, while best-before checks require inspecting every item, adding workload and delaying intervention.',
            },
            {
              lead: 'Fragmented context',
              text: 'Each new IoT device addresses only part of the operational challenge. Integrations repeatedly require business context to be added, rather than building a unified picture of the store.',
            },
          ],
        },
        { type: 'subheading', text: 'Solution' },
        {
          type: 'bullets',
          plain: true,
          items: [
            {
              lead: 'An assistant that notices, explains and acts',
              text: 'Embedded in SAP Joule, the AI assistant helps managers move from reviewing data to understanding issues and taking action.',
            },
          ],
        },
        {
          type: 'cards',
          items: [
            {
              lead: 'Notice and explain',
              text: 'Monitor store data and KPIs, and brief managers on issues with explanations of their causes.',
            },
            {
              lead: 'Turn decisions into action',
              text: 'Recommend adjustments, translate decisions into tasks for the right people, and provide associates with expert guidance through voice.',
            },
            {
              lead: 'Start with existing data',
              text: 'No new cameras or sensors are required to get started. Each inventory count and sale adds context to the operational picture.',
            },
            {
              lead: 'Keep people in control',
              text: 'Set autonomy by task type and record every action in an audit log.',
            },
          ],
        },
        { type: 'subheading', text: 'POC' },
        {
          type: 'images',
          items: [{ src: sapStage2, alt: 'Store Manager POC — Joule integration screens' }],
        },
        { type: 'note', text: confidentialityNote },
      ],
    },
  ],
}

export type PlaygroundKind = 'digital' | 'craft'

export interface PlaygroundItem {
  id: string
  title: string
  kind: PlaygroundKind
  tags: string[]
  summary: string
  year: string
  tone: Tone
}

export const playground: PlaygroundItem[] = [
  {
    id: 'shader-toy',
    title: 'Shader Sketches',
    kind: 'digital',
    tags: ['WebGL', 'Generative'],
    summary: 'Small GLSL studies in noise, grain and light.',
    year: '2025',
    tone: 'ink',
  },
  {
    id: 'ceramic-vessels',
    title: 'Ceramic Vessels',
    kind: 'craft',
    tags: ['Ceramics'],
    summary: 'Hand-thrown stoneware, wood-fired in small batches.',
    year: '2025',
    tone: 'clay',
  },
  {
    id: 'type-poster',
    title: '36 Days of Type',
    kind: 'digital',
    tags: ['Typography', 'Poster'],
    summary: 'A letter a day — playful constraints, printed as posters.',
    year: '2024',
    tone: 'sand',
  },
  {
    id: 'riso-zine',
    title: 'Riso Zines',
    kind: 'craft',
    tags: ['Print', 'Risograph'],
    summary: 'Two-colour riso experiments folded into pocket zines.',
    year: '2024',
    tone: 'rose',
  },
  {
    id: 'weaving',
    title: 'Frame Weaving',
    kind: 'craft',
    tags: ['Textile'],
    summary: 'Small tapestries woven from leftover yarn and dye tests.',
    year: '2023',
    tone: 'olive',
  },
  {
    id: 'motion-bits',
    title: 'Motion Bits',
    kind: 'digital',
    tags: ['Animation'],
    summary: 'Five-second loops exploring easing and rhythm.',
    year: '2023',
    tone: 'mist',
  },
]

export interface Experience {
  period: string
  role: string
  org: string
}

/** Real timeline per the Figma About spec. Education is intentionally not shown. */
export const experience: Experience[] = [
  { period: 'Sep 2026 — Present', role: 'Product Design (Intern)', org: 'SAP' },
  { period: 'Mar — Jun 2026', role: 'Level Design (Intern)', org: 'Ubisoft' },
  { period: 'Aug — Sep 2025', role: 'Digital Artist', org: 'Ars Electronica' },
  {
    period: 'Jun — Aug 2024',
    role: 'Creative Direction (Intern)',
    org: 'Zhenzhenrishang Creative Studio',
  },
]

/** Tone → placeholder gradient classes (used until real imagery is added) */
export const toneClass: Record<Tone, string> = {
  clay: 'from-[#C67B5C] to-[#9C5638]',
  olive: 'from-[#8A8B6C] to-[#5F6046]',
  sand: 'from-[#D9C7A7] to-[#B39F7C]',
  ink: 'from-[#4A4640] to-[#26231F]',
  rose: 'from-[#D3A08E] to-[#B07A66]',
  mist: 'from-[#A7B0AB] to-[#7E8A84]',
}

/* ------------------------------------------------------------------ */
/* AI chat knowledge base — keyword-matched canned answers for now.    */
/* Swap `answerChat` in ChatDock for a real LLM endpoint later.        */
/* ------------------------------------------------------------------ */

export interface ChatEntry {
  keywords: string[]
  answer: string
}

export const chatIntro =
  "Hi! I'm Qingxi's assistant. Ask me about her work, experience, or how to get in touch."

export const chatQuickPrompts = [
  'What does Qingxi do?',
  "What's her experience?",
  'How can I contact her?',
]

export const chatKnowledge: ChatEntry[] = [
  {
    keywords: ['who', 'about', 'qingxi', 'background', 'bio'],
    answer: `${bio[0]} Want the full story? Head to the About page!`,
  },
  {
    keywords: ['do', 'work', 'skill', 'service', 'design', 'offer'],
    answer: `Qingxi is a Product Designer who builds and makes — currently Product Design Intern at SAP, previously a Level Design Intern at Ubisoft. Her work spans apps, games, XR and installations: a retail store-operations app, Just Dance: Party, the VR/MR narrative THE LAST PLAY, and more. Browse the Work page for the full gallery!`,
  },
  {
    keywords: ['experience', 'career', 'job', 'history', 'worked', 'resume', 'cv'],
    answer: `She's currently Product Design Intern at SAP (since Sep 2026). Before that: Level Design Intern at Ubisoft, Digital Artist at Ars Electronica, and Creative Direction Intern at Zhenzhenrishang Creative Studio. Full timeline lives on the About page!`,
  },
  {
    keywords: ['playground', 'craft', 'hobby', 'experiment', 'side', 'project'],
    answer:
      'The Playground is where her smaller experiments live — shader sketches, motion loops, ceramics, riso zines and weaving. A mix of digital toys and hands-on craft.',
  },
  {
    keywords: ['contact', 'email', 'hire', 'collaborate', 'freelance', 'available', 'reach'],
    answer: `The fastest way to reach her is ${profile.email}. She's open to freelance projects and collaborations — tell her a little about yours!`,
  },
  {
    keywords: ['where', 'location', 'based', 'city'],
    answer: `Qingxi is based in ${profile.location}, and works with clients remotely across time zones.`,
  },
  {
    keywords: ['hello', 'hi', 'hey', 'yo'],
    answer:
      'Hello! Nice to meet you. Want to hear about Qingxi’s work, her background, or how to contact her?',
  },
]

export const chatFallback =
  "I'm a simple demo assistant, so my knowledge is limited — try asking about Qingxi's work, experience, or contact details. Or browse the Work, Playground and About pages above."
