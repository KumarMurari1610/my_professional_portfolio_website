# Component Documentation

Every component in `src/components`, grouped by layer. Props are copied from the TypeScript interfaces in the source files. Domain types (`Profile`, `Project`, `Article`, ...) are defined in [`src/types/index.ts`](../src/types/index.ts).

Related: [`README.md`](../README.md) · [`Architecture-Plan.md`](../Architecture-Plan.md)

## Conventions

- **Server or client.** A component is a client component only when its file starts with `"use client"`. Four are: `Header`, `Providers`, `MobileMenu` and `ThemeToggle`. Everything else is a server component and can be used from server or client code that imports it, because none of them uses state or browser APIs.
- **Imports.** Each folder has an `index.ts` barrel. Use `@/components/ui`, `@/components/cards`, `@/components/sections`. The layout and navigation barrels (`@/components/layout`, `@/components/navigation`) exist too, although the root layout imports the files directly.
- **Layers.** Dependencies point downward: routes use sections, sections use cards, cards and sections use UI primitives.
- **No dummy actions.** Components that render a link or button hide it when the configured value is empty.
- **Styling.** Tailwind utilities with design tokens (`bg-bg-surface`, `text-text-muted`, `border-border`, `text-accent`, ...) from [`src/app/globals.css`](../src/app/globals.css). The primitives accept `className` and merge it.
- **Icons.** `lucide-react` 1.x. It does not export `Github`, `Linkedin`, `Building2`, `Layout` or `CheckCircle`. The icon maps in `SkillCategoryCard` and `ServiceCard` handle the identifiers used in the data files.

| Layer | Folder | Components |
|---|---|---|
| UI primitives | `src/components/ui` | Button, Badge, Container, Section, SectionHeading, Prose, JsonLd |
| Layout | `src/components/layout` | Header, Footer, Providers |
| Navigation | `src/components/navigation` | SkipLink, ThemeToggle, MobileMenu |
| Sections | `src/components/sections` | Hero, ExpertiseHighlights, FeaturedProjects, CertificationsPreview, LatestArticles, ContactCta, AboutOverview, ExpertiseGrid, ExperienceTimeline, PageHeader, CaseStudy, ArchitectureDiagramPlaceholder, ArticleDetail |
| Cards | `src/components/cards` | SkillCategoryCard, ExperienceItem, ProjectCard, CertificationCard, ArticleCard, ServiceCard |

---

## UI primitives (`src/components/ui`)

All are server components.

### Button and `buttonStyles`

File: [`Button.tsx`](../src/components/ui/Button.tsx)

A button with three variants and three sizes. `Button` is a `forwardRef` component. `buttonStyles` returns the same class string so that links (`next/link` or `<a>`) can look like buttons without nesting an anchor inside a `<button>`.

| Prop | Type | Default |
|---|---|---|
| `variant` | `"primary" \| "secondary" \| "ghost"` | `"primary"` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `asChild` | `false` (reserved, not supported) | none |
| `...rest` | `ButtonHTMLAttributes<HTMLButtonElement>` (includes `className`) | none |

`buttonStyles({ variant?, size?, className? })` returns a `string`.

Usage: `<Link href="/portfolio" className={buttonStyles({ variant: "primary", size: "lg" })}>…</Link>`. Used by `Hero`, `ContactCta`, `CaseStudy` and the contact page.

### Badge

File: [`Badge.tsx`](../src/components/ui/Badge.tsx)

A small pill label.

| Prop | Type | Default |
|---|---|---|
| `variant` | `"default" \| "accent" \| "success" \| "warning" \| "danger" \| "outline"` | `"default"` |
| `...rest` | `HTMLAttributes<HTMLSpanElement>` | none |

Notes: the accent variant uses `accent-hover` as its text colour to keep 4.5:1 contrast on the tinted background in both themes. `warning` is used for the Draft, Placeholder and "Placeholder entry" labels.

### Container

File: [`Container.tsx`](../src/components/ui/Container.tsx)

A centred wrapper with `max-w-7xl` and responsive horizontal padding.

| Prop | Type | Default |
|---|---|---|
| `as` | `"div" \| "section" \| "article" \| "main" \| "aside"` | `"div"` |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | none |

### Section

File: [`Section.tsx`](../src/components/ui/Section.tsx)

Vertical rhythm wrapper for page sections (`py-16 md:py-20 lg:py-24`).

| Prop | Type | Default |
|---|---|---|
| `as` | `"section" \| "div" \| "article"` | `"section"` |
| `alternate` | `boolean`. Uses the `bg-bg-surface` background instead of the page background | `false` |
| `...rest` | `HTMLAttributes<HTMLElement>` | none |

Usage notes: pass `aria-labelledby` pointing at the section heading's `id` so it is a named landmark, as the home page sections do.

### SectionHeading

File: [`SectionHeading.tsx`](../src/components/ui/SectionHeading.tsx)

An `<h2>` plus optional subtitle used at the top of content sections.

| Prop | Type | Default |
|---|---|---|
| `title` | `string` (required) | none |
| `subtitle` | `string` | none |
| `align` | `"left" \| "center"` | `"center"` |
| `...rest` | `HTMLAttributes<HTMLDivElement>` (use `id` to label the section) | none |

### Prose

File: [`Prose.tsx`](../src/components/ui/Prose.tsx)

Typographic styling for Markdown/MDX output (headings, lists, links, code, blockquotes). Tables are `display: block; overflow-x: auto`, so they scroll inside the column on narrow screens. It does not use `@tailwindcss/typography`, which is not installed.

Props: `ProseProps = HTMLAttributes<HTMLDivElement>`.

Usage: wrap `<MDXRemote source={…} />` in it, as `CaseStudy` and `ArticleDetail` do.

### JsonLd

File: [`JsonLd.tsx`](../src/components/ui/JsonLd.tsx)

Renders structured data as `<script type="application/ld+json">`. The payload goes through `serializeJsonLd()` in [`src/lib/seo.ts`](../src/lib/seo.ts), which escapes `<`, `>`, `&`, U+2028 and U+2029, so content cannot close the script tag.

| Prop | Type |
|---|---|
| `data` | `JsonLdObject` (`Record<string, unknown>`). Required |

Usage: `<JsonLd data={personJsonLd()} />` on the home page. `breadcrumbJsonLd()` and `articleJsonLd()` build the other payloads. `articleJsonLd()` returns `null` unless the article is published, so check for `null` before rendering.

---

## Layout (`src/components/layout`)

### Header

File: [`Header.tsx`](../src/components/layout/Header.tsx) · **client component**

The fixed, translucent site header with the wordmark, the desktop navigation (active page gets `aria-current="page"` and an underline), the theme toggle and the mobile hamburger that opens `MobileMenu`. It reads `usePathname()` and holds the menu open state, which is why it is a client component. Navigation items come from `primaryNav` in [`src/data/navigation.ts`](../src/data/navigation.ts).

| Prop | Type |
|---|---|
| `brandName` | `string`. Required. Pass `profile.name` from the server layout, so `profile.ts` is not bundled into client code |

### Footer

File: [`Footer.tsx`](../src/components/layout/Footer.tsx) · server component

The site footer: brand and designation, a "Quick Links" `<nav>` from `footerNav`, and a "Connect" column. It takes no props and reads `profile` directly. The Connect column renders only when at least one of email, LinkedIn or GitHub is configured, and each link only when its own value passes `getSafeEmail()` or `getSafeExternalUrl()` from [`src/lib/contact.ts`](../src/lib/contact.ts). External links use `target="_blank"` and `rel="noopener noreferrer"`.

### Providers

File: [`Providers.tsx`](../src/components/layout/Providers.tsx) · **client component**

A thin wrapper for `next-themes`' `ThemeProvider` with `attribute="data-theme"`, `defaultTheme="dark"` and `enableSystem`. It keeps the root layout a server component. Add future context providers here.

| Prop | Type |
|---|---|
| `children` | `ReactNode`. Required |

---

## Navigation (`src/components/navigation`)

### SkipLink

File: [`SkipLink.tsx`](../src/components/navigation/SkipLink.tsx) · server component

A "Skip to main content" link that is hidden until it receives keyboard focus. It targets `#main-content`, the `id` of `<main>` in the root layout. No props. Must be the first focusable element in `<body>`.

### ThemeToggle

File: [`ThemeToggle.tsx`](../src/components/navigation/ThemeToggle.tsx) · **client component**

An icon button that cycles dark, light, system, with an `aria-label` that names the next theme. It renders an empty placeholder until mounted, to avoid a hydration mismatch. It must be used inside `Providers`. No props. Used in `Header`.

### MobileMenu

File: [`MobileMenu.tsx`](../src/components/navigation/MobileMenu.tsx) · **client component**

A slide-in dialog for viewports below `lg`. Behaviour: focus moves to the Close button on open, Tab and Shift+Tab are trapped in the panel, focus returns to the trigger on close, and the menu closes on Escape, on route change and when the viewport reaches `lg`. While closed the panel is `inert`. It has `id="mobile-menu"`, which the hamburger's `aria-controls` points at.

| Prop | Type |
|---|---|
| `items` | `NavItem[]`. Required |
| `isOpen` | `boolean`. Required |
| `onClose` | `() => void`. Required |

The props interface (`MobileMenuProps`) is not exported. `Header` is its only consumer.

---

## Sections (`src/components/sections`)

Page-level blocks. All are server components, exported from [`index.ts`](../src/components/sections/index.ts).

### PageHeader

File: [`PageHeader.tsx`](../src/components/sections/PageHeader.tsx)

The page `<h1>` banner shared by the inner pages (each page has exactly one `<h1>`).

| Prop | Type |
|---|---|
| `title` | `string`. Required |
| `description` | `string` |
| `children` | `ReactNode`. Rendered below the description |

Used by `/about`, `/expertise`, `/experience`, `/portfolio`, `/certifications`, `/blog`, `/consultancy` and `/contact`.

### Hero

File: [`Hero.tsx`](../src/components/sections/Hero.tsx)

The home page hero: name, headline, designation, intro, CTAs, photo and years of experience. "Explore My Architecture Portfolio" always renders. "Download Resume" renders only when `resumePath` is non-empty. "Connect on LinkedIn" renders only when `linkedinUrl` is non-empty. Without `photoPath` it shows a labelled photo placeholder instead of an image.

| Prop | Type |
|---|---|
| `profile` | `Profile`. Required |

Note: `Hero` checks for non-empty values only, whereas the footer and contact page also validate the URL and email with `src/lib/contact.ts`. Keep `linkedinUrl` an absolute `https://` URL.

### ExpertiseHighlights

File: [`ExpertiseHighlights.tsx`](../src/components/sections/ExpertiseHighlights.tsx)

Home page block showing the skill categories in compact cards, with a link to `/expertise`.

| Prop | Type |
|---|---|
| `categories` | `SkillCategory[]`. Required |
| `yearsOfExperience` | `number \| string`. Required. Shown in the subtitle |

### FeaturedProjects

File: [`FeaturedProjects.tsx`](../src/components/sections/FeaturedProjects.tsx)

Home page block of `ProjectCard`s with a link to `/portfolio`. Renders nothing when the list is empty.

| Prop | Type |
|---|---|
| `projects` | `Project[]`. Required. The page passes `getFeaturedProjects()` |

### CertificationsPreview

File: [`CertificationsPreview.tsx`](../src/components/sections/CertificationsPreview.tsx)

Home page block of `CertificationCard`s with a link to `/certifications`. Renders nothing when the list is empty.

| Prop | Type |
|---|---|
| `certifications` | `Certification[]`. Required |

### LatestArticles

File: [`LatestArticles.tsx`](../src/components/sections/LatestArticles.tsx)

Home page block of `ArticleCard`s. It shows a dashed empty state when the list is empty, and a one-line note when any shown article is not published.

| Prop | Type |
|---|---|
| `articles` | `Article[]`. Required. The page passes `getLatestArticles()`, which returns published articles first, then drafts and placeholders |

### ContactCta

File: [`ContactCta.tsx`](../src/components/sections/ContactCta.tsx)

The enquiry block, driven by `profile.enquiryCta` and `profile.email`. Uses `buildMailto()` from `src/lib/contact.ts`.

| Prop | Type | Default |
|---|---|---|
| `profile` | `Profile`. Required | none |
| `mode` | `"link" \| "mailto"` | `"link"` |
| `mailtoSubject` | `string`. URI-encoded automatically | none |

Behaviour:

- `link` (home page): the primary button goes to `enquiryCta.href` when `enquiryCta.enabled`. A secondary "Email me" mailto button is added when a valid email is configured.
- `mailto` (used on `/consultancy` with the subject "Consultancy enquiry"): the primary button is a mailto link with `enquiryCta.buttonText`. The whole block renders nothing when `enquiryCta.enabled` is false or no valid email is configured.

### AboutOverview

File: [`AboutOverview.tsx`](../src/components/sections/AboutOverview.tsx)

The About page body: `profile.aboutParagraphs`, a years-of-experience figure and a fixed list of six focus areas (descriptions only, no employers, clients or achievements). The focus areas are defined in the file, not in `src/data`.

| Prop | Type |
|---|---|
| `profile` | `Profile`. Required |

### ExpertiseGrid

File: [`ExpertiseGrid.tsx`](../src/components/sections/ExpertiseGrid.tsx)

The Expertise page grid of full `SkillCategoryCard`s, under a visually hidden `<h2>` ("Skill categories").

| Prop | Type |
|---|---|
| `categories` | `SkillCategory[]`. Required |

### ExperienceTimeline

File: [`ExperienceTimeline.tsx`](../src/components/sections/ExperienceTimeline.tsx)

An ordered list of `ExperienceItem`s, or an empty state when there are none.

| Prop | Type |
|---|---|
| `experiences` | `Experience[]`. Required. Pass them in display order (most recent first) |

### CaseStudy

File: [`CaseStudy.tsx`](../src/components/sections/CaseStudy.tsx)

The case-study layout with the eight sections: business context, problem statement, architecture challenges, solution approach, technology stack, architecture diagram, key responsibilities, and business benefits and outcomes. It also renders an anonymization note, an "Additional architecture notes" section (the MDX body, via `MDXRemote` from `next-mdx-remote/rsc` inside `Prose`), a "Back to portfolio" link and previous/next navigation. Sections whose fields are empty are not rendered with content.

| Prop | Type |
|---|---|
| `project` | `Project`. Required |
| `previous` | `Project`. Optional, links to the previous case study |
| `next` | `Project`. Optional, links to the next case study |

The page [`src/app/portfolio/[slug]/page.tsx`](../src/app/portfolio/%5Bslug%5D/page.tsx) computes `previous` and `next` from the ordered project list.

### ArchitectureDiagramPlaceholder

File: [`ArchitectureDiagramPlaceholder.tsx`](../src/components/sections/ArchitectureDiagramPlaceholder.tsx)

A generic inline SVG with four layer names (channels, API and integration, orchestration and services, data and core systems), labelled "Illustrative placeholder only". It has `role="img"` and an accessible label, and it contains no client detail. Replace it in `CaseStudy` with a `next/image` once approved diagrams exist.

| Prop | Type |
|---|---|
| `title` | `string`. Required. Case-study title, used in the accessible label |

### ArticleDetail

File: [`ArticleDetail.tsx`](../src/components/sections/ArticleDetail.tsx)

The article layout: category, a Draft or Placeholder badge for unpublished articles, title, summary, author, a "Published" date (published only) or a "Status" of Draft or Planned, reading time, a status note for unpublished articles, the MDX body inside `Prose`, and "Back to blog" links at the top and bottom.

| Prop | Type |
|---|---|
| `article` | `Article`. Required |

Markdown pipe tables do not render (no `remark-gfm`). Use HTML tables in MDX.

---

## Cards (`src/components/cards`)

All are server components, exported from [`index.ts`](../src/components/cards/index.ts).

### SkillCategoryCard

File: [`SkillCategoryCard.tsx`](../src/components/cards/SkillCategoryCard.tsx)

One expertise category: icon, title, optional description and skill badges. The `icon` string from `skills.ts` is looked up in an `iconMap` (`Layers`, `Workflow`, `Cloud`, `Server`, `Layout` (mapped to `LayoutPanelTop`), `Network`, `Database`, `Brain`). Unknown names fall back to `Layers`.

| Prop | Type | Default |
|---|---|---|
| `category` | `SkillCategory`. Required | none |
| `compact` | `boolean`. Hides the description. Used on the home page | `false` |

### ExperienceItem

File: [`ExperienceItem.tsx`](../src/components/cards/ExperienceItem.tsx)

One timeline entry. It renders an `<li>`, so it must sit inside a list (`ExperienceTimeline` provides the `<ol>`). Shows a "Placeholder entry" badge when `isPlaceholder` is set. Responsibilities, contributions and technologies render only when non-empty. Location renders only when set.

| Prop | Type |
|---|---|
| `experience` | `Experience`. Required |

### ProjectCard

File: [`ProjectCard.tsx`](../src/components/cards/ProjectCard.tsx)

A case-study summary card. The whole card is a link to `/portfolio/<slug>` (through a stretched pseudo-element on the title link). It shows up to five technology badges and "+N more" for the rest.

| Prop | Type |
|---|---|
| `project` | `Project`. Required |

### CertificationCard

File: [`CertificationCard.tsx`](../src/components/cards/CertificationCard.tsx)

One certification. The badge image (`next/image`, fixed 56px), the year, the description, the skill badges and the "Verify credential" link are each rendered only when configured. Without a badge it shows an award icon. The verify link opens in a new tab with `rel="noopener noreferrer"`.

| Prop | Type |
|---|---|
| `certification` | `Certification`. Required. `badgeImage` must be a local path under `public/` |

### ArticleCard

File: [`ArticleCard.tsx`](../src/components/cards/ArticleCard.tsx)

An article summary card that links to `/blog/<slug>`. Draft and placeholder articles get a warning badge and never show a date.

| Prop | Type |
|---|---|
| `article` | `Article`. Required |

### ServiceCard

File: [`ServiceCard.tsx`](../src/components/cards/ServiceCard.tsx)

One consultancy service area: icon, title, description, a "Typical deliverables" list and a "Relevant for" audience line. Each optional part renders only when present. The icon map is `Layers`, `CheckCircle` (mapped to `CircleCheck`), `RefreshCw`, `Cloud`, `Workflow`, `Server`, `Brain` and `ShieldCheck`, with `Layers` as the fallback.

| Prop | Type |
|---|---|
| `service` | `Service`. Required |

---

## Adding a component

1. Put it in the layer that matches its role, and follow the dependency direction (routes, sections, cards, UI).
2. Export a `Props` interface and add the component and its type to the folder's `index.ts` barrel.
3. Keep it a server component unless it needs state, effects, event handlers or browser APIs. If it does, add `"use client"` at the top and keep it small, passing data in as props (as `Header` does with `brandName`).
4. Use design tokens, not raw colours, and keep both themes at WCAG AA contrast.
5. Add the component to this document, then run `npm run lint`, `npm run typecheck` and `npm run build`.
