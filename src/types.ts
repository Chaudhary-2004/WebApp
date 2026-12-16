export type PrimaryRoute = 'home' | 'projects' | 'project-detail' | 'resume' | 'contact' | 'not-found';

export type ProjectCategory =
  | 'Systems'
  | 'AI & ML'
  | 'Reinforcement Learning'
  | 'Automation'
  | 'Distributed Systems';

export type ProjectStatus = 'Completed' | 'In progress';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
  layer: 'interface' | 'core' | 'runtime' | 'output';
  description: string;
  details: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface CodeSnippet {
  title: string;
  language: 'c' | 'python' | 'bash';
  caption: string;
  code: string;
  isIllustrative?: boolean;
}

export interface ProjectComparisonRow {
  domain: string;
  primaryLanguage: string;
  architecture: string;
  keyMechanism: string;
  verification: string;
}

export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  featuredRank: number;
  technologies: string[];
  summary: string;
  overview: string;
  screenshots?: string[];
  motivation: string;
  githubUrl?: string;
  githubCloneUrl?: string;
  githubStatusNote?: string;
  liveDemoUrl?: string;
  patentNumber?: string;
  patentPortalUrl?: string;
  highlights: string[];
  implementationSections: {
    heading: string;
    body: string;
    points?: string[];
  }[];
  challenges: {
    challenge: string;
    decision: string;
  }[];
  futureWork: string[];
  diagramNodes: ArchitectureNode[];
  diagramEdges: ArchitectureEdge[];
  diagramNote: string;
  snippets: CodeSnippet[];
  comparison: ProjectComparisonRow;
  metricsSummary: {
    label: string;
    value: string;
    context: string;
  }[];
  pipelineSteps?: {
    step: string;
    title: string;
    detail: string;
  }[];
  evaluationMetricsTable?: {
    metric: string;
    measures: string;
  }[];
  dashboardModules?: {
    index: string;
    title: string;
    items: string[];
  }[];
  roleEmphasis?: {
    role: string;
    focus: string;
  }[];
  pendingDetails?: string[];
  plannedRoadmap?: {
    milestone: string;
    scope: string;
  }[];
  rlAlgorithms?: {
    name: string;
    representation: string;
    stability: string;
    tradeoff: string;
    role: string;
  }[];
}

export interface SkillGroup {
  category: string;
  skills: {
    name: string;
    projectIds: string[];
    note?: string;
  }[];
}

export interface EducationEntry {
  institution: string;
  shortCode: string;
  degree: string;
  period: string;
  detail: string;
  location: string;
  highlights: string[];
}

export interface AchievementItem {
  title: string;
  context: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issuerCode: string;
  verifyUrl?: string;
  statusNote: string;
}
