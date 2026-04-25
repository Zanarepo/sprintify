import React, { useState } from 'react';

const syllabus = [
  // ─────────────────────────────────────────────
  // WEEK 1 — Database: SQL Tables, Joins, FK/PK & Task
  // ─────────────────────────────────────────────
  {
    week: 1,
    title: 'Database Foundations',
    subtitle: 'SQL Tables, Joins, Foreign Keys & Primary Keys',
    emoji: '🗄️',
    gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
    accent: '#d97706',
    modules: [
      {
        id: '1.1',
        title: 'SQL Tables — Structure & Design',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'Database',
        topics: [
          'What is a relational database?',
          'Tables, rows, columns and data types',
          'CREATE TABLE, INSERT, SELECT, UPDATE, DELETE',
          'Data types: INT, VARCHAR, BOOLEAN, DATE',
          'PM use case: designing a users table for a fintech app',
        ],
        outcome: 'Write basic SQL statements and design a table schema from a product requirement.',
        task: 'Design a Users table schema for a ride-hailing app including all necessary columns and constraints.',
      },
      {
        id: '1.2',
        title: 'Primary Keys (PK) & Foreign Keys (FK)',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'Database',
        topics: [
          'What is a Primary Key and why every table needs one',
          'Foreign Keys and referential integrity',
          'One-to-one, one-to-many, many-to-many relationships',
          'Constraints: NOT NULL, UNIQUE, DEFAULT',
          'Real product example: Orders → Users → Products',
        ],
        outcome: 'Design multi-table schemas with correct PK/FK relationships.',
        task: 'Map the PK/FK relationships between Orders, Users and Products tables using a diagram.',
      },
      {
        id: '1.3',
        title: 'SQL Joins — INNER, LEFT, RIGHT, FULL',
        duration: '60 min',
        type: 'Lesson + Practice',
        dashboardRef: 'DbJoins',
        topics: [
          'INNER JOIN — only matching records from both tables',
          'LEFT JOIN — all records from the left + matches on right',
          'RIGHT JOIN — all records from the right + matches on left',
          'FULL OUTER JOIN — all records from both tables',
          'Joining 3+ tables in one query',
          'PM use case: joining user, payment and order tables for reporting',
        ],
        outcome: 'Write multi-table JOIN queries to extract product insights.',
        task: 'Write a SQL query joining Users, Orders and Products to return the top 5 highest-spending customers.',
      },
      {
        id: '1.4',
        title: 'Week 1 Task & Assessment',
        duration: '30 min',
        type: 'Task',
        dashboardRef: 'TeamTask',
        topics: [
          'Schema design challenge (end-to-end)',
          'SQL JOIN query challenge (minimum 3 joins)',
          'Peer review and feedback session',
          'PM reflection: How does database design shape your feature specs?',
        ],
        outcome: 'Demonstrate database design and SQL querying skills in a real product scenario.',
        task: 'Build the full database schema for a food delivery app (restaurants, menus, users, orders) and write 3 SQL queries to answer product questions.',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // WEEK 2 — ERD (Entity-Relationship Diagrams)
  // ─────────────────────────────────────────────
  {
    week: 2,
    title: 'Entity-Relationship Diagrams (ERDs)',
    subtitle: 'Visualising Database Architecture for Product Teams',
    emoji: '📐',
    gradient: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
    accent: '#7c3aed',
    modules: [
      {
        id: '2.1',
        title: 'Reading & Drawing ERDs',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'Database',
        topics: [
          'What is an ERD and when do PMs use it?',
          'Entities, attributes and relationships',
          'Cardinality notation: 1:1, 1:N, M:N',
          'Strong entities vs weak entities',
          'ERD tools: Lucidchart, dbdiagram.io, draw.io',
        ],
        outcome: 'Read and interpret ERDs shared by engineering teams and draw basic ERDs from product requirements.',
        task: 'Draw the ERD for a simple e-commerce platform from a written product description.',
      },
      {
        id: '2.2',
        title: 'Database Normalization (1NF → 3NF)',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'DatabaseNormalization',
        topics: [
          '1NF: Eliminate repeating groups — one value per cell',
          '2NF: Remove partial dependencies on composite keys',
          '3NF: Remove transitive dependencies',
          'When NOT to normalize (denormalization for read performance)',
          'PM impact: how normalization affects feature build complexity',
        ],
        outcome: 'Identify normalization issues in a database and explain the trade-offs to an engineering team.',
        task: 'Normalize a flat "Orders" spreadsheet from 1NF through to 3NF, producing a clean ERD at the end.',
      },
      {
        id: '2.3',
        title: 'Database Indexing & Query Optimization',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'DatabaseIndexing',
        topics: [
          'What is a database index and how does it speed up queries?',
          'B-Tree vs. Hash indexes',
          'When to add indexes: high-read columns, foreign keys, search fields',
          'Trade-off: indexes speed up reads but slow down writes',
          'PM impact: slow queries = poor UX; knowing when to ask for indexes',
        ],
        outcome: 'Recommend indexing strategies during sprint planning based on product usage patterns.',
        task: 'Given a schema and a set of user queries, identify 5 columns that should be indexed and explain why.',
      },
      {
        id: '2.4',
        title: 'SQL vs NoSQL — Choosing the Right Database',
        duration: '30 min',
        type: 'Lesson',
        dashboardRef: 'DatabaseComparison',
        topics: [
          'Relational (SQL): PostgreSQL, MySQL — structured, ACID compliant',
          'NoSQL types: Document (MongoDB), Key-Value (Redis), Column (Cassandra)',
          'When SQL wins: financial data, structured reports, complex joins',
          'When NoSQL wins: real-time chat, product catalogs, flexible schemas',
          'PM decision framework: which database fits which feature?',
        ],
        outcome: 'Justify database technology choices in PRDs and feature specification documents.',
        task: 'Recommend and justify the correct database type for 3 product scenarios: a payment ledger, a social feed, and a product catalog.',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // WEEK 3 — APIs
  // ─────────────────────────────────────────────
  {
    week: 3,
    title: 'APIs — The PM Integration Playbook',
    subtitle: 'REST, HTTP, Authentication & API Gateways',
    emoji: '🔗',
    gradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
    accent: '#059669',
    modules: [
      {
        id: '3.1',
        title: 'APIs 101 for Product Managers',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'APIs',
        topics: [
          'What is an API? (The restaurant waiter analogy)',
          'REST vs SOAP vs GraphQL — what PMs need to know',
          'HTTP Methods: GET, POST, PUT, PATCH, DELETE',
          'Request & Response structure: Headers, Body, Status Codes',
          'JSON format — reading API responses as a PM',
        ],
        outcome: 'Read API documentation and describe integration requirements clearly in a PRD.',
        task: 'Document the full API contract for a "Create Order" endpoint using a PRD-style format.',
      },
      {
        id: '3.2',
        title: 'HTTP Status Codes & Error Handling',
        duration: '30 min',
        type: 'Lesson',
        dashboardRef: 'APIs',
        topics: [
          '2xx — Success: 200 OK, 201 Created, 204 No Content',
          '4xx — Client errors: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found',
          '5xx — Server errors: 500 Internal Server Error, 503 Service Unavailable',
          'Writing error-handling requirements for engineering teams',
          'Defining user-facing error messages from API error codes',
        ],
        outcome: 'Write complete error-state requirements for every API-dependent UI screen.',
        task: 'Create a table of all error states for a payment API and map each error code to the correct user-facing message.',
      },
      {
        id: '3.3',
        title: 'API Gateway, Auth & Third-Party Integrations',
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'apigateway2',
        topics: [
          'What is an API Gateway and what does it do?',
          'Rate limiting, throttling and caching at gateway level',
          'Authentication: API Keys, OAuth 2.0, JWT tokens',
          'Authorization: Role-Based Access Control (RBAC)',
          'Third-party API integrations: Stripe (payments), Twilio (SMS), Firebase (auth)',
          'PM task: defining auth requirements in user stories',
        ],
        outcome: 'Define authentication and authorization requirements for product features and third-party integrations.',
        task: 'Map the end-to-end authentication flow for a fintech onboarding feature, showing every API call at each step.',
      },
      {
        id: '3.4',
        title: 'Postman for Product Managers',
        duration: '45 min',
        type: 'Hands-On Lab',
        dashboardRef: 'APIs',
        topics: [
          'Installing Postman and navigating the interface',
          'Making GET and POST requests',
          'Using environment variables in Postman',
          'Reading and validating API responses during sprint demos',
          'Using Postman to verify acceptance criteria in QA',
        ],
        outcome: 'Test API endpoints independently to verify features meet acceptance criteria during sprint reviews.',
        task: 'Use Postman to test a public API (JSONPlaceholder) and present your findings as a sprint demo to the cohort.',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // WEEK 4 — Product Strategy & Jira
  // ─────────────────────────────────────────────
  {
    week: 4,
    title: 'Product Strategy & Jira',
    subtitle: 'Market Analysis, Prioritisation & Agile Sprint Execution',
    emoji: '🎯',
    gradient: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
    accent: '#dc2626',
    modules: [
      {
        id: '4.1',
        title: "Product Strategy & Porter's Five Forces",
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'Porters',
        topics: [
          'What is product strategy vs. a product roadmap?',
          "Porter's Five Forces: competitive rivalry, supplier power, buyer power, substitutes, new entrants",
          'Applying Five Forces to fintech, edtech and SaaS products',
          'Vision → Mission → Strategy → Tactics framework',
          'Market sizing: TAM, SAM, SOM',
          'Product positioning and differentiation',
        ],
        outcome: "Apply Porter's Five Forces to analyse a market and produce a one-page product strategy document.",
        task: "Conduct a Porter's Five Forces analysis for a Nigerian fintech product competing against traditional banks.",
      },
      {
        id: '4.2',
        title: 'Feature Prioritisation Frameworks',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'Feature',
        topics: [
          'RICE scoring: Reach, Impact, Confidence, Effort',
          "MoSCoW: Must Have, Should Have, Could Have, Won't Have",
          'Kano Model: Basic, Performance and Delight features',
          'Feature Feasibility Assessment for PMs',
          'How to communicate prioritisation decisions to stakeholders',
        ],
        outcome: 'Apply RICE and MoSCoW to a product backlog and present the prioritised list with clear rationale.',
        task: 'Prioritise a 15-item backlog using the RICE framework and present your top 5 recommendations.',
      },
      {
        id: '4.3',
        title: 'Agile Methodology & Sprint Planning in Jira',
        duration: '60 min',
        type: 'Lesson + Lab',
        dashboardRef: 'Agile',
        topics: [
          'Agile manifesto and core Scrum ceremonies',
          'Epics, Stories, Tasks and Bugs hierarchy in Jira',
          'Writing INVEST user stories with clear acceptance criteria',
          'Sprint planning: velocity, capacity and story points',
          'Jira board management: Scrum vs. Kanban',
          'Sprint retrospectives and how to run them',
        ],
        outcome: 'Set up a Jira project, write well-formed user stories and manage an end-to-end sprint.',
        task: 'Create a 2-week sprint in Jira with 10 user stories for a feature launch, including acceptance criteria for each.',
      },
      {
        id: '4.4',
        title: 'Product Strategy Documentation',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'strategydashboard',
        topics: [
          'What belongs in a strategy document vs. a roadmap',
          'Structuring OKRs linked to product strategy',
          'How to document strategy decisions for async teams',
          'Using Confluence or Notion for strategy wikis',
          'Keeping strategy documents alive between quarters',
        ],
        outcome: 'Produce a structured product strategy document that aligns OKRs, market context and roadmap priorities.',
        task: 'Write a one-page product strategy document for a feature you have been asked to own.',
      },
    ],
  },

  // ────────────Syllab─────────────────────────────────
  // WEEK 5 — Product Dev Wikis
  // ─────────────────────────────────────────────
  {
    week: 5,
    title: 'Product Development Wikis',
    subtitle: 'PRDs, BRDs, Documentation & Knowledge Management',
    emoji: '📖',
    gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    accent: '#2563eb',
    modules: [
      {
        id: '5.1',
        title: 'Building Effective Product Wikis',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'wikis',
        topics: [
          'What is a product wiki and why every team needs one',
          'What to document: PRDs, decision logs, retrospectives, runbooks',
          'Structuring a wiki in Confluence or Notion',
          'Version control for product documents',
          'Documentation culture in Agile teams — keeping docs alive',
        ],
        outcome: 'Design and set up a complete product wiki structure for a cross-functional team.',
        task: 'Set up a Notion wiki for a product team with working templates for PRDs, meeting notes and retrospectives.',
      },
      {
        id: '5.2',
        title: 'Business Requirements Document (BRD)',
        duration: '60 min',
        type: 'Lesson + Template',
        dashboardRef: 'Dashboard5',
        topics: [
          'BRD vs PRD — what is different and when to use each',
          'Stakeholder analysis and who needs to sign off',
          'Business objectives and measurable success criteria',
          'Functional vs. non-functional requirements',
          'Assumptions, constraints and dependencies section',
        ],
        outcome: 'Write a complete BRD that satisfies both business and technical stakeholders.',
        task: 'Write a BRD for adding biometric authentication to a fintech mobile app.',
      },
      {
        id: '5.3',
        title: 'User Flows & Design Specifications',
        duration: '60 min',
        type: 'Lesson + Lab',
        dashboardRef: 'UserFlows',
        topics: [
          'What is a user flow and why PMs draw them before engineering starts',
          'Happy path vs. edge cases and error states',
          'Wireframe annotation for engineering handoff',
          'Design spec documentation (Figma handoff notes)',
          'Accessibility requirements in product documentation',
        ],
        outcome: 'Produce a complete user flow document with edge cases for a 5-screen product feature.',
        task: 'Map every step of the "Forgot Password" user flow including all edge cases and error states.',
      },
      {
        id: '5.4',
        title: 'Risk Management & Technical Debt',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'TechnicalDebts',
        topics: [
          'Risk identification matrix for product managers',
          'Scoring risks: probability × impact',
          'What is technical debt and how it accumulates',
          'Documenting technical debt in the backlog',
          'How to prioritise technical debt alongside product features',
          'Writing risk mitigation plans for launch sign-off',
        ],
        outcome: 'Build a risk register for a product launch and create backlog tickets for identified technical debt.',
        task: 'Identify and document 5 risks for a payment feature launch, each with a mitigation strategy and owner.',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // WEEK 6 — Technical Concepts
  // ─────────────────────────────────────────────
  {
    week: 6,
    title: 'Technical Concepts for Product Managers',
    subtitle: 'Frontend, Backend, MVC, Security & Process Mapping',
    emoji: '💻',
    gradient: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)',
    accent: '#0891b2',
    modules: [
      {
        id: '6.1',
        title: 'Frontend & Backend Fundamentals',
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'Frontend',
        topics: [
          'Client-Server model — how requests travel end-to-end',
          'Frontend: what the browser renders (HTML, CSS, JavaScript)',
          'Backend: server logic, databases, APIs and business rules',
          'What actually happens when a user taps "Submit"',
          'SSR vs. CSR rendering — PM-level understanding',
          'PM implication: scoping bugs and features to the right layer',
        ],
        outcome: 'Explain the full request-response lifecycle and scope feature requirements to the correct technical layer.',
        task: 'Draw and narrate the complete technical flow of a user logging into an app from button click through to database.',
      },
      {
        id: '6.2',
        title: 'MVC Architecture',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'mvc',
        topics: [
          'Model-View-Controller — explained without code',
          'Model: data and business logic',
          'View: what the user sees',
          'Controller: the bridge that handles user actions',
          'How MVC maps to user stories and acceptance criteria',
          'PM use case: identifying which layer owns a bug or feature',
        ],
        outcome: 'Map any product feature to its MVC components and write engineering tickets that reflect this.',
        task: 'Map a "Create Payment" feature to its Model, View and Controller components and write the corresponding Jira ticket.',
      },
      {
        id: '6.3',
        title: 'Security Concepts & Data Protection',
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'securityconcepts',
        topics: [
          'Authentication vs. Authorization',
          'OAuth 2.0 and JWT — how sessions work',
          'Common attack vectors: SQL Injection, XSS, CSRF',
          'GDPR and NDPR compliance obligations for PMs',
          'Data Protection Impact Assessment (DPIA)',
          'How to write security requirements in PRDs',
        ],
        outcome: 'Write a security requirements section for any product feature and identify the compliance obligations that apply.',
        task: 'Write the complete security section for a PRD covering a user data export feature.',
      },
      {
        id: '6.4',
        title: 'Process Mapping & Trade-off Analysis',
        duration: '45 min',
        type: 'Lesson',
        dashboardRef: 'processmappings',
        topics: [
          'Business process mapping using BPMN notation',
          'Swim-lane diagrams for cross-functional workflows',
          'Technical trade-offs: speed vs. cost vs. quality triangle',
          'Build vs. Buy decision framework',
          'Communicating trade-off decisions to non-technical stakeholders',
        ],
        outcome: 'Create a swim-lane process map for any product workflow and document trade-off rationale in a written memo.',
        task: 'Create a swim-lane process map for an order fulfilment workflow across 4 teams: Customer, Engineering, Fulfilment and Finance.',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // WEEK 7 — Coding, GitHub, Load Balancing, Microservices & System Architecture
  // ─────────────────────────────────────────────
  {
    week: 7,
    title: 'Coding, GitHub, Load Balancing, Microservices & System Architecture',
    subtitle: 'Engineering Depth Every Senior PM Needs',
    emoji: '⚙️',
    gradient: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)',
    accent: '#4f46e5',
    modules: [
      {
        id: '7.1',
        title: 'GitHub & Version Control for PMs',
        duration: '60 min',
        type: 'Lesson + Lab',
        dashboardRef: 'github',
        topics: [
          'Why PMs need to understand version control',
          'Repositories, branches, commits and pull requests',
          'Git workflow: Feature branch → Code review → Merge → Deploy',
          'Reading changelogs, diffs and release notes from commits',
          'What to look for during a code review as a PM',
          'CI/CD pipelines — from commit to production',
        ],
        outcome: 'Navigate a GitHub repository, read a PR, understand the deployment lifecycle and participate in engineering discussions.',
        task: 'Review a provided sample GitHub PR and write a PM sign-off comment validating the acceptance criteria.',
      },
      {
        id: '7.2',
        title: 'Microservices vs. Monolithic Architecture',
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'sysarchitect',
        topics: [
          'Monolith: single deployable application — pros and cons',
          'Microservices: small, independently deployable services',
          'When to choose microservices and when NOT to',
          'Service communication: REST, gRPC, message queues (Kafka, RabbitMQ)',
          'PM trade-offs: velocity, complexity, scalability and team autonomy',
          'Real-world examples: Netflix, Uber, Paystack architectural decisions',
        ],
        outcome: 'Articulate microservices vs. monolith trade-offs in architecture discussions and factor this into roadmap planning.',
        task: 'Write a 1-page architectural recommendation (monolith or microservices) for a startup growing from 1,000 to 1,000,000 users.',
      },
      {
        id: '7.3',
        title: 'Load Balancing & System Scalability',
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'loadbalancing',
        topics: [
          'What is load balancing and why products need it',
          'Horizontal scaling vs. vertical scaling',
          'Load balancing strategies: Round-Robin, Least Connections, IP Hash',
          'Auto-scaling policies on cloud platforms (AWS, GCP)',
          'SLA, uptime and availability targets — what PMs define',
          'Disaster recovery and failover basics',
        ],
        outcome: 'Define SLA targets and uptime requirements in product specifications.',
        task: 'Define the availability requirements for a payment processing system and produce the SLA section for the PRD.',
      },
      {
        id: '7.4',
        title: 'System Architecture & CI/CD',
        duration: '60 min',
        type: 'Lesson',
        dashboardRef: 'systemdesigns',
        topics: [
          'Reading system architecture diagrams as a PM',
          'Key components: CDN, Cache, API Gateway, Message Queue, Database',
          'Backend architecture patterns: layered, event-driven, serverless',
          'CI/CD pipeline: code commit → automated tests → staging → production',
          'Deployment strategies: Blue-Green, Canary, Rolling releases',
          'Monitoring: logs, alerts and dashboards (Grafana, Datadog)',
        ],
        outcome: 'Lead architecture review discussions, define monitoring requirements, and understand the full deployment lifecycle.',
        task: 'Draw a high-level system architecture diagram for a ride-sharing app and identify 3 single points of failure with proposed solutions.',
      },
    ],
  },

  // ─────────────────────────────────────────────
  // WEEK 8 — Capstone Project
  // ─────────────────────────────────────────────
  {
    week: 8,
    title: 'Capstone Project',
    subtitle: 'End-to-End Product Delivery Simulation',
    emoji: '🚀',
    gradient: 'linear-gradient(135deg, #fef9c3 0%, #fde68a 100%)',
    accent: '#d97706',
    modules: [
      {
        id: '8.1',
        title: 'Project Brief & Team Setup',
        duration: '30 min',
        type: 'Project',
        dashboardRef: 'TeamTask',
        topics: [
          'Receive product brief and real business problem',
          'Form cross-functional squads (PM, Engineering, Design roles)',
          'Define project scope, deliverables and success metrics',
          'Set up Jira board and Notion wiki for the project',
          'Assign roles and create a project charter',
        ],
        outcome: 'A fully scoped project plan with team roles, Jira setup and wiki ready for Sprint 1.',
        task: 'Complete the project charter for your capstone product, including scope, roles and week-by-week deliverable plan.',
      },
      {
        id: '8.2',
        title: 'Discovery, Strategy & ERD',
        duration: '2 hrs',
        type: 'Project',
        dashboardRef: 'strategydashboard',
        topics: [
          'Market and competitor research',
          "Porter's Five Forces analysis for the target market",
          'User persona and problem statement',
          'OKR definition for the product',
          'Database schema and ERD design for core entities',
          'PRD first draft for the 2 core features',
        ],
        outcome: 'A product strategy document, ERD and PRD first draft ready for engineering review.',
        task: 'Present your product strategy and ERD to the cohort and collect structured feedback.',
      },
      {
        id: '8.3',
        title: 'API Design, Architecture & Technical Documentation',
        duration: '2 hrs',
        type: 'Project',
        dashboardRef: 'systemdesigns',
        topics: [
          'Define the API contracts for your core features',
          'Choose and justify your system architecture (monolith vs. microservices)',
          'Complete the BRD for your highest-priority feature',
          'Map user flows for the top 3 features',
          'Identify risks and document technical debt',
        ],
        outcome: 'A complete technical documentation package ready for engineering handoff.',
        task: 'Submit your API contract, system architecture diagram, BRD and user flow documents.',
      },
      {
        id: '8.4',
        title: 'Sprint Execution & Demo Day',
        duration: '3 hrs',
        type: 'Project',
        dashboardRef: 'TeamTask',
        topics: [
          'Run a sprint planning ceremony using your Jira board',
          'Execute the sprint: story writing, reviews, retrospective',
          'Prepare your demo: slide deck + live product walkthrough',
          'Present to panel: Strategy → Architecture → Sprint demo',
          'Cohort peer feedback and debrief session',
        ],
        outcome: 'A portfolio-ready product case study demonstrating the full Technical PM skillset across all 8 weeks.',
        task: 'Deliver a 15-minute product demo presentation to the panel covering strategy, technical decisions and the sprint demo.',
      },
    ],
  },
];

const typeColors = {
  'Lesson': { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  'Lesson + Practice': { bg: '#d1fae5', text: '#065f46', border: '#6ee7b7' },
  'Lesson + Lab': { bg: '#ede9fe', text: '#5b21b6', border: '#c4b5fd' },
  'Lesson + Template': { bg: '#fef3c7', text: '#92400e', border: '#fcd34d' },
  'Task': { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5' },
  'Hands-On Lab': { bg: '#f0fdf4', text: '#14532d', border: '#86efac' },
  'Project': { bg: '#fdf4ff', text: '#6b21a8', border: '#d8b4fe' },
};

export default function CourseSyllabus() {
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [expandedModule, setExpandedModule] = useState(null);
  const [view, setView] = useState('overview');

  const currentWeek = syllabus.find(w => w.week === selectedWeek);

  const handleWeekClick = (week) => {
    setSelectedWeek(week);
    setView('week');
    setExpandedModule(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setView('overview');
    setSelectedWeek(null);
    setExpandedModule(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleModule = (id) => {
    setExpandedModule(prev => prev === id ? null : id);
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", minHeight: '100vh', background: '#f8fafc' }}>

      {/* ── HEADER ── */}
      <div style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        padding: '32px 24px 24px',
        borderBottom: '3px solid #f59e0b',
        position: 'relative',
      }}>
        {view === 'week' && (
          <button
            onClick={handleBack}
            style={{
              position: 'absolute', top: '16px', left: '16px',
              background: '#f59e0b', color: '#1e293b', border: 'none',
              borderRadius: '8px', padding: '6px 14px',
              fontWeight: 700, fontSize: '13px', cursor: 'pointer',
            }}
          >
            ← All Weeks
          </button>
        )}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#f59e0b', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
            Sprintify Masterclass
          </div>
          <h1 style={{ margin: 0, color: '#fff', fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px' }}>
            Technical Product Management — Course Syllabus
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '13px', margin: '8px 0 0' }}>
            8 Weeks &nbsp;·&nbsp; 32 Modules &nbsp;·&nbsp; Hands-On Task Every Week
          </p>
          {/* stat pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '20px', flexWrap: 'wrap' }}>
            {[
              { label: 'Weeks', value: '8' },
              { label: 'Modules', value: '32' },
              { label: 'Weekly Tasks', value: '8' },
              { label: 'Tools Covered', value: '10+' },
            ].map(s => (
              <div key={s.label} style={{
                background: 'rgba(245,158,11,0.12)', borderRadius: '12px',
                padding: '10px 18px', border: '1px solid rgba(245,158,11,0.3)',
              }}>
                <div style={{ color: '#f59e0b', fontWeight: 800, fontSize: '20px' }}>{s.value}</div>
                <div style={{ color: '#94a3b8', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '880px', margin: '0 auto', padding: '24px 16px' }}>

        {/* ── OVERVIEW GRID ── */}
        {view === 'overview' && (
          <>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#1e293b', margin: 0 }}>Course Outline</h2>
              <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Click any week to explore its modules.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
              {syllabus.map(week => (
                <div
                  key={week.week}
                  onClick={() => handleWeekClick(week.week)}
                  style={{
                    background: '#fff', borderRadius: '14px',
                    border: `2px solid ${week.accent}22`,
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                    cursor: 'pointer', overflow: 'hidden',
                    transition: 'transform 0.18s, box-shadow 0.18s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${week.accent}33`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)'; }}
                >
                  <div style={{ background: week.gradient, padding: '14px 16px', borderBottom: `1px solid ${week.accent}22` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        background: '#fff', borderRadius: '10px', width: '38px', height: '38px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '18px', flexShrink: 0,
                      }}>
                        {week.emoji}
                      </div>
                      <div>
                        <div style={{ fontSize: '10px', fontWeight: 700, color: week.accent, letterSpacing: '1px', textTransform: 'uppercase' }}>
                          Week {week.week}
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b', lineHeight: 1.3 }}>
                          {week.title}
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: '12px', color: '#475569', margin: '8px 0 0', lineHeight: 1.5 }}>
                      {week.subtitle}
                    </p>
                  </div>
                  <div style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>{week.modules.length} Modules</span>
                    <span style={{
                      background: week.accent, color: '#fff',
                      borderRadius: '6px', padding: '3px 10px', fontSize: '11px', fontWeight: 700,
                    }}>View →</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── WEEK DETAIL ── */}
        {view === 'week' && currentWeek && (
          <>
            {/* week banner */}
            <div style={{
              background: currentWeek.gradient, borderRadius: '14px',
              border: `2px solid ${currentWeek.accent}33`,
              padding: '20px 24px', marginBottom: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <div style={{
                  background: '#fff', borderRadius: '14px', width: '52px', height: '52px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '26px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', flexShrink: 0,
                }}>
                  {currentWeek.emoji}
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: currentWeek.accent, letterSpacing: '2px', textTransform: 'uppercase' }}>
                    Week {currentWeek.week} of 8
                  </div>
                  <h2 style={{ margin: '3px 0 0', fontSize: '20px', fontWeight: 800, color: '#1e293b' }}>
                    {currentWeek.title}
                  </h2>
                  <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#475569' }}>{currentWeek.subtitle}</p>
                </div>
              </div>
            </div>

            {/* modules */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {currentWeek.modules.map(mod => {
                const isOpen = expandedModule === mod.id;
                const ts = typeColors[mod.type] || typeColors['Lesson'];
                return (
                  <div
                    key={mod.id}
                    style={{
                      background: '#fff', borderRadius: '12px',
                      border: `1px solid ${isOpen ? currentWeek.accent : '#e2e8f0'}`,
                      boxShadow: isOpen ? `0 4px 18px ${currentWeek.accent}1a` : '0 1px 4px rgba(0,0,0,0.04)',
                      overflow: 'hidden', transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                  >
                    {/* module header row */}
                    <div
                      onClick={() => toggleModule(mod.id)}
                      style={{
                        padding: '14px 18px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: '12px',
                        background: isOpen ? currentWeek.gradient : '#fff',
                        transition: 'background 0.2s',
                      }}
                    >
                      <div style={{
                        background: currentWeek.accent, color: '#fff',
                        borderRadius: '8px', minWidth: '38px', height: '34px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 800, fontSize: '13px', flexShrink: 0, padding: '0 8px',
                      }}>
                        {mod.id}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '14px', color: '#1e293b' }}>{mod.title}</div>
                        <div style={{ display: 'flex', gap: '6px', marginTop: '4px', flexWrap: 'wrap' }}>
                          <span style={{
                            background: ts.bg, color: ts.text, border: `1px solid ${ts.border}`,
                            borderRadius: '5px', padding: '1px 7px', fontSize: '11px', fontWeight: 600,
                          }}>{mod.type}</span>
                          <span style={{
                            background: '#f1f5f9', color: '#475569',
                            borderRadius: '5px', padding: '1px 7px', fontSize: '11px',
                          }}>⏱ {mod.duration}</span>
                        </div>
                      </div>
                      <div style={{ color: currentWeek.accent, fontSize: '16px', fontWeight: 700, flexShrink: 0 }}>
                        {isOpen ? '▲' : '▼'}
                      </div>
                    </div>

                    {/* expanded body */}
                    {isOpen && (
                      <div style={{ padding: '0 18px 18px', borderTop: `1px solid ${currentWeek.accent}22` }}>

                        {/* topics */}
                        <div style={{ marginTop: '14px' }}>
                          <div style={{ fontSize: '11px', fontWeight: 700, color: currentWeek.accent, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                            📚 Topics Covered
                          </div>
                          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            {mod.topics.map((t, i) => (
                              <li key={i} style={{ display: 'flex', gap: '8px', fontSize: '13px', color: '#334155', alignItems: 'flex-start' }}>
                                <span style={{ color: currentWeek.accent, flexShrink: 0 }}>▸</span>{t}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* outcome */}
                        <div style={{
                          background: `${currentWeek.accent}0d`, border: `1px solid ${currentWeek.accent}2a`,
                          borderRadius: '9px', padding: '11px 13px', marginTop: '12px',
                        }}>
                          <div style={{ fontSize: '11px', fontWeight: 700, color: currentWeek.accent, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '3px' }}>
                            🎯 Learning Outcome
                          </div>
                          <p style={{ margin: 0, fontSize: '13px', color: '#1e293b', lineHeight: 1.6 }}>{mod.outcome}</p>
                        </div>

                        {/* task */}
                        <div style={{
                          background: '#fffbeb', border: '1px solid #fde68a',
                          borderRadius: '9px', padding: '11px 13px', marginTop: '8px',
                        }}>
                          <div style={{ fontSize: '11px', fontWeight: 700, color: '#92400e', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '3px' }}>
                            ✏️ Practical Task
                          </div>
                          <p style={{ margin: 0, fontSize: '13px', color: '#1e293b', lineHeight: 1.6 }}>{mod.task}</p>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* prev / next navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', gap: '10px' }}>
              <button
                onClick={() => currentWeek.week > 1 ? handleWeekClick(currentWeek.week - 1) : handleBack()}
                style={{
                  background: '#f1f5f9', color: '#1e293b', border: '1px solid #e2e8f0',
                  borderRadius: '9px', padding: '9px 18px',
                  fontWeight: 600, fontSize: '13px', cursor: 'pointer',
                }}
              >
                ← {currentWeek.week > 1 ? `Week ${currentWeek.week - 1}` : 'Overview'}
              </button>
              {currentWeek.week < 8 && (
                <button
                  onClick={() => handleWeekClick(currentWeek.week + 1)}
                  style={{
                    background: currentWeek.accent, color: '#fff', border: 'none',
                    borderRadius: '9px', padding: '9px 18px',
                    fontWeight: 700, fontSize: '13px', cursor: 'pointer',
                  }}
                >
                  Week {currentWeek.week + 1} →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
