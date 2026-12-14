import type { SkillCategory } from "@/types";

/**
 * Eight primary technical expertise categories per prompt Section 5C.
 * Used across the Expertise page, Home page highlights, and skills inventory.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "enterprise-architecture",
    title: "Enterprise Architecture",
    description:
      "Strategic solution design, application landscape modernization, and enterprise integration patterns for mission-critical systems.",
    icon: "Layers",
    items: [
      "Solution Architecture",
      "Application Architecture",
      "Integration Architecture",
      "Enterprise Application Modernization",
    ],
  },
  {
    id: "bpm",
    title: "Business Process Management (BPM)",
    description:
      "End-to-end business workflow orchestration, rule-driven decisions, and complex state management.",
    icon: "Workflow",
    items: [
      "IBM Business Automation Workflow (BAW)",
      "BPMN",
      "IBM ODM",
      "Workflow Orchestration",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Containerized microservices orchestration, decoupled event pipelines, and resilient cloud infrastructure.",
    icon: "Cloud",
    items: [
      "AWS",
      "Amazon EKS",
      "Amazon SQS",
      "EventBridge",
      "Docker",
      "CI/CD",
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    description:
      "Robust distributed backend services, microservices architecture, and enterprise REST APIs.",
    icon: "Server",
    items: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Modern, responsive, enterprise web applications with clean component architecture and strong type safety.",
    icon: "Layout",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
    ],
  },
  {
    id: "integration",
    title: "Enterprise Integration",
    description:
      "API gateways, enterprise service bus mediation, policy enforcement, and multi-system interoperability.",
    icon: "Network",
    items: [
      "Apigee",
      "IBM App Connect Enterprise",
      "API Management",
    ],
  },
  {
    id: "data",
    title: "Data & Storage",
    description:
      "Relational and distributed data architectures, logical-to-physical data modelling, and search indexing.",
    icon: "Database",
    items: [
      "Oracle",
      "DB2",
      "OpenSearch",
      "Data Modelling",
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Enterprise Generative AI integration, autonomous agentic workflows, contextual retrieval, and developer toolchain augmentation.",
    icon: "Brain",
    items: [
      "Generative AI",
      "Agentic AI",
      "Retrieval-Augmented Generation (RAG)",
      "Model Context Protocol (MCP)",
    ],
  },
];
