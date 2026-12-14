/**
 * Core domain types for the personal professional portfolio website.
 * These types define the schema for profile config, skills, experiences,
 * projects/case studies, certifications, articles, and consultancy services.
 */

export interface EnquiryCtaConfig {
  title?: string;
  description?: string;
  buttonText: string;
  href: string;
  enabled: boolean;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
}

export interface Profile {
  /** Full professional name */
  name: string;
  /** Professional designation/title line */
  designation: string;
  /** Hero headline */
  headline: string;
  /** Short intro paragraph for hero and summaries */
  intro: string;
  /** Extended introduction paragraphs for the About page */
  aboutParagraphs: string[];
  /** Configurable years of IT experience (e.g. 16 or "16+") */
  yearsOfExperience: number | string;
  /** Professional email (optional, empty hides email CTA) */
  email?: string;
  /** Contact phone number in international format (optional, empty hides phone row) */
  phone?: string;
  /** LinkedIn profile URL (optional, empty hides LinkedIn CTA) */
  linkedinUrl?: string;
  /** GitHub profile URL (optional) */
  githubUrl?: string;
  /** Resume file path under public/ (optional, empty hides resume download CTA) */
  resumePath?: string;
  /** Professional photograph path under public/ (optional) */
  photoPath?: string;
  /** Location or primary timezone/region (optional) */
  location?: string;
  /** Canonical site URL (fallback if NEXT_PUBLIC_SITE_URL is unset) */
  siteUrl: string;
  /** Configurable consultancy/project enquiry CTA settings */
  enquiryCta: EnquiryCtaConfig;
  /** External social profile links */
  socialLinks?: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description?: string;
  /** Lucide icon name or identifier */
  icon?: string;
  items: string[];
}

export interface Experience {
  id: string;
  organization: string;
  designation: string;
  duration: string;
  location?: string;
  projectOrDomain: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
  /** Indicates whether this entry contains placeholder data */
  isPlaceholder?: boolean;
  order?: number;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  domain: string;
  technologies: string[];
  featured?: boolean;
  diagramPlaceholder?: string;
  order?: number;
  readingTime?: string;
  /** Full narrative MDX content (when loaded from file) */
  content?: string;
  /** Structured sections for case study rendering */
  businessContext?: string;
  problemStatement?: string;
  architectureChallenges?: string[];
  solutionApproach?: string[];
  keyResponsibilities?: string[];
  businessOutcomes?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  badgeImage?: string;
  verifyUrl?: string;
  description?: string;
  skills?: string[];
  order?: number;
}

export type ArticleStatus = "published" | "draft" | "placeholder";

export interface ArticleSeo {
  title?: string;
  description?: string;
  keywords?: string[];
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  category: string;
  readingTime: string;
  status: ArticleStatus;
  tags?: string[];
  seo?: ArticleSeo;
  /** Listing order for articles without a date (lower first) */
  order?: number;
  /** Full MDX content */
  content?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  /** Lucide icon name */
  icon?: string;
  deliverables?: string[];
  targetAudience?: string;
  order?: number;
}

export interface NavItem {
  label: string;
  href: string;
  exact?: boolean;
}
