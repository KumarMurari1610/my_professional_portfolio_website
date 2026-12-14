import type { Project } from "@/types";

/**
 * Four anonymized architecture case studies per prompt Section 5E.
 * Provides structured metadata for portfolio listings, home page highlights,
 * and static route generation. Detailed narrative is in src/content/projects/*.mdx.
 */
export const projects: Project[] = [
  {
    slug: "life-insurance-mid-office-platform",
    title: "Life Insurance Mid-Office Platform",
    summary:
      "Enterprise digital mid-office platform for retail and group life insurance, orchestrating new business processing, underwriting integration, and pre/post-issuance policy servicing.",
    domain: "Life Insurance & Financial Services",
    technologies: [
      "IBM BAW",
      "React",
      "Spring Boot",
      "AWS",
      "Oracle",
      "Apigee",
      "REST APIs",
    ],
    featured: true,
    diagramPlaceholder: "/images/diagrams/life-insurance-mid-office.svg",
    order: 1,
    readingTime: "6 min read",
    businessContext:
      "A large-scale life insurer required an agile, unified mid-office architecture to decouple front-end distribution channels from legacy back-office core policy administration systems.",
    problemStatement:
      "Fragmented manual handoffs, monolithic policy systems, and disparate communication protocols caused elongated turnaround times for new policy issuance and servicing requests.",
    architectureChallenges: [
      "Orchestrating long-running stateful workflows across multiple legacy core systems.",
      "Ensuring transactional consistency across asynchronous integration boundaries.",
      "Designing high-throughput API facades capable of handling peak campaign volumes.",
      "Meeting strict regulatory auditability and data governance requirements.",
    ],
    solutionApproach: [
      "Designed a modern mid-office tier powered by IBM Business Automation Workflow (BAW) for centralized workflow orchestration.",
      "Constructed modular Spring Boot microservices for domain validation, party management, and underwriting service integration.",
      "Built a unified, responsive React frontend tailored for internal underwriters and servicing operations.",
      "Implemented an Apigee API Gateway layer with tokenized security, rate limiting, and centralized error mediation.",
      "Leveraged AWS cloud services for decoupled asynchronous notification and event processing.",
    ],
    keyResponsibilities: [
      "[Role placeholder] Solution architecture for the end-to-end target state architecture and technical blueprints.",
      "Formulated integration contracts, domain data models, and API specifications across the integrated enterprise systems.",
      "Governed non-functional requirement (NFR) compliance, including performance and availability targets.",
      "Led cross-functional architecture reviews with enterprise security, cloud operations, and vendor engineering teams.",
    ],
    businessOutcomes: [
      "Intended to shorten new business cycle times through automated straight-through processing paths. [Confirm actual outcomes before publishing]",
      "Decouples digital customer channels from core modernization cycles.",
      "Provides centralized process visibility and audit logging across policy lifecycle stages.",
      "Designed as a reusable architectural pattern for other product lines.",
    ],
  },
  {
    slug: "enterprise-bpm-transformation",
    title: "Enterprise BPM Transformation",
    summary:
      "Large-scale business process automation and modernization utilizing IBM BAW workflow orchestration, IBM ODM business rules, and IBM ACE enterprise integration.",
    domain: "Banking & Financial Operations",
    technologies: [
      "IBM BAW",
      "IBM ODM",
      "IBM ACE",
      "BPMN",
      "Java",
      "DB2",
      "Enterprise Integration",
    ],
    featured: true,
    diagramPlaceholder: "/images/diagrams/enterprise-bpm-transformation.svg",
    order: 2,
    readingTime: "5 min read",
    businessContext:
      "Enterprise financial operations suffered from scattered process definitions, hardcoded business logic across legacy applications, and lack of real-time operational transparency.",
    problemStatement:
      "Business rules changes required full software release cycles, and multi-department approval processes relied heavily on manual email chains and disconnected spreadsheets.",
    architectureChallenges: [
      "Migrating active, in-flight process instances from legacy BPM engines without business interruption.",
      "Externalizing thousands of complex business eligibility and routing rules into a centralized decision engine.",
      "Maintaining high-throughput message mediation across legacy mainframes and modern service endpoints.",
    ],
    solutionApproach: [
      "Standardized enterprise business workflows on BPMN 2.0 executable processes within IBM BAW.",
      "Extracted operational decisioning and eligibility criteria into IBM Operational Decision Manager (ODM) with dynamic rule update capabilities.",
      "Engineered high-performance enterprise service bus flows using IBM App Connect Enterprise (ACE) for protocol transformation and routing.",
      "Established process performance dashboards and real-time operational metrics tracking.",
    ],
    keyResponsibilities: [
      "Architected the target BPM & Rule Management topology and multi-environment deployment strategy.",
      "Designed reusable process templates, error handling frameworks, and automated retry mechanisms.",
      "Mentored development teams on BPMN best practices, service integration design, and performance tuning.",
    ],
    businessOutcomes: [
      "Designed so business analysts can update and test operational decision rules without engineering code releases. [Confirm actual outcomes before publishing]",
      "Supports multi-level approval lifecycles with automated escalation and SLA tracking.",
      "Aims for end-to-end traceability across distributed enterprise operational processes.",
    ],
  },
  {
    slug: "ai-driven-enterprise-architecture",
    title: "AI-Driven Enterprise Architecture",
    summary:
      "Integration framework and architecture design for embedding Generative AI, Retrieval-Augmented Generation (RAG), and Model Context Protocol (MCP) into enterprise systems.",
    domain: "Enterprise AI & Software Engineering",
    technologies: [
      "Generative AI",
      "Agentic AI",
      "RAG",
      "Model Context Protocol (MCP)",
      "Python",
      "OpenSearch",
      "Vector Search",
    ],
    featured: true,
    diagramPlaceholder: "/images/diagrams/ai-driven-architecture.svg",
    order: 3,
    readingTime: "6 min read",
    businessContext:
      "An enterprise technology organization sought to leverage Large Language Models safely and effectively within internal engineering governance, architecture documentation search, and developer workflows.",
    problemStatement:
      "Generic public LLMs lacked internal enterprise context, presented data privacy risks, and could not reliably query authoritative internal architecture schemas, APIs, and guidelines.",
    architectureChallenges: [
      "Ensuring strict data isolation, role-based access control, and zero data leakage to public model providers.",
      "Building robust, accurate RAG pipelines across disparate documentation sources, codebases, and architectural diagrams.",
      "Standardizing tool connectivity for agentic models without point-to-point custom integrations.",
    ],
    solutionApproach: [
      "Architected an enterprise RAG pipeline utilizing hybrid search (dense embeddings + sparse keyword search) over indexed architecture artifacts.",
      "Adopted Model Context Protocol (MCP) servers to expose curated APIs, schema validators, and documentation repositories safely to AI agents.",
      "Engineered automated prompt evaluation frameworks, guardrails for hallucination detection, and semantic caching for cost optimization.",
      "Integrated governance mechanisms ensuring source citations and human-in-the-loop review for critical recommendations.",
    ],
    keyResponsibilities: [
      "Conceptualized and drafted the enterprise AI integration architecture blueprint and governance standards.",
      "Designed the vector indexing pipeline, embedding strategies, and chunking heuristics for structured technical documentation.",
      "Defined MCP server interfaces and security boundary controls for agentic execution environments.",
    ],
    businessOutcomes: [
      "Aims to give engineering teams contextually grounded answers from verified enterprise architecture standards. [Confirm actual outcomes before publishing]",
      "Proposes standardized AI tool integration via Model Context Protocol.",
      "Defines foundational guardrails for compliant, auditable Generative AI adoption.",
    ],
  },
  {
    slug: "data-model-validation-automation",
    title: "Data Model Validation Automation",
    summary:
      "Automated architecture governance toolchain comparing Logical Data Models against Physical Database Schemas to prevent drift, enforce standards, and ensure integrity.",
    domain: "Data Architecture & Governance",
    technologies: [
      "Python",
      "Pandas",
      "OpenPyXL",
      "Oracle DB Driver",
      "Data Modelling",
      "CI/CD Automation",
    ],
    featured: false,
    diagramPlaceholder: "/images/diagrams/data-model-validation.svg",
    order: 4,
    readingTime: "4 min read",
    businessContext:
      "During rapid enterprise release cycles, discrepancies frequently arose between architect-approved Logical Data Models (LDM) and DBA-applied Physical Database Schemas in staging and production.",
    problemStatement:
      "Manual data dictionary reviews were time-consuming and error-prone, resulting in undocumented column drift, missing foreign key constraints, and non-standard data type definitions in production.",
    architectureChallenges: [
      "Parsing diverse data dictionary formats and reconciling them against live database system catalogs.",
      "Generating clear, actionable diff reports highlighting missing tables, altered nullability, and index mismatches.",
      "Integrating validation seamlessly into automated CI/CD deployment gates.",
    ],
    solutionApproach: [
      "Developed a Python-based automated reconciliation engine utilizing Pandas and OpenPyXL for multi-sheet LDM parsing.",
      "Queried Oracle database metadata dictionaries directly to extract physical schema state including table constraints and index definitions.",
      "Produced structured comparison reports flagging structural variances, naming convention breaches, and missing primary/foreign keys.",
      "Embedded execution into deployment pipeline pre-flight checks.",
    ],
    keyResponsibilities: [
      "Designed the data comparison algorithm, attribute mapping rules, and severity classification taxonomy.",
      "Authored the Python validation utility with configurable rules engine.",
      "Integrated the verification checks into enterprise deployment standards.",
    ],
    businessOutcomes: [
      "Intended to reduce manual schema verification effort before releases. [Confirm actual outcomes before publishing]",
      "Helps detect schema drift across development, staging, and production environments.",
      "Supports consistent data naming standards and constraint integrity.",
    ],
  },
];
