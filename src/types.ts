export interface NavItem {
  label: string;
  href: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  program?: string;
  responsibilities: string[];
  focusAreas?: string[];
}

export type ProjectStatus = 'Complete' | 'Coming Soon';

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  domain: string;
  application: string;
  repository: string;
  status: ProjectStatus;
  visual: 'banking' | 'commerce' | 'hrms' | 'erp';
  technologies: string[];
  capabilities: string[];
  architectureHighlights: string[];
  metrics?: ProjectMetric[];
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  title: string;
  icon: 'code' | 'ui' | 'api' | 'database' | 'tools' | 'cicd' | 'testing';
  skills: string[];
}

export interface TestingArea {
  title: string;
  status: 'Hands-on experience' | 'Currently developing';
  icon: 'manual' | 'ui' | 'api' | 'database' | 'bdd' | 'browser' | 'regression' | 'cicd' | 'performance' | 'accessibility';
  context: string;
}

export interface Certification {
  name: string;
  issuer?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  detail: string;
}
