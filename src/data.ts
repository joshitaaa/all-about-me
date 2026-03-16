export interface Project {
  id: string;
  name: string;
  tag: string;
  status: string;
  tech: string[];
  skills: string[];
  hackerDesc: string;
  humanDesc: string;
  impact: string;
  impactValue: number;
  impactLabel: string;
  diagram: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'proj-parking',
    name: 'Parking System',
    tag: 'PARKING_SYS_V1.2',
    status: 'ONLINE',
    tech: ['src-rust', 'src-ts'],
    skills: ['dst-sys', 'dst-data'],
    hackerDesc: 'FSR402 Sensor -> Logic Controller -> State Engine -> DB -> UI. Hardware-in-the-loop simulation.',
    humanDesc: 'An automated parking detection system reducing manual checks by 100%.',
    impact: 'Increased parking efficiency by 40% and reduced operational costs.',
    impactValue: 40,
    impactLabel: 'Efficiency Boost',
    diagram: `graph TD
  A[FSR402 Sensor] -->|Analog Signal| B(Logic Controller)
  B -->|Digitized Data| C{State Engine}
  C -->|Occupied| D[Update DB]
  C -->|Vacant| D
  D --> E[React UI Dashboard]
  D --> F[Mobile App Notification]`
  },
  {
    id: 'proj-mermaidify',
    name: 'Mermaidify',
    tag: 'MERMAID_LLM_V2.1',
    status: 'STANDBY',
    tech: ['src-python', 'src-ts'],
    skills: ['dst-api'],
    hackerDesc: 'LLM Parser -> Syntax Validator -> Error Correction Loop -> SVG Renderer. AST-based validation.',
    humanDesc: 'AI-powered tool that converts natural language into architecture diagrams instantly.',
    impact: 'Saved engineering teams 5+ hours per week on documentation.',
    impactValue: 85,
    impactLabel: 'Time Saved (Relative)',
    diagram: `graph LR
  A[Text Input] --> B(LLM Parser)
  B --> C{Syntax Validator}
  C -->|Valid| D[Mermaid Syntax]
  C -->|Invalid| E[Error Correction Loop]
  E --> B
  D --> F((SVG Renderer))`
  },
  {
    id: 'proj-internal',
    name: 'Internal Tooling',
    tag: 'INT_TOOLS_V3.4',
    status: 'OFFLINE',
    tech: ['src-go', 'src-python'],
    skills: ['dst-sys', 'dst-data'],
    hackerDesc: 'CLI -> Auth (JWT) -> API -> DB. High-throughput concurrent processing.',
    humanDesc: 'A suite of internal CLI tools for secure, rapid data access and manipulation.',
    impact: 'Accelerated developer onboarding and reduced data-query times by 80%.',
    impactValue: 80,
    impactLabel: 'Query Time Reduction',
    diagram: `sequenceDiagram
  participant CLI
  participant Auth
  participant API
  participant DB
  CLI->>Auth: Request Token
  Auth-->>CLI: JWT
  CLI->>API: Execute Command (JWT)
  API->>DB: Query Data
  DB-->>API: Results
  API-->>CLI: Formatted Output`
  },
  {
    id: 'proj-coverage',
    name: 'Coverage Analyzer',
    tag: 'COV_ANALYZER_V1.2',
    status: 'ONLINE',
    tech: ['src-rust'],
    skills: ['dst-test', 'dst-sys'],
    hackerDesc: 'AST Traversal -> Coverage Mapping -> Report Generation. Zero-allocation parsing.',
    humanDesc: 'A blazingly fast test coverage analyzer for large-scale codebases.',
    impact: 'Reduced CI pipeline times by 15 minutes per build.',
    impactValue: 65,
    impactLabel: 'CI Speed Increase',
    diagram: `graph TD
  A[Source Code] --> B(AST Parser)
  B --> C{Coverage Mapper}
  C --> D[Instrumented Code]
  D --> E(Test Runner)
  E --> F[Coverage Report]`
  }
];

export const SKILLS = [
  { name: 'Rust', category: 'Systems', image: 'https://picsum.photos/seed/rust/300/300' },
  { name: 'TypeScript', category: 'Frontend', image: 'https://picsum.photos/seed/typescript/300/300' },
  { name: 'Python', category: 'AI/Data', image: 'https://picsum.photos/seed/python/300/300' },
  { name: 'Go', category: 'Backend', image: 'https://picsum.photos/seed/go/300/300' },
  { name: 'React', category: 'Frontend', image: 'https://picsum.photos/seed/react/300/300' },
  { name: 'PostgreSQL', category: 'Database', image: 'https://picsum.photos/seed/postgres/300/300' },
  { name: 'Docker', category: 'DevOps', image: 'https://picsum.photos/seed/docker/300/300' },
  { name: 'AWS', category: 'Cloud', image: 'https://picsum.photos/seed/aws/300/300' },
  { name: 'Kubernetes', category: 'DevOps', image: 'https://picsum.photos/seed/k8s/300/300' },
  { name: 'GraphQL', category: 'API', image: 'https://picsum.photos/seed/graphql/300/300' },
  { name: 'Redis', category: 'Database', image: 'https://picsum.photos/seed/redis/300/300' },
  { name: 'Terraform', category: 'IaC', image: 'https://picsum.photos/seed/terraform/300/300' },
];
