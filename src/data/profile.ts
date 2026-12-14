import type { Profile } from "@/types";

/**
 * Professional profile configuration.
 * All personal fields (email, linkedinUrl, resumePath, photoPath) are marked
 * clearly as placeholders and are optional. Empty or omitted values will cause
 * UI components to gracefully hide corresponding action buttons and links.
 */
export const profile: Profile = {
  name: "Kumar Murari",
  designation: "Solution Architect | Enterprise Architecture | Digital Transformation",
  headline: "Building Enterprise-Scale Digital Solutions Through Architecture, Cloud and AI.",
  intro:
    "Senior IT Solution Architect with ~16 years of experience driving enterprise application modernization, complex workflow orchestration, cloud-native integration, and AI-enabled architecture across banking, insurance, and financial services.",
  aboutParagraphs: [
    "With approximately 16 years of IT experience, I specialize in Solution Architecture and Enterprise Application Architecture, helping large enterprises modernize mission-critical systems and build scalable digital platforms.",
    "My domain expertise spans banking and insurance, where I have led end-to-end architecture for retail and group life insurance platforms, new business processing, underwriting automation, pre-issuance and post-issuance servicing.",
    "I have deep technical proficiency in Business Process Management (BPM) with IBM Business Automation Workflow (BAW), IBM Operational Decision Manager (ODM), integration architecture with Apigee and IBM ACE, and cloud-native application design across AWS services including EKS, SQS, and EventBridge.",
    "Beyond traditional enterprise architecture, I actively architect Generative AI and Agentic AI solutions—leveraging Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP) to drive intelligent workflow automation and AI-assisted enterprise development.",
    "I focus on technology leadership, cross-functional engineering governance, and pragmatic architectural decision-making that aligns technical capability with long-term business strategy.",
  ],
  yearsOfExperience: 16,
  // Placeholders: leave empty or replace with real contact information when available
  email: "murari.kuma4@gmail.com", // e.g. "architect@example.com"
  phone: "+91 86528 22131", // international format
  linkedinUrl: "https://www.linkedin.com/in/kumar-murari-29a80921", // must include https://
  githubUrl: "", // e.g. "https://github.com/your-username"
  resumePath: "/images/resume/resume.pdf", // e.g. "/images/resume/resume.pdf"
  photoPath: "/images/Pics_Murari_Casul.jpg", // e.g. "/images/profile.jpg"
  location: "India",
  siteUrl: "https://kumarmurari.com",
  enquiryCta: {
    title: "Explore Architecture & Advisory Engagements",
    description:
      "Available for strategic solution architecture assessments, enterprise modernization roadmaps, and technical architecture advisory.",
    buttonText: "Initiate Conversation",
    href: "/contact",
    enabled: true,
  },
  socialLinks: [
    {
      platform: "LinkedIn",
      label: "Connect on LinkedIn",
      href: "", // Set URL when available
    },
    {
      platform: "GitHub",
      label: "Explore GitHub",
      href: "", // Set URL when available
    },
  ],
};
