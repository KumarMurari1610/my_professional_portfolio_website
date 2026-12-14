import type { Service } from "@/types";

/**
 * Eight consultancy service areas per prompt Section 5H and Architecture-Plan Section 6.
 * Note: These are defined as service areas for future engagement/consultancy scope,
 * without implying an existing registered business entity.
 */
export const services: Service[] = [
  {
    id: "enterprise-architecture-consulting",
    title: "Enterprise Architecture Consulting",
    description:
      "Strategic alignment between business objectives and technology landscapes. Defining target state architectures, capability mapping, and multi-year transformation roadmaps.",
    icon: "Layers",
    deliverables: [
      "Target Architecture Blueprint",
      "Technology Capability Map",
      "Strategic Transformation Roadmap",
    ],
    targetAudience: "Enterprise Leadership & CTO / Head of Architecture",
    order: 1,
  },
  {
    id: "solution-architecture-assessment",
    title: "Solution Architecture Assessment",
    description:
      "In-depth architectural review of existing or proposed solution designs for scalability, resilience, maintainability, and alignment with enterprise standards.",
    icon: "CheckCircle",
    deliverables: [
      "Architecture Health & Risk Assessment",
      "Gap Analysis & Remediation Strategy",
      "Architecture Trade-Off Analysis",
    ],
    targetAudience: "Engineering Leads & Product Owners",
    order: 2,
  },
  {
    id: "application-modernization",
    title: "Application Modernization",
    description:
      "Decomposing monolithic legacy applications, refactoring tightly-coupled systems into modular services, and planning incremental modernization journeys.",
    icon: "RefreshCw",
    deliverables: [
      "Monolith Decomposition Strategy",
      "Domain-Driven Design (DDD) Bounded Contexts",
      "Phased Modernization & Cutover Plan",
    ],
    targetAudience: "Application Owners & Engineering Teams",
    order: 3,
  },
  {
    id: "cloud-architecture-advisory",
    title: "Cloud Architecture Advisory",
    description:
      "Designing resilient, cost-optimized, and well-architected cloud solutions on AWS with container orchestration (EKS) and event-driven patterns (SQS/EventBridge).",
    icon: "Cloud",
    deliverables: [
      "AWS Well-Architected Framework Review",
      "Container & Serverless Topology Design",
      "High Availability & DR Architecture",
    ],
    targetAudience: "Cloud & Infrastructure Leaders",
    order: 4,
  },
  {
    id: "bpm-transformation",
    title: "BPM Transformation",
    description:
      "Modernizing complex enterprise workflows, straight-through processing (STP) optimization, and rule externalization using IBM BAW and IBM ODM.",
    icon: "Workflow",
    deliverables: [
      "Process Architecture & BPMN Orchestration",
      "Business Rules Management Topology",
      "STP Optimization Assessment",
    ],
    targetAudience: "Operations & Business Process Leaders",
    order: 5,
  },
  {
    id: "microservices-architecture",
    title: "Microservices Architecture",
    description:
      "Architecting distributed microservices using Java/Spring Boot, establishing API governance, event-driven messaging, and transactional consistency across boundaries.",
    icon: "Server",
    deliverables: [
      "Service Boundary & Contract Specifications",
      "Distributed Transaction & Saga Patterns",
      "API Gateway & Service Mesh Topology",
    ],
    targetAudience: "Backend Architects & Engineering Teams",
    order: 6,
  },
  {
    id: "ai-agentic-advisory",
    title: "AI and Agentic AI Advisory",
    description:
      "Architecting practical enterprise Generative AI integrations, Retrieval-Augmented Generation (RAG) pipelines, and Model Context Protocol (MCP) agentic workflows.",
    icon: "Brain",
    deliverables: [
      "Enterprise AI & RAG Architecture Blueprint",
      "Agentic Workflow & MCP Integration Design",
      "Data Privacy & Governance Guardrails",
    ],
    targetAudience: "Innovation Teams & Digital Transformation Leaders",
    order: 7,
  },
  {
    id: "technical-architecture-reviews",
    title: "Technical Architecture Reviews",
    description:
      "Independent peer reviews of technical designs, non-functional requirements (NFRs), security controls, data models, and integration specifications prior to build.",
    icon: "ShieldCheck",
    deliverables: [
      "NFR Compliance Scorecard",
      "Integration & Security Review Report",
      "Pre-Implementation Sign-off Recommendations",
    ],
    targetAudience: "Architecture Governance Boards & Project Teams",
    order: 8,
  },
];
