export const PROFILE = {
  name: 'Joshita Krishna',
  email: 'joshitak.2022@scis.smu.edu.sg',
  phone: '+65 8498 0890',
  linkedin: 'https://www.linkedin.com/in/joshita-krishna',
  github: 'https://github.com/joshitaaa',
  resume: '/Joshita_Resume.pdf',
};

export type ProjectFilter = 'All' | 'Backend' | 'Cloud' | 'AI / ML' | 'Dev Tools';
export const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Backend', 'Cloud', 'AI / ML', 'Dev Tools'];

export type ProjectGroup = 'All' | 'Software Development & AI' | 'Data & ML' | 'Others';
export const PROJECT_GROUPS: ProjectGroup[] = ['All', 'Software Development & AI', 'Data & ML', 'Others'];

/** Day-side pill tabs, derived from the finer categories. A project with neither kind lands in Others. */
export function inGroup(categories: ProjectFilter[], group: ProjectGroup): boolean {
  if (group === 'All') return true;
  const software = categories.some((c) => c === 'Backend' || c === 'Cloud' || c === 'Dev Tools');
  const data = categories.includes('AI / ML');
  if (group === 'Software Development & AI') return software;
  if (group === 'Data & ML') return data;
  return !software && !data;
}

export interface ArtNode {
  label: string;
  x: number;
  y: number;
}

/**
 * One item in a project's gallery. Files live in /public and are referenced by absolute path.
 * - image / video / pdf: a local file, e.g. '/media/demo.mp4'
 * - embed: any iframe-able URL, e.g. a Google Slides, OneDrive or YouTube embed link
 *   (a raw .ppt/.pptx can't render in a browser, so publish it as an embed or export it to PDF)
 */
export interface ProjectMedia {
  type: 'image' | 'video' | 'pdf' | 'embed';
  src: string;
  title?: string;
  /** Optional thumbnail for the gallery strip; videos and pdfs get an icon otherwise. */
  poster?: string;
}

export interface Project {
  id: string;
  name: string;
  tag: string;
  status: string;
  /** Skill ids from SKILLS, shown as logo chips. */
  stack: string[];
  categories: ProjectFilter[];
  /** Classified drive stays visible whatever the Control Deck filter is. */
  alwaysVisible?: boolean;
  /** Two or three line summary for the day-side card. */
  short: string;
  hackerDesc: string;
  humanDesc: string;
  impact: string;
  impactValue: number;
  impactUnit: string;
  impactLabel: string;
  diagram: string;
  /** Optional real screenshot; falls back to the generated architecture art. */
  image?: string;
  media?: ProjectMedia[];
  repo?: string;
  /** Button text for `repo` when it isn't source code, e.g. 'Visit website'. */
  repoLabel?: string;
  art: { colors: [string, string]; nodes: ArtNode[]; edges: [number, number][] };
}

export const PROJECTS: Project[] = [
  {
    id: 'proj-ai-helper',
    name: 'PayPilot',
    tag: 'AI_DEV_TOOL_V1.0',
    status: 'ONLINE',
    stack: ['python', 'javascript'],
    categories: ['AI / ML', 'Dev Tools'],
    image: '/projects/paypilot.png',
    short: 'A VSCode extension that uses RAG to write code in context and can scaffold a full-stack app from a prompt, payments included.',
    hackerDesc: 'RAG Engine -> Contextualized Query -> App Generator -> Payment Integration. Reduces go-to-market time.',
    humanDesc: 'An AI-powered VSCode extension using RAG for contextual code generation and no-code full stack app building.',
    impact: 'Reduces go-to-market time and integrates payment service providers.',
    impactValue: 70,
    impactUnit: '%',
    impactLabel: 'Dev Time Reduction',
    diagram: `graph TD
  A[User Prompt] --> B(VSCode Extension)
  B --> C{RAG Engine}
  C --> D[Generated Code]
  C --> E[App Generator]
  E --> F[Payment Integration]`,
    art: {
      colors: ['#6366F1', '#EC4899'],
      nodes: [
        { label: 'Prompt', x: 20, y: 85 },
        { label: 'RAG Engine', x: 140, y: 85 },
        { label: 'Code', x: 270, y: 40 },
        { label: 'App + Pay', x: 270, y: 130 },
      ],
      edges: [[0, 1], [1, 2], [1, 3]],
    },
  },
  {
    id: 'proj-ticketing',
    name: 'Concert Ticketing System',
    tag: 'QUEUE_MGR_V2.0',
    status: 'ONLINE',
    stack: ['java', 'springboot', 'redis'],
    categories: ['Backend'],
    repo: 'https://bitbucket.org/yaohuisoh/workspace/projects/cs203_project',
    short: 'A concert ticketing backend built to survive the on-sale rush, with Redis holding the virtual queue so the database never sees the stampede.',
    hackerDesc: 'Load Balancer -> Spring Boot API -> Redis Queue -> DB. Handled millions of concurrent users.',
    humanDesc: 'A highly scalable concert ticketing backend leveraging Redis for efficient queue management.',
    impact: 'Served millions of users securely without crashing under load.',
    impactValue: 99,
    impactUnit: '%',
    impactLabel: 'Uptime Stability',
    diagram: `graph LR
  A[Millions of Users] --> B(Spring Boot API)
  B --> C{Redis Queue}
  C -->|Process| D[(Database)]
  C -->|Wait| E[Queue position]`,
    art: {
      colors: ['#0EA5E9', '#8B5CF6'],
      nodes: [
        { label: 'Users', x: 15, y: 85 },
        { label: 'Spring API', x: 125, y: 85 },
        { label: 'Redis Queue', x: 235, y: 40 },
        { label: 'DB', x: 305, y: 130 },
      ],
      edges: [[0, 1], [1, 2], [2, 3]],
    },
  },
  {
    id: 'proj-cloud-arch',
    name: 'Cloud Architecture',
    tag: 'AWS_SCALING_V1',
    status: 'ONLINE',
    stack: ['vue', 'aws', 'springboot'],
    categories: ['Cloud', 'Backend'],
    image: '/projects/cloud-architecture.png',
    short: 'An AWS architecture for 1000+ concurrent users: load-balanced Spring Boot services behind a Vue frontend, tuned for availability and security.',
    hackerDesc: 'Vue.js Frontend -> AWS ALB -> Spring Boot Backend -> MySQL. Optimized for availability and performance.',
    humanDesc: 'Designed a robust AWS cloud architecture supporting 1000+ concurrent users securely.',
    impact: 'Improved nonfunctional aspects like availability, performance, and security.',
    impactValue: 1000,
    impactUnit: '+ users',
    impactLabel: 'Concurrent Users',
    diagram: `graph TD
  A[Vue.js UI] --> B(AWS ALB)
  B --> C{Spring Boot Cluster}
  C --> D[(MySQL DB)]
  C --> E[Cache]`,
    art: {
      colors: ['#F59E0B', '#EF4444'],
      nodes: [
        { label: 'Vue UI', x: 15, y: 85 },
        { label: 'AWS ALB', x: 120, y: 85 },
        { label: 'Spring x N', x: 235, y: 40 },
        { label: 'MySQL', x: 245, y: 130 },
      ],
      edges: [[0, 1], [1, 2], [2, 3]],
    },
  },
  {
    id: 'proj-mss-website',
    name: 'MSS Website Redesign',
    tag: 'WEB_REDESIGN_V1',
    status: 'ONLINE',
    stack: [],
    categories: [],
    image: '/projects/mss-website.png',
    repo: 'https://manthrasoft.com',
    repoLabel: 'Visit website',
    short: 'A redesign of the Manthrasoft (MSS) company website.',
    hackerDesc: 'Legacy Site -> Redesign -> Live Website.',
    humanDesc: 'Redesigned the Manthrasoft (MSS) company website.',
    impact: 'A refreshed, live company website.',
    impactValue: 100,
    impactUnit: '%',
    impactLabel: 'Redesigned',
    diagram: `graph LR
  A[Old Site] --> B(Redesign)
  B --> C[manthrasoft.com]`,
    art: {
      colors: ['#14B8A6', '#6366F1'],
      nodes: [
        { label: 'Old Site', x: 20, y: 85 },
        { label: 'Redesign', x: 150, y: 85 },
        { label: 'Live Site', x: 275, y: 85 },
      ],
      edges: [[0, 1], [1, 2]],
    },
  },
  {
    id: 'proj-movie-review',
    name: 'Movie Review Anomaly Classification',
    tag: 'NLP_ANOMALY_V1',
    status: 'ONLINE',
    stack: ['python', 'sklearn', 'pandas'],
    categories: ['AI / ML'],
    short: 'A text classifier that flags anomalous movie reviews, such as ones whose wording and rating do not agree.',
    hackerDesc: 'Raw Reviews -> Text Features -> Classifier -> Anomaly Flag.',
    humanDesc: 'Built a classification model that detects anomalous movie reviews.',
    impact: 'Separates unusual reviews from normal ones automatically.',
    impactValue: 0,
    impactUnit: '',
    impactLabel: 'Classifier Built',
    diagram: `graph LR
  A[Raw Reviews] --> B(Text Features)
  B --> C{Classifier}
  C --> D[Normal]
  C --> E[Anomaly]`,
    art: {
      colors: ['#F43F5E', '#8B5CF6'],
      nodes: [
        { label: 'Reviews', x: 15, y: 85 },
        { label: 'Features', x: 120, y: 85 },
        { label: 'Classifier', x: 235, y: 85 },
        { label: 'Anomaly', x: 270, y: 135 },
      ],
      edges: [[0, 1], [1, 2], [2, 3]],
    },
  },
  {
    id: 'proj-maritime-risk',
    name: 'Maritime Risk Classification',
    tag: 'RISK_CLASSIFIER_V1',
    status: 'ONLINE',
    stack: ['python', 'sklearn', 'pandas'],
    categories: ['AI / ML'],
    short: 'A model that classifies maritime vessels and voyages by risk level from shipping data.',
    hackerDesc: 'Vessel Data -> Feature Engineering -> Classifier -> Risk Level.',
    humanDesc: 'Built a classification model that assigns maritime risk levels.',
    impact: 'Turns raw vessel data into a clear risk classification.',
    impactValue: 0,
    impactUnit: '',
    impactLabel: 'Classifier Built',
    diagram: `graph LR
  A[Vessel Data] --> B(Feature Engineering)
  B --> C{Classifier}
  C --> D[Risk Level]`,
    art: {
      colors: ['#0EA5E9', '#14B8A6'],
      nodes: [
        { label: 'Vessel Data', x: 15, y: 85 },
        { label: 'Features', x: 140, y: 85 },
        { label: 'Classifier', x: 250, y: 40 },
        { label: 'Risk Level', x: 260, y: 130 },
      ],
      edges: [[0, 1], [1, 2], [1, 3]],
    },
  },
  {
    id: 'proj-car-price',
    name: 'Car Price Prediction',
    tag: 'REGRESSION_V1',
    status: 'ONLINE',
    stack: ['python', 'sklearn', 'pandas'],
    categories: ['AI / ML'],
    short: 'A regression model that predicts used car prices from their specs, age and mileage.',
    hackerDesc: 'Car Listings -> Feature Engineering -> Regression Model -> Predicted Price.',
    humanDesc: 'Built a regression model that predicts car prices.',
    impact: 'Estimates a car price from its attributes.',
    impactValue: 0,
    impactUnit: '',
    impactLabel: 'Model Built',
    diagram: `graph LR
  A[Car Listings] --> B(Feature Engineering)
  B --> C{Regression Model}
  C --> D[Predicted Price]`,
    art: {
      colors: ['#F59E0B', '#10B981'],
      nodes: [
        { label: 'Listings', x: 15, y: 85 },
        { label: 'Features', x: 125, y: 85 },
        { label: 'Regression', x: 235, y: 85 },
        { label: 'Price', x: 280, y: 135 },
      ],
      edges: [[0, 1], [1, 2], [2, 3]],
    },
  },
  {
    id: 'proj-classified',
    name: 'Classified Data',
    tag: 'MASTER_KEY_V1.0',
    status: 'ENCRYPTED',
    stack: [],
    categories: [],
    alwaysVisible: true,
    short: 'My resume and contact details.',
    hackerDesc: 'Encrypted payload containing sensitive creator biometrics and communication protocols.',
    humanDesc: 'My Resume and Contact Information.',
    impact: 'Unlock to view.',
    impactValue: 99,
    impactUnit: '%',
    impactLabel: 'Access Level',
    diagram: '',
    art: { colors: ['#64748B', '#0F172A'], nodes: [], edges: [] },
  },
];

export type SkillCategory = 'Languages' | 'Web & Backend' | 'Cloud & Tools' | 'Data & AI';
export const SKILL_CATEGORIES: SkillCategory[] = ['Languages', 'Web & Backend', 'Cloud & Tools', 'Data & AI'];

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
}

// Order matters: it is the order the bubbles settle into the wall.
export const SKILLS: Skill[] = [
  { id: 'java', name: 'Java', category: 'Languages' },
  { id: 'python', name: 'Python', category: 'Languages' },
  { id: 'go', name: 'Go', category: 'Languages' },
  { id: 'javascript', name: 'JavaScript', category: 'Languages' },
  { id: 'c', name: 'C', category: 'Languages' },
  { id: 'sql', name: 'SQL', category: 'Languages' },
  // { id: 'bash', name: 'Bash', category: 'Languages' },

  { id: 'springboot', name: 'Spring Boot', category: 'Web & Backend' },
  { id: 'react', name: 'React', category: 'Web & Backend' },
  { id: 'nextjs', name: 'Next.js', category: 'Web & Backend' },
  { id: 'vue', name: 'Vue.js', category: 'Web & Backend' },
  // { id: 'redis', name: 'Redis', category: 'Web & Backend' },
  // { id: 'rabbitmq', name: 'RabbitMQ', category: 'Web & Backend' },

  { id: 'aws', name: 'AWS', category: 'Cloud & Tools' },
  { id: 'docker', name: 'Docker', category: 'Cloud & Tools' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Cloud & Tools' },
  { id: 'terraform', name: 'Terraform', category: 'Cloud & Tools' },
  // { id: 'linux', name: 'Linux', category: 'Cloud & Tools' },
  { id: 'git', name: 'Git', category: 'Cloud & Tools' },
  { id: 'gitlab', name: 'GitLab CI/CD', category: 'Cloud & Tools' },
  // { id: 'jira', name: 'Jira', category: 'Cloud & Tools' },
  { id: 'selenium', name: 'Selenium', category: 'Cloud & Tools' },

  { id: 'pytorch', name: 'PyTorch', category: 'Data & AI' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'Data & AI' },
  { id: 'keras', name: 'Keras', category: 'Data & AI' },
  { id: 'pandas', name: 'pandas', category: 'Data & AI' },
  { id: 'sklearn', name: 'scikit-learn', category: 'Data & AI' },
  { id: 'tableau', name: 'Tableau', category: 'Data & AI' },
];

export interface Experience {
  id: string;
  org: string;
  /** Short name for tight spaces, such as the cave's lift rail. */
  short: string;
  role: string;
  period: string;
  /** Cave side: how deep the mine shaft goes for this entry (deeper means older). */
  depth: string;
  points: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    id: 'mas',
    org: 'Monetary Authority of Singapore',
    short: 'MAS',
    role: 'Software Engineer Intern',
    period: 'Jan 2026 – Jul 2026',
    depth: '-10 m',
    points: [
      'Led frontend development, integration and deployment testing for a Claude-powered RAG application, delivering its first live version to about 120 users across 6+ regulatory inspection teams and cutting document-review time from days to under an hour.',
      'Built the product from an early prototype to its first live release in an unfamiliar regulatory domain, using user feedback and prompt engineering to turn inspection workflows into an AI-assisted tool.',
      'Integrated Claude APIs into engineering workflows, building and validating proof-of-concept chat assistants and terminal-based interfaces from prototype through testing.',
    ],
  },
  {
    id: 'accenture',
    org: 'Accenture',
    short: 'Accenture',
    role: 'Business Analyst Intern, Technology Consulting',
    period: 'May 2025 – Aug 2025',
    depth: '-40 m',
    points: [
      'Owned a functional module across about 75% of the project lifecycle, spanning requirements gathering, build support, testing and delivery, on a client-facing government account.',
      'Aligned technical and non-technical stakeholders on how to integrate current systems with an external agency under new requirements.',
    ],
  },
  {
    id: 'paypal',
    org: 'PayPal',
    short: 'PayPal',
    role: 'Software Engineer Intern',
    period: 'May 2024 – Dec 2024',
    depth: '-80 m',
    points: [
      'Replaced a roughly 2-week manual change-review process with a self-service web interface, through full-stack changes to a legacy Java/Spring Boot payments-settlement service that added configurable timezone handling across the UI and backend, backed by unit and integration tests.',
      'Designed gRPC APIs and data mappings across 2–3 microservices to improve fee-calculation visibility on an internal customer-support platform used by 1,000+ agents daily.',
      'Partnered with global engineering teams and senior reviewers to weigh design trade-offs and safely ship changes to payments-settlement and fee-calculation systems through Git-based code review and CI/CD pipelines.',
    ],
  },
];

export const EDUCATION = [
  {
    title: 'Master of IT in Business (Fintech & Analytics)',
    place: 'Singapore Management University',
    period: 'Aug 2024 – Dec 2026',
  },
  {
    title: 'BSc Computer Science (AI & Cyber Physical Systems)',
    place: 'Singapore Management University',
    period: 'Aug 2022 – May 2026',
  },
];

export const CERTIFICATIONS = [
  'AWS Certified Solutions Architect (Associate)',
  'HTML/CSS, freeCodeCamp',
  'Data Analytics, Coursera',
];

export const CO_CURRICULAR = [
  'Deputy Director, SMU Patron’s Day Entertainment (2023–24)',
  'Deputy Director, SMU Broadcast & Entertainment, Campus Television (2023–24)',
];
