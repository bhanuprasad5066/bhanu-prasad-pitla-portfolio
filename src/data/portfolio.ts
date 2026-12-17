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
    focusAreas: [
      'Manual Testing', 'Frontend UI Testing', 'UI/UX Validation',
      'Functional Testing', 'Regression Testing', 'Defect Reporting',
    ],
    responsibilities: [
      'Performed manual testing of frontend application interfaces and user workflows.',
      'Conducted UI testing to validate page layouts, visual elements, and interactive components.',
      'Performed UI/UX validation to identify visual inconsistencies and usability issues.',
      'Verified navigation, buttons, forms, links, and frontend interactions.',
      'Executed functional testing of user-facing features.',
      'Identified, documented, and reported frontend defects.',
      'Performed retesting to verify defect fixes and regression checks after changes.',
      'Collaborated with stakeholders to communicate UI issues and testing observations.',
      'Supported frontend quality validation and issue tracking.',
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
    subtitle: 'Banking workflows across UI, API, and BDD layers',
    description:
      'Designed and implemented a Python banking test automation framework for the ParaBank Demo using Playwright, Pytest, Page Object Model, and BDD. It validates banking workflows through UI automation, API integration, and financial checks.',
    domain: 'Banking & FinTech',
    application: 'ParaBank Demo',
    repository: 'fintech-parabank-playwright-bdd',
    status: 'Complete',
    visual: 'banking',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Pytest-BDD', 'Requests', 'Pydantic', 'Hypothesis',
      'Faker', 'Allure Reports', 'Docker', 'GitHub Actions', 'Ruff', 'Mypy', 'Bandit',
    ],
    capabilities: [
      'Automated banking login and customer registration workflows.',
      'Account lifecycle, fund transfer, bill payment, and loan application testing.',
      'Reusable Page Object Model architecture and Gherkin-based BDD scenarios.',
      'Dynamic customer test data using Faker and financial calculation validation.',
      'API-to-UI account balance reconciliation and cross-browser testing.',
      'CI quality checks, security scanning, and dependency auditing.',
    ],
    architectureHighlights: [
      'Playwright page objects and reusable Pytest fixtures support the browser workflows.',
      'Gherkin feature files describe business behavior, with Requests used for API checks.',
      'Hypothesis and Faker support financial invariants and generated customer data.',
      'Docker and GitHub Actions support repeatable execution and CI quality checks.',
    ],
    github: 'https://github.com/bhanuprasad5066/fintech-parabank-playwright-bdd',
  },
  {
    title: 'Full-Stack ERP Order-to-Cash QA Automation Platform',
    subtitle: 'Customer, order, inventory, invoice, and payment validation',
    description:
      'Built an ERP Order-to-Cash QA automation platform for Dolibarr ERP & CRM, focused on customer management, sales orders, inventory reservations, invoice generation, financial calculations, and payment reconciliation.',
    domain: 'ERP & Accounting',
    application: 'Dolibarr ERP & CRM',
    repository: 'dolibarr-fullstack-erp-qa-platform',
    status: 'Complete',
    visual: 'erp',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Requests', 'Pydantic', 'SQLAlchemy',
      'MySQL / MariaDB', 'Hypothesis', 'Mutmut', 'Docker', 'Locust', 'Apache JMeter',
      'GitHub Actions', 'Allure Reports',
    ],
    capabilities: [
      'End-to-end Order-to-Cash workflow automation, including customer and sales order validation.',
      'Warehouse inventory reservation, invoice generation, and payment reconciliation checks.',
      'API integration, database integrity, and ACID transaction testing.',
      'VAT and discount calculations using Python Decimal, with Hypothesis property-based tests.',
      'Mutation testing with Mutmut and performance scenarios using Locust.',
      'Docker-based test environment and GitHub Actions integration.',
    ],
    architectureHighlights: [
      'Pytest workflows cover customer, order, inventory, invoice, and payment scenarios.',
      'API and SQLAlchemy checks validate integration behavior and persisted data.',
      'Python Decimal calculations and Hypothesis properties exercise financial edge cases.',
      'Docker, CI workflows, mutation checks, and performance tools support quality validation.',
    ],
  },
  {
    title: 'E-Commerce Hybrid UI + API Automation Framework',
    subtitle: 'Catalog, cart, and checkout validation',
    description:
      'An upcoming hybrid UI and API automation framework for Practice Software Testing – The Toolshop, covering product discovery, cart operations, checkout, and API integration.',
    domain: 'E-Commerce',
    application: 'Practice Software Testing – The Toolshop',
    repository: 'toolshop-hybrid-ui-api-framework',
    status: 'Coming Soon',
    visual: 'commerce',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Requests', 'Postman', 'Newman', 'Pydantic',
      'JSON Schema', 'Schemathesis', 'Pact', 'Locust', 'Docker', 'GitHub Actions', 'Allure Reports',
    ],
    capabilities: [
      'Product catalog, filtering, sorting, and shopping cart testing.',
      'Checkout workflow automation and payment failure simulation.',
      'API authentication, JWT validation, and REST contract testing.',
      'Hybrid UI/API scenarios, cart concurrency, and visual regression checks.',
      'Responsive device, accessibility, and performance testing.',
    ],
    architectureHighlights: [
      'Planned shared Python utilities will support browser journeys and Requests-based API checks.',
      'JSON Schema, Schemathesis, and Pact are planned for schema and contract validation.',
      'Newman will run Postman collections, with Locust available for load scenarios.',
      'Docker, GitHub Actions, and Allure Reports are planned for repeatable runs and reporting.',
    ],
  },
  {
    title: 'Enterprise HRMS Workflow & RBAC Automation Suite',
    subtitle: 'Employee lifecycle and access control',
    description:
      'An upcoming enterprise HRMS automation suite for OrangeHRM Open Source, focused on employee lifecycle management, leave workflows, role authorization, API validation, and database integrity.',
    domain: 'Enterprise HRMS',
    application: 'OrangeHRM Open Source',
    repository: 'enterprise-orangehrm-sdet-suite',
    status: 'Coming Soon',
    visual: 'hrms',
    technologies: [
      'Python', 'Playwright', 'Pytest', 'Requests', 'SQLAlchemy', 'MariaDB',
      'Docker Compose', 'Jenkins', 'GitHub Actions', 'Allure Reports',
    ],
    capabilities: [
      'Employee registration, management, and lifecycle workflow testing.',
      'Leave application and approval validation.',
      'Admin, Supervisor, and ESS role-based access control testing.',
      'API, database integrity, and SQL audit validation.',
      'File upload, data privacy, and accessibility checks.',
      'Jenkins pipeline integration.',
    ],
    architectureHighlights: [
      'Planned role-aware Playwright page objects and Pytest fixtures for HR workflows.',
      'Requests-based API checks and SQLAlchemy-backed data assertions are planned.',
      'MariaDB and Docker Compose will provide a repeatable test environment.',
      'Allure Reports and Jenkins/GitHub Actions pipelines are planned.',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Core Programming',
    icon: 'code',
    skills: ['Python', 'Object-Oriented Programming', 'Data Structures', 'Exception Handling', 'Type Hints', 'SQL'],
  },
  {
    title: 'UI Automation',
    icon: 'ui',
    skills: [
      'Playwright', 'Pytest', 'Page Object Model (POM)', 'Cross-Browser Testing',
      'Locator Strategies', 'Browser Context Management', 'Assertions', 'Fixtures',
      'Parameterization', 'Screenshot & Trace Validation',
    ],
  },
  {
    title: 'API Testing',
    icon: 'api',
    skills: [
      'Postman', 'REST API Testing', 'Python Requests', 'JSON',
      'Authentication & Authorization', 'Status Code Validation',
      'Request/Response Validation', 'API Integration Testing',
    ],
  },
  {
    title: 'Testing Fundamentals',
    icon: 'testing',
    skills: [
      'Manual Testing', 'Functional Testing', 'UI Testing', 'UI/UX Testing', 'Regression Testing',
      'Smoke Testing', 'Sanity Testing', 'Integration Testing', 'End-to-End Testing',
      'Exploratory Testing', 'Test Case Design', 'Defect Reporting', 'Bug Life Cycle',
      'Test Planning', 'RTM',
    ],
  },
  {
    title: 'Frameworks & Tools',
    icon: 'tools',
    skills: [
      'Pytest', 'Pytest-BDD', 'Allure Reports', 'Faker', 'Pydantic', 'Hypothesis',
      'Ruff', 'Mypy', 'Bandit', 'Git', 'GitHub',
    ],
  },
  {
    title: 'CI/CD & DevOps',
    icon: 'cicd',
    skills: ['GitHub Actions', 'Jenkins', 'Docker', 'Linux', 'CI/CD Pipelines'],
  },
  {
    title: 'Database Testing',
    icon: 'database',
    skills: ['MySQL', 'SQL Queries', 'Data Validation', 'Joins', 'Database Integrity', 'Transaction Validation'],
  },
];

export const testingExpertise: TestingArea[] = [
  {
    title: 'Manual Testing',
    status: 'Hands-on experience',
    icon: 'manual',
    context: 'WPP contract: manually tested frontend workflows, validated UI/UX, and retested reported defects.',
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
    context: 'SQL checks for query results, relational data validation, and transaction integrity.',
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
