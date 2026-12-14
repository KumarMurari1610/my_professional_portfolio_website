# Architecture Plan — Personal Professional Portfolio Website

Source requirements: [`personal_professional_portfolio_website_prompt.md`](personal_professional_portfolio_website_prompt.md)

Status: implemented. Where the final implementation differs from the original plan, the text below describes the implemented state, and section 12 lists the deviations and the reasons. Related: [`README.md`](README.md) · [`Deployment-Guide.md`](Deployment-Guide.md) · [`docs/Components.md`](docs/Components.md) · [`Implementation-Plan.md`](Implementation-Plan.md)

## 1. Goal and Scope

A statically generated, enterprise-grade portfolio for an IT Solution Architect. It will grow into a technology consultancy site later. The first version has no database, authentication, admin portal or custom backend. It deploys to Vercel from GitHub.

Non-goals for this version: CMS, enquiry backend, scheduling, client portal, AI advisory, Spring Boot/PostgreSQL. The architecture must allow these later without restructuring. None of them are implemented now.

## 2. Confirmed Design Decisions

| Topic | Decision | Reason |
|---|---|---|
| Framework | Next.js latest stable, App Router, TypeScript strict | Required by the prompt. The App Router supports SSG and later server features. |
| Rendering | Fully static (SSG). Dynamic routes use `generateStaticParams`. No runtime server features. The Next.js 16 template flags `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`. | Straightforward static deployment on Vercel. |
| Styling | Tailwind CSS with theme tokens as CSS variables | Consistent design system, and the light/dark toggle becomes simple. |
| Icons | Lucide React | Required by the prompt. |
| MDX | `next-mdx-remote` (RSC) and `gray-matter`, with files read from disk at build time | Works with a typed content layer. Content stays separate from routes. |
| Theme | Dark navy default, light/dark toggle via `next-themes` | Approved. Small dependency. |
| Contact | `mailto:` action and configured details only. No form backend. | No backend at this stage. |
| Resume | Path under `public/images/resume/`, set in `profile.resumePath`. The Download CTA is hidden until a path is configured. The owner has since added `resume.pdf` and set the path. | No dummy buttons. |
| Truthfulness | All unknown personal data is a clearly marked placeholder. Optional fields (email, LinkedIn, verify URL, badge) hide their UI when empty. | The prompt forbids inventing history, metrics, emails or links. |

## 3. Layered Architecture

Dependencies point downward only.

1. **Routes** (`src/app/**`). Thin pages that compose sections and call `lib/content.ts`, `data/*` and `lib/seo.ts`.
2. **Sections** (`components/sections`). Page-level blocks such as Hero, ExpertiseGrid, ExperienceTimeline, FeaturedProjects and ContactBlock.
3. **Cards** (`components/cards`). ProjectCard, ArticleCard, CertificationCard, SkillCategoryCard, ServiceCard and ExperienceItem.
4. **UI primitives** (`components/ui`). Button, Badge, Container, Section, SectionHeading, Prose and JsonLd.
5. **Layout and navigation** (`components/layout`, `components/navigation`). Header, Footer and Providers (layout), and SkipLink, ThemeToggle and MobileMenu (navigation).
6. **Data layer.** `src/data/*.ts` holds typed, editable structured config. `src/content/**` holds narrative content with frontmatter (`.md` or `.mdx`). `lib/content.ts` is the only module that reads content files.
7. **Cross-cutting.** `lib/seo.ts` (metadata, JSON-LD, canonical URLs), `lib/contact.ts` (safe mailto and external URL helpers), `lib/utils.ts`, and `app/globals.css` for global CSS and tokens (the `src/styles/` folder is empty).

Extensibility seam: components consume typed objects (`Article`, `Project`, `Experience`, `Certification`) returned by `lib/content.ts`. A later CMS or Spring Boot API replaces only the internals of that module.

## 4. Route Map

| Route | Purpose | Data source |
|---|---|---|
| `/` | Hero, expertise highlights, featured projects, certifications, latest articles, contact CTA | `data/profile`, `data/skills`, content layer |
| `/about` | Professional introduction with configurable years of experience | `data/profile` |
| `/expertise` | Eight categorized skill groups | `data/skills` |
| `/experience` | Timeline with placeholder entries | `content/experience` |
| `/portfolio` | Project listing | `data/projects` and `content/projects` |
| `/portfolio/[slug]` | Case study, with the 8-part structure from the prompt | Structured fields in `data/projects`, plus an optional `content/projects/<slug>.mdx` body |
| `/certifications` | Configurable cards with optional badge and verify URL | `content/certifications` |
| `/blog` | Reusable listing | `content/articles` |
| `/blog/[slug]` | Reusable article detail | `content/articles/*.mdx` |
| `/consultancy` | Eight service areas and a configurable enquiry CTA | `data/profile` and `data/services` |
| `/contact` | Email, LinkedIn and resume details from config, plus an optional mailto action | `data/profile` |
| `/sitemap.xml`, `/robots.txt` | SEO | `app/sitemap.ts`, `app/robots.ts` |
| `/opengraph-image` | Default Open Graph image (1200x630 PNG) | `app/opengraph-image.tsx`, from `data/profile` |
| `not-found` | Branded 404 | `app/not-found.tsx` |

## 5. Content Model (typed)

- **Profile:** name, designation, headline, intro, yearsOfExperience, email?, linkedinUrl?, resumePath?, photoPath?, siteUrl, enquiry CTA config.
- **Skill category:** id, title, icon, items[].
- **Experience:** organization, designation, duration, projectOrDomain, responsibilities[], contributions[], technologies[]. Placeholder flag.
- **Project (case study):** slug, title, summary, domain, technologies[], featured, diagram placeholder, businessContext, problemStatement, architectureChallenges[], solutionApproach[], keyResponsibilities[] and businessOutcomes[], all held in `data/projects.ts`. The optional MDX body adds "Additional architecture notes". Outcomes are qualitative, with no invented metrics.
- **Certification:** name, issuer, year?, badgeImage?, verifyUrl?. The four named certifications are included, with no fabricated links.
- **Article:** title, summary, author, date, category, readingTime (computed when omitted), tags, seo, order and `status` (`published`, `draft` or `placeholder`). Placeholder and draft articles must be labelled as such, are `noindex`, are left out of the sitemap, and are never presented as published.
- **Service:** title, description. These are described as service areas only, with no implication of a registered business.

## 6. Folder Structure

Follows the prompt, with these additions: `src/types/` for shared interfaces, `app/sitemap.ts`, `app/robots.ts`, `app/not-found.tsx`, `app/opengraph-image.tsx`, `lib/contact.ts`, `docs/Components.md` and `.env.example`.

```text
src/
  app/        (routes listed above, plus layout.tsx, globals.css, sitemap.ts, robots.ts, not-found.tsx, opengraph-image.tsx)
  components/ layout/ navigation/ sections/ cards/ ui/
  content/    projects/ articles/ experience/ certifications/
  data/       profile.ts skills.ts services.ts navigation.ts projects.ts index.ts
  lib/        content.ts seo.ts contact.ts utils.ts
  types/      index.ts
  styles/     (empty)
public/images/ certifications/ resume/ diagrams/
docs/         Components.md
```

## 7. Design System

- Tokens as CSS variables mapped into the Tailwind theme: navy background and surface, blue accent, text and muted text, border and focus ring. Both themes keep accessible contrast. Dark tokens are on `:root`, light tokens on `[data-theme="light"]`, and an `@theme inline` block maps them to Tailwind colours in `src/app/globals.css`.
- One type scale, one spacing rhythm for sections (`Section` and `Container`), and one set of breakpoints.
- Variants for Button (primary, secondary, ghost). There is no generic Card primitive: the card components in `components/cards` share a consistent border, surface and hover treatment instead.
- Motion is limited to subtle hover and fade effects, and honours `prefers-reduced-motion`.
- The design avoids heavy gradients and decorative effects.

## 8. Non-Functional Strategy

- **Performance:** `next/image`, server components by default, and client components only where state or browser APIs are needed (`Header`, `Providers`, `MobileMenu` and `ThemeToggle`). Few dependencies, `next/font` for fonts, and no third-party scripts.
- **SEO:** per-page metadata through `buildMetadata()`, Open Graph, canonical URLs, sitemap and robots, and JSON-LD (Person on the home page, BreadcrumbList on case studies, and Article plus BreadcrumbList for published articles only).
- **Accessibility:** semantic landmarks, skip link, keyboard-operable navigation and menu, ARIA where needed, visible focus, and heading hierarchy.
- **Security:** no secrets in the repo, `.env.example` only if needed, no unnecessary scripts, and external links use `rel="noopener noreferrer"`.
- **Quality gates:** `npm run typecheck` (`next typegen && tsc --noEmit`, strict), `npm run lint` (`eslint .`) and `npm run build` must pass. A link check confirms no broken navigation.

## 9. Deployment

Static build on Vercel from GitHub, with no required environment variables (`NEXT_PUBLIC_SITE_URL` is optional and falls back to `profile.siteUrl`). [`Deployment-Guide.md`](Deployment-Guide.md) covers GitHub setup, Vercel import, custom domain, HTTPS and troubleshooting.

## 10. Future Extensibility Map (design only, not implemented)

| Future feature | Seam that allows it |
|---|---|
| Dynamic blog CMS | Replace the internals of `lib/content.ts`. Add ISR or revalidation. |
| Enquiry and scheduling | The enquiry CTA config can point to a route handler later. |
| Client portal and auth | New route group (for example `app/(portal)`). Public pages are unaffected. |
| Spring Boot, PostgreSQL, RAG | A typed API client in `lib/` and server components or route handlers. |
| AI architecture advisory | A new route group, plus the consultancy section as the entry point. |

## 11. Risks and Open Items

- Next.js and Tailwind "latest stable" versions were resolved at project creation (Next.js 16.5.1, Tailwind CSS 4.3.3). Tailwind 4 is configured in CSS, so there is no `tailwind.config.*`.
- The photo, GitHub URL, employment history, certification years, badges and verify URLs, and architecture diagrams are still placeholders. The owner supplies them (see the checklist in [`README.md`](README.md#placeholder-checklist-replace-before-publishing)). The email, LinkedIn URL and resume path have been set by the owner.
- Reading time is computed from the content. Article dates for placeholder articles are not shown as published dates.

## 12. Deviations and Decisions

Decisions taken during implementation that differ from, or add detail to, the plan above.

| Topic | Plan | Implemented | Reason |
|---|---|---|---|
| MDX and case-study content | The MDX body of each case study holds all eight sections | The structured sections live in `data/projects.ts`. `content/projects/<slug>.mdx` is optional and holds a short body, shown as "Additional architecture notes". `getProjects()` and `getProjectBySlug()` merge the two by slug | Typed fields keep the eight-part layout consistent, and listing cards and home highlights need the metadata without parsing MDX |
| MDX rendering | `next-mdx-remote` (RSC) | `MDXRemote` from `next-mdx-remote/rsc` inside `Prose`, with no MDX plugins. `remark-gfm` is not installed | Fewer dependencies. Markdown pipe tables do not render, so articles use HTML `<table>` |
| Services config | A services config in `data/` | `src/data/services.ts`, read through `getServices()` in `lib/content.ts` | Same as planned, with its own file |
| Article status | `draft` or `placeholder` | `published`, `draft` or `placeholder`. A missing or unknown value falls back to `placeholder`. Listing order is status, then date, then `order`, then title | A published state is needed for the sitemap and Article JSON-LD. The fallback means nothing is published by accident |
| Content folder files | `.mdx` | Experience and certifications are `.md`. Projects and articles are `.mdx`. `lib/content.ts` accepts both | Plain Markdown is enough for frontmatter-only entries |
| Folder for global CSS | `src/styles/` | Tokens and the Tailwind theme are in `src/app/globals.css`. `src/styles/` exists but is empty | Tailwind 4 loads CSS from the app entry, and a single file is the one source of truth |
| ThemeToggle placement | In the UI primitives layer | `components/navigation/ThemeToggle.tsx`, with `Providers` in `components/layout` | Both depend on `next-themes` and belong with the navigation and layout shell |
| Client components | Theme toggle and mobile menu only | `Header`, `Providers`, `MobileMenu` and `ThemeToggle`. `Header` takes `brandName` as a prop so `profile.ts` is not bundled into client code | `Header` needs `usePathname` and the menu state, and `Providers` wraps `next-themes` |
| Card primitive | Card variants (default and interactive) | No generic Card. Dedicated card components share the same styling | Each card has distinct content, so a generic primitive added no value |
| ContactBlock | A `ContactBlock` section | `ContactCta` with `mode` (`link` or `mailto`) and `mailtoSubject`. The contact page renders its own detail rows and actions | One CTA serves the home page and the consultancy page without a link back to `/contact` from the page that is already the destination |
| Contact helper | Not planned | `src/lib/contact.ts`: `getSafeEmail()`, `buildMailto()` and `getSafeExternalUrl()` | Rejects unsafe or scheme-less values, so a bad config value hides the element instead of rendering a broken or unsafe link |
| Not-found page | `app/not-found.tsx` | Implemented as planned. Unknown dynamic slugs call `notFound()`. Under Cache Components the first request to a never-seen slug can return HTTP 200 with the 404 UI and `noindex`, and later requests return 404 | Documented Next.js behaviour. A Proxy slug check was evaluated and rejected, because it needs a hand-maintained slug list that goes stale as content changes |
| Open Graph image | Not detailed | `src/app/opengraph-image.tsx` (`ImageResponse`, 1200x630) generated from `profile.name` and `designation`. `buildMetadata()` also sets the default image explicitly, because pages that define their own `openGraph` or `twitter` replace the file-based image | No binary asset to maintain, and every page carries `og:image` |
| Site URL | `NEXT_PUBLIC_SITE_URL`, falling back to config | `getSiteUrl()` validates the value (http or https only), falls back to `profile.siteUrl`, then to `http://localhost:3000` | A typo cannot break the build |
| JSON-LD | Person (home) and Article | Person, BreadcrumbList on case studies, and Article plus BreadcrumbList for published articles only. No Organization or ProfessionalService type | The consultancy is not a registered business |
| Resume | Placeholder path, CTA hidden until set | Owner added `public/images/resume/resume.pdf` and set `profile.resumePath`, so the resume CTAs now show | Behaves as designed |
| `socialLinks` | Not planned | The `Profile.socialLinks` field exists in the type and in `profile.ts`, but no component renders it. The footer, hero and contact page use `linkedinUrl` and `githubUrl` | Left in place. Use `linkedinUrl` and `githubUrl`, or remove the field |
| Icons | Lucide React | `lucide-react` 1.x does not export `Github`, `Linkedin`, `Building2`, `Layout` or `CheckCircle`. The icon maps in `SkillCategoryCard` and `ServiceCard` map them to exported icons, and external links use `ExternalLink` with text labels | Verified against the installed package |
| Heading structure | Heading hierarchy | Visually hidden `<h2>` elements label list sections on `/expertise`, `/consultancy`, `/portfolio`, `/blog` and `/certifications`, so no heading level is skipped | Found during the accessibility pass |
| Colour tokens | Accessible contrast | Several tokens were adjusted to meet WCAG AA (dark `--accent-fg`, dark `--accent-hover`, dark `--danger`, and the three light status colours). `--border` stays decorative (below 3:1) on purpose | Computed contrast ratios, see [`Implementation-Plan.md`](Implementation-Plan.md) sub-task 8 |
| Theme default | Dark default with a toggle | The toggle cycles dark, light and system. A first visit is dark regardless of the OS preference (`defaultTheme="dark"`) | As approved. `enableSystem` is available through the toggle |
| Lint and typecheck scripts | `tsc --noEmit` and ESLint | `lint` is `eslint .` (Next 16 has no `next lint`). `typecheck` is `next typegen && tsc --noEmit`, because `LayoutProps` and `PageProps` types are generated | Plain `tsc` fails on a clean checkout |
| ESLint | Latest stable | `eslint` 10 with `eslint-config-next` 16.5.1. `npm install` prints an upstream peer-range warning that does not affect lint, typecheck or build | Not fixable without downgrading ESLint to 9, so it is documented |
| Boilerplate | n/a | The create-next-app SVGs in `public/` (`file`, `globe`, `next`, `vercel`, `window`) were removed, since no code referenced them. The `.gitkeep` in `public/images/resume` was removed because the folder now has a file | Housekeeping in sub-task 10 |
| Documentation | README, Deployment-Guide, component docs | [`README.md`](README.md), [`Deployment-Guide.md`](Deployment-Guide.md) and [`docs/Components.md`](docs/Components.md) | Component docs live in `docs/` to keep the root tidy |
