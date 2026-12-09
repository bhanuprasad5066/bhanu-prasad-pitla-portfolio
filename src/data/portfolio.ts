import type {
  Certification, EducationItem, ExperienceItem, Fact, NavItem, Project, SkillGroup, TestingArea,
} from '@/types';

export const profile = {
  initials: 'BP',
  name: 'Bhanu Prasad Pitla',
  role: 'QA Automation Engineer',
  headline: 'QA Automation Engineer | Python | Playwright | Pytest | API Testing',
  tagline: 'Building Reliable Software Through Intelligent Test Automation.',
  intro: [
    'I specialize in software quality assurance, manual testing, and modern automation technologies. Currently focused on building scalable test automation frameworks using Python, Playwright, and Pytest.',
  ],
  careerObjective:
    'To contribute as a QA Automation Engineer / Junior SDET by combining software engineering fundamentals, manual testing experience, and modern automation technologies.',
  // Public assets are served from the site root.
  photo: import.meta.env.BASE_URL + 'profile..jpeg',
  email: 'bhanubhanu62818@gmail.com',
  github: 'https://github.com/bhanuprasad5066',
  portfolio: 'https://bhanuprasad5066.github.io/bhanu-prasad-pitla-portfolio/',
  resumePath: import.meta.env.BASE_URL + 'resume.pdf',
  technologyBadges: ['Python', 'Playwright', 'Pytest', 'API Testing', 'Postman', 'SQL', 'GitHub Actions'],
  copyrightYear: 2026,
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Automation Projects', href: '#projects' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Testing Expertise', href: '#testing' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const aboutParagraphs = [
  'QA-focused Software Engineer with practical experience in manual testing, software quality assurance, technical troubleshooting, and application validation. Currently building expertise in modern test automation using Python, Playwright, and Pytest, with a focus on scalable frameworks, API testing, cross-browser testing, and CI/CD. I care about improving quality through structured testing strategies, maintainable automation, and reliable test execution.',
  'I have a software engineering background and a B.Tech in Information Technology from BV Raju Institute of Technology (BVRIT), Hyderabad.',
  'My experience includes manual testing, software quality assurance, technical troubleshooting, frontend issue verification, and application validation at WPP Production India.',
  'At IIT Hyderabad, I completed a 75-day Software Development and AR/VR Testing internship through PMKVY – NSDC, testing SignAR workflows and REST APIs while working with a Python backend and Unity3D application.',
  'I am building my automation engineering practice with Python, Playwright, and Pytest, with a focus on maintainable frameworks, API testing, cross-browser coverage, and CI/CD.',
];

export const aboutFacts: Fact[] = [
  { label: 'Location', value: 'Hyderabad, India' },
  { label: 'Current focus', value: 'QA Automation & Junior SDET roles' },
  { label: 'Automation focus', value: 'Python · Playwright · Pytest' },
  { label: 'Quality practices', value: 'Manual QA · API validation · SQL checks' },
];

export const experience: ExperienceItem[] = [
  {
    role: 'QA Analyst (Contract)',
    company: 'WPP Production India Private Limited',
    period: 'August 2026 – October 2026',
    location: 'Hyderabad, India',
    responsibilities: [
      'Performed manual testing and validation of application workflows.',
      'Investigated technical incidents and performed frontend issue verification.',
      'Executed SQL queries to validate application records and identify data inconsistencies.',
      'Collaborated with stakeholders to communicate defects and track issue resolution.',
      'Documented root causes and monitored incident lifecycles using JIRA.',
      'Supported operational quality and SLA compliance.',
    ],
  },
  {
    role: 'Software Development & AR/VR Testing Intern',
    company: 'IIT Hyderabad',
    period: '75 days',
    location: 'Hyderabad, India',
    program: 'PMKVY – NSDC · SignAR: AI & AR-Based Sign Language Avatar System',
    responsibilities: [
      'Performed functional testing, application validation, and manual testing of application workflows.',
      'Validated REST APIs using Postman.',
      'Tested communication between the Python backend and Unity3D application.',
      'Performed usability testing and identified application issues.',
      'Worked with Python, OpenCV, MediaPipe, FastAPI, and Unity3D.',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'FinTech Banking UI & BDD Automation Framework',
    subtitle: 'End-to-end banking workflow quality',
    description:
      'A planned portfolio framework for validating ParaBank demo banking workflows with readable BDD scenarios and coordinated UI/API checks.',
    domain: 'Banking & FinTech',
    application: 'ParaBank Demo',
    repository: 'fintech-parabank-playwright-bdd',
    status: 'Planned',
    visual: 'banking',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Pytest-BDD', 'Requests', 'Pydantic', 'Hypothesis',
      'Faker', 'Allure', 'Docker', 'GitHub Actions',
    ],
    testingScope: [
      'Functional and regression testing', 'BDD workflow coverage',
      'API testing and UI/API balance reconciliation', 'Financial calculation validation',
      'Cross-browser testing', 'Accessibility testing',
    ],
    capabilities: [
      'Login and customer registration scenarios',
      'Account lifecycle, fund transfer, bill payment, and loan application workflows',
      'Page Object Model and Gherkin-based BDD scenarios',
      'UI and API balance reconciliation',
      'Cross-browser checks, accessibility checks, and Allure reporting',
      'Dockerized execution and GitHub Actions integration',
    ],
    architectureHighlights: [
      'Proposed Playwright page objects with reusable Pytest fixtures and isolated browser contexts.',
      'Gherkin feature files would describe business workflows; Requests would support API checks.',
      'Financial invariants and generated test data would use Hypothesis and Faker.',
      'Allure, Docker, and GitHub Actions are planned execution and reporting components.',
    ],
  },
  {
    title: 'E-Commerce Hybrid UI + API Automation Framework',
    subtitle: 'Catalog, cart, and checkout validation',
    description:
      'A planned hybrid test suite for Practice Software Testing – The Toolshop, covering customer journeys across the browser and REST APIs.',
    domain: 'E-Commerce',
    application: 'Practice Software Testing – The Toolshop',
    repository: 'toolshop-hybrid-ui-api-framework',
    status: 'Planned',
    visual: 'commerce',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Requests', 'Postman', 'Newman', 'Pydantic',
      'JSON Schema', 'Schemathesis', 'Pact', 'Locust', 'Docker', 'GitHub Actions', 'Allure',
    ],
    testingScope: [
      'UI and API automation', 'Contract and integration testing',
      'Performance and security testing', 'Visual regression and responsive-device testing',
      'Accessibility testing',
    ],
    capabilities: [
      'Product catalog, search, sorting, and filtering checks',
      'Shopping cart and checkout workflow automation',
      'API authentication, JWT validation, and REST contract checks',
      'UI/API hybrid scenarios and cart concurrency tests',
      'Payment failure simulation, visual regression, and responsive checks',
      'Performance and accessibility checks with CI reporting',
    ],
    architectureHighlights: [
      'Proposed shared Python test utilities for browser journeys and Requests-based API checks.',
      'JSON Schema, Schemathesis, and Pact are planned for schema and contract validation.',
      'Newman would run Postman collections; Locust would support load scenarios.',
      'Docker, GitHub Actions, and Allure are planned for repeatable runs and reports.',
    ],
  },
  {
    title: 'Enterprise HRMS Workflow & RBAC Automation Suite',
    subtitle: 'Employee lifecycle and access control',
    description:
      'A planned OrangeHRM Open Source suite for validating employee and leave workflows across user roles, APIs, and stored data.',
    domain: 'Enterprise HRMS',
    application: 'OrangeHRM Open Source',
    repository: 'enterprise-orangehrm-sdet-suite',
    status: 'Planned',
    visual: 'hrms',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Requests', 'SQLAlchemy', 'MariaDB',
      'Docker Compose', 'Jenkins', 'GitHub Actions', 'Allure',
    ],
    testingScope: [
      'Enterprise workflow and regression testing', 'Role-based access control testing',
      'API and database testing', 'Security, privacy, and accessibility checks',
    ],
    capabilities: [
      'Employee registration and lifecycle management scenarios',
      'Leave application and approval workflows',
      'Admin, Supervisor, and ESS permission validation',
      'API checks and database integrity verification',
      'SQL-based audit validation and file upload testing',
      'Data privacy and accessibility checks',
      'Jenkins and GitHub Actions integration',
    ],
    architectureHighlights: [
      'Proposed role-aware Playwright page objects and Pytest fixtures for HR workflows.',
      'Requests-based API checks and SQLAlchemy-backed data assertions are planned.',
      'MariaDB and Docker Compose would provide a repeatable local test environment.',
      'Allure reporting and Jenkins/GitHub Actions pipelines are planned.',
    ],
  },
  {
    title: 'ERP Order-to-Cash QA Automation Platform',
    subtitle: 'Sales, inventory, and invoice integrity',
    description:
      'A planned quality platform for Dolibarr ERP & CRM, following orders from customer setup through invoice and payment validation.',
    domain: 'ERP & Accounting',
    application: 'Dolibarr ERP & CRM',
    repository: 'dolibarr-fullstack-erp-qa-platform',
    status: 'Planned',
    visual: 'erp',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Requests', 'Pydantic', 'SQLAlchemy', 'MySQL',
      'Hypothesis', 'Docker', 'Locust', 'JMeter', 'GitHub Actions', 'Allure',
    ],
    testingScope: [
      'ERP and end-to-end testing', 'API and database testing',
      'Financial validation', 'Performance and concurrency testing',
    ],
    capabilities: [
      'Customer, product, and inventory validation',
      'Sales order and order-to-cash workflow automation',
      'Invoice generation and REST API checks',
      'Database integrity and ACID transaction validation',
      'Inventory concurrency tests and financial calculation checks',
      'VAT, discount, and PDF invoice download verification',
      'Performance scenarios and CI/CD integration',
    ],
    architectureHighlights: [
      'Proposed Pytest page objects and API clients for customer, order, and invoice workflows.',
      'SQLAlchemy checks would validate persisted data and transactional invariants.',
      'Hypothesis would generate financial and inventory edge cases.',
      'Docker, Locust/JMeter, GitHub Actions, and Allure are planned tooling.',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Core Programming',
    icon: 'code',
    maturity: 'Software engineering foundation',
    skills: ['Python', 'Object-Oriented Programming', 'Data Structures', 'Exception Handling', 'Type Hints', 'SQL'],
  },
  {
    title: 'UI Automation',
    icon: 'ui',
    maturity: 'Currently developing',
    skills: [
      'Playwright', 'Pytest', 'Page Object Model (POM)', 'Cross-Browser Testing',
      'Locator Strategies', 'Browser Context Management', 'Assertions', 'Fixtures',
      'Parameterization', 'Screenshot & Trace Validation',
    ],
  },
  {
    title: 'API Testing',
    icon: 'api',
    maturity: 'Postman experience · automation developing',
    skills: [
      'Postman', 'REST API Testing', 'Python Requests', 'JSON',
      'Authentication & Authorization', 'Status Code Validation',
      'Request/Response Validation', 'API Integration Testing',
    ],
  },
  {
    title: 'Testing Fundamentals',
    icon: 'testing',
    maturity: 'Manual QA experience',
    skills: [
      'Manual Testing', 'Functional Testing', 'Regression Testing', 'Smoke Testing',
      'Sanity Testing', 'Integration Testing', 'End-to-End Testing', 'Exploratory Testing',
      'Test Case Design', 'Defect Reporting', 'Bug Life Cycle', 'Test Planning', 'RTM',
    ],
  },
  {
    title: 'Frameworks & Tools',
    icon: 'tools',
    maturity: 'Building automation toolkit',
    skills: [
      'Pytest', 'Pytest-BDD', 'Allure Reports', 'Faker', 'Pydantic', 'Hypothesis',
      'Ruff', 'Git', 'GitHub',
    ],
  },
  {
    title: 'CI/CD & DevOps',
    icon: 'cicd',
    maturity: 'Currently developing',
    skills: ['GitHub Actions', 'Jenkins', 'Docker', 'Linux', 'CI/CD Pipelines'],
  },
  {
    title: 'Database Testing',
    icon: 'database',
    maturity: 'Hands-on SQL validation',
    skills: ['MySQL', 'SQL Queries', 'Data Validation', 'Joins', 'Database Integrity', 'Transaction Validation'],
  },
];

export const testingExpertise: TestingArea[] = [
  {
    title: 'Manual Testing',
    status: 'Hands-on experience',
    icon: 'manual',
    context: 'WPP contract: validated application workflows, investigated incidents, and verified frontend fixes.',
  },
  {
    title: 'UI Automation',
    status: 'Currently developing',
    icon: 'ui',
    context: 'Building skills in Python, Playwright, Pytest, fixtures, locators, and Page Object Model design.',
  },
  {
    title: 'API Testing',
    status: 'Hands-on experience',
    icon: 'api',
    context: 'Validated REST APIs with Postman during the IIT Hyderabad internship; developing API automation.',
  },
  {
    title: 'Database Testing',
    status: 'Hands-on experience',
    icon: 'database',
    context: 'Used SQL queries at WPP to validate application records and investigate data inconsistencies.',
  },
  {
    title: 'BDD Testing',
    status: 'Currently developing',
    icon: 'bdd',
    context: 'Exploring Gherkin scenarios and Pytest-BDD for readable business workflow coverage.',
  },
  {
    title: 'Cross-Browser Testing',
    status: 'Currently developing',
    icon: 'browser',
    context: 'Developing repeatable browser coverage with Playwright across Chromium, Firefox, and WebKit.',
  },
  {
    title: 'Regression Testing',
    status: 'Currently developing',
    icon: 'regression',
    context: 'Building a structured regression approach around stable, risk-focused workflow checks.',
  },
  {
    title: 'CI/CD Automation',
    status: 'Currently developing',
    icon: 'cicd',
    context: 'Learning to run automated checks in GitHub Actions and Jenkins pipelines.',
  },
  {
    title: 'Performance Testing',
    status: 'Currently developing',
    icon: 'performance',
    context: 'Developing familiarity with performance test planning and tools such as Locust and JMeter.',
  },
  {
    title: 'Accessibility Testing',
    status: 'Currently developing',
    icon: 'accessibility',
    context: 'Building an accessibility testing practice for keyboard use, semantics, and assistive technology.',
  },
];

export const certifications: Certification[] = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { name: 'AWS Academy Graduate – Cloud Operations' },
  { name: 'AWS Academy Graduate – Machine Learning Foundations' },
  {
    name: 'PMKVY Internship Certification – Software Development & AR/VR Systems',
    issuer: 'IIT Hyderabad',
  },
  { name: 'Full-Stack Web Development', issuer: 'Udemy' },
  { name: 'Swecha AI Internship Program' },
];

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology',
    institution: 'BV Raju Institute of Technology (BVRIT), Hyderabad',
    period: '2021 – 2025',
    detail: 'CGPA: 7.1 / 10.0',
  },
];
