# Project: Personal Professional Portfolio Website

## 1. Role and Responsibility

Act as a **Senior Frontend Architect**, **UI/UX Designer**, and **Full-Stack Developer**.

Your responsibility is to design, develop, test, and prepare a professional, production-ready personal portfolio website. The website must represent an experienced **IT Solution Architect** and gradually evolve into an independent technology consultancy platform.

> **Note:** Do not just generate a basic portfolio template. Build a polished, modern, enterprise-grade professional website.

---

## 2. Business Objective

Create a personal professional website with the following objectives:

* Establish a strong professional identity as a **Solution Architect** and **Enterprise Architecture** professional.
* Showcase professional experience, technical expertise, architecture capabilities, and achievements.
* Present enterprise technology transformation projects through anonymized case studies.
* Publish technical articles and architecture insights.
* Improve professional visibility and networking opportunities.
* Create a foundation for future software architecture and technology consultancy services.

### Target Audiences
1. Recruiters, technology leaders, and potential employers.
2. Organizations and clients looking for technology architecture and consultancy services.

---

## 3. Technology Stack & Architecture Requirements

### Core Stack
* **Frontend:** Next.js (latest stable version)
* **Programming Language:** TypeScript
* **UI Framework:** React
* **Styling:** Tailwind CSS
* **Icons:** Lucide React
* **Content Management:** Markdown / MDX
* **Source Control:** Git
* **Repository:** GitHub
* **Hosting:** Vercel

### Architecture Requirements
* Static-first website using Next.js static generation wherever appropriate.
* Use reusable React components and follow modular frontend architecture.
* Keep components, pages, content, and configuration separate.
* Avoid unnecessary backend services.
* Do **not** introduce a database, authentication/user registration, or an administrative portal.
* Keep the application ready for future server-side capabilities.
* Use static rendering for the initial website; avoid depending on server-side features that would prevent straightforward static deployment of the initial version.

---

## 4. Website Design and Branding

### Design Theme
* **Modern Enterprise** – Dark Navy and Blue.

### Visual Guidelines
* Premium professional appearance with a dark navy background and blue accents.
* Clean typography, professional layouts, and consistent spacing.
* Subtle animations and hover effects; modern cards and content sections.
* Responsive design for desktop, tablet, and mobile.
* Light/dark theme support if it can be implemented without unnecessary complexity.
* Accessible colour contrast.
* Avoid excessive gradients, animations, and decorative effects.
* Resemble a premium technology architect's portfolio rather than a generic developer portfolio.

### Consistent Design System
Maintain consistency across:
* Typography
* Colours
* Buttons
* Navigation
* Cards
* Section spacing
* Responsive breakpoints

---

## 5. Website Structure

### A. Home Page
* **Elements to include:**
  * Professional name (keep configurable)
  * Professional photograph placeholder
  * Professional headline
  * Short professional introduction
  * Core technical expertise
  * Years of experience (configurable)
  * Featured architecture projects
  * Certifications and achievements
  * Latest technical articles
  * Contact section
* **Suggested Headline:** `"Building Enterprise-Scale Digital Solutions Through Architecture, Cloud and AI."`
* **Suggested Designation:** `"Solution Architect | Enterprise Architecture | Digital Transformation"`
* **CTA Buttons:**
  * Explore My Architecture Portfolio
  * Download Resume
  * Connect on LinkedIn

### B. About Me
Create a professional introduction highlighting:
* Approximately 16 years of IT experience (configurable)
* Solution Architecture & Enterprise application architecture experience
* Banking and insurance domain experience
* Business Process Management (BPM) & Application modernization
* Integration architecture & Cloud-native application design
* Technology leadership and cross-functional collaboration
* Interest in Generative AI and Agentic AI

> **Important:** Do not invent employment history, client names, or achievements. Use editable content placeholders wherever information is not available.

### C. Technical Expertise
Organize technical expertise into visually appealing skill categories rather than a plain text list:

* **Enterprise Architecture:** Solution Architecture, Application Architecture, Integration Architecture, Enterprise Application Modernization
* **BPM:** IBM Business Automation Workflow (BAW), BPMN, IBM ODM, Workflow Orchestration
* **Cloud and DevOps:** AWS, Amazon EKS, Amazon SQS, EventBridge, Docker, CI/CD
* **Backend Development:** Java, Spring Boot, Microservices, REST APIs
* **Frontend:** React, TypeScript, JavaScript
* **Integration:** Apigee, IBM App Connect Enterprise, API Management
* **Data:** Oracle, DB2, OpenSearch, Data Modelling
* **Artificial Intelligence:** Generative AI, Agentic AI, Retrieval-Augmented Generation (RAG), Model Context Protocol (MCP)

### D. Professional Experience
Create a professional experience timeline with configurable entries for:
* Organization
* Designation
* Duration
* Project/domain
* Responsibilities
* Major contributions
* Technologies used

> **Note:** Use placeholders for employment information that has not been provided.

### E. Architecture Portfolio
Create individual case-study pages for the following projects:

1. **Life Insurance Mid-Office Platform:** Retail and Group Life Insurance, New Business Processing, Pre-Issuance and Post-Issuance Servicing, IBM BAW workflow orchestration, React and Spring Boot, AWS integration services, Oracle database architecture, Enterprise API integration.
2. **Enterprise BPM Transformation:** BPM process automation, IBM BAW, IBM ODM, IBM ACE, Enterprise integration.
3. **AI-Driven Enterprise Architecture:** Generative AI, Agentic AI, RAG, MCP, AI-assisted software development.
4. **Data Model Validation Automation:** Logical Data Model vs. Physical Database Schema, Python, Pandas, OpenPyXL, Oracle database driver, Automated schema validation.

**Case Study Structure:**
* Business context
* Problem statement
* Architecture challenges
* Solution approach
* Technology stack
* Architecture diagram placeholder
* Key responsibilities
* Business benefits and outcomes

> **IMPORTANT:** Do not invent project metrics, financial benefits, or implementation results. Use anonymized project descriptions and illustrative architecture diagrams. Do not expose confidential client information or proprietary implementation details.

### F. Certifications and Achievements
Include configurable entries for:
* AWS Certified Solutions Architect – Associate
* IBM Insurance Insights & Solutions
* IBM Generative & Agentic AI Architect
* IBM Consulting Core Experienced

**Supported Fields:** Certification name, Issuing organization, Year, Badge image, Verification URL.  
*(Do not fabricate certification verification links.)*

### G. Technical Blog
Support Markdown/MDX-based articles with initial placeholders for:
1. *Designing Scalable Microservices Architecture*
2. *IBM BAW versus Microservices Orchestration*
3. *AWS SQS – Single Queue versus Multiple Queues*
4. *Enterprise Application Modernization*
5. *RAG and Agentic AI in Enterprise Applications*
6. *Logical versus Physical Data Model Validation*

**Article Metadata & Features:**
* Title, Summary, Author, Publication date, Category, Reading time, Article content, SEO metadata.
* Reusable blog listing and article detail page.
* Do not generate fabricated technical claims or present placeholder articles as published articles.

### H. Consultancy Services
Create a consultancy section designed for future business expansion displaying these potential service areas:
* Enterprise Architecture Consulting
* Solution Architecture Assessment
* Application Modernization
* Cloud Architecture Advisory
* BPM Transformation
* Microservices Architecture
* AI and Agentic AI Advisory
* Technical Architecture Reviews

> **Guidelines:** Clearly present these as service areas and do not imply that a registered consultancy business already exists. Include a configurable enquiry CTA without implementing a complex enquiry management backend at this stage.

### I. Contact Page
* Professional email placeholder
* LinkedIn profile URL placeholder
* Resume download
* Simple contact details & optional email-based contact action
* Keep all personal contact information configurable; do not invent email addresses or LinkedIn URLs.

---

## 6. Application Architecture and Folder Structure

Maintain a clean separation of concerns based on Next.js conventions:

```text
src/
├── app/
│   ├── page.tsx
│   ├── about/
│   ├── experience/
│   ├── expertise/
│   ├── portfolio/
│   ├── certifications/
│   ├── blog/
│   ├── consultancy/
│   └── contact/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── cards/
│   └── ui/
├── content/
│   ├── projects/
│   ├── articles/
│   ├── experience/
│   └── certifications/
├── data/
│   ├── profile.ts
│   ├── skills.ts
│   ├── navigation.ts
│   └── projects.ts
├── lib/
│   ├── content.ts
│   ├── seo.ts
│   └── utils.ts
└── styles/
public/
└── images/
    ├── certifications/
    ├── resume/
    └── diagrams/
```

---

## 7. Non-Functional Requirements

* **Performance:** Optimize images, minimize unnecessary JavaScript, use appropriate code splitting, avoid unnecessary dependencies, and optimize page loading performance.
* **SEO:** Page-specific metadata, Open Graph metadata, `sitemap.xml`, `robots.txt`, canonical URLs, and structured data where appropriate.
* **Security:** No hardcoded credentials or API keys, no unnecessary third-party scripts, updated dependencies, and secure frontend development practices.
* **Accessibility:** Semantic HTML, keyboard navigation, appropriate ARIA attributes, accessible forms/navigation, and responsive layouts.
* **Quality:** TypeScript strict mode, reusable components, consistent naming conventions, ESLint, production build validation, no broken navigation links, and no console errors.

---

## 8. Deployment (Vercel)

Prepare the application for deployment on Vercel, including:
* GitHub repository readiness and production build configuration.
* Environment variable template (if required).
* Deployment documentation, custom domain configuration guidance, HTTPS configuration, and basic troubleshooting instructions.
* Must work without any database or backend dependency.

---

## 9. Future Extensibility

Design the application so future features can be introduced without major architectural restructuring (do **not** implement now):
* Dynamic blog CMS
* Consultancy enquiry management & appointment scheduling
* Client login/portal & document repository
* Architecture assessment tools & AI-powered architecture advisory
* Spring Boot backend services, PostgreSQL database, and AI/RAG integration

---

## 10. Development Execution Sequence

1. **Step 1:** Analyze the requirements and prepare the detailed frontend architecture.
2. **Step 2:** Create the Next.js project and configure TypeScript, Tailwind CSS, and required dependencies.
3. **Step 3:** Implement the design system, global layout, navigation, and reusable components.
4. **Step 4:** Develop all website pages and sections.
5. **Step 5:** Implement Markdown/MDX-based blog content support.
6. **Step 6:** Add sample anonymized architecture case studies.
7. **Step 7:** Implement SEO, accessibility, and responsive design.
8. **Step 8:** Execute linting, type checks, and production build.
9. **Step 9:** Resolve all identified build errors and functional defects.
10. **Step 10:** Prepare deployment documentation for Vercel.

---

## 11. Deliverables

* Complete working Next.js source code
* `README.md`
* `Architecture-Plan.md`
* `Implementation-Plan.md`
* `Deployment-Guide.md`
* Component documentation
* Sample editable profile content
* Sample anonymized case studies
* Sample MDX blog article
* Environment configuration template (if required)

---

## 12. Important Instructions

* Do not stop after generating a design or project structure; implement the complete initial website.
* Do not introduce unnecessary backend complexity or dummy functionality for buttons and navigation.
* Clearly identify placeholders requiring personal information.
* Use professional and realistic content while keeping the website extensible for future consultancy services.
* Do not overwrite existing project files without inspecting them first.
* Explain architectural decisions before making major deviations from the requested technology stack.
* Maintain a progress checklist and update it as implementation progresses.
* Start by analyzing the requirements, proposing the architecture and folder structure, and then proceed with implementation.
* The final result must be a fully functional, responsive, statically deployable professional website.