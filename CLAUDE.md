# CLAUDE.md — Studio Boilerplate

## Architecture Overview

This is an Astro 5 hybrid-mode web studio boilerplate for Russian clients.

**Key directories:**
- `src/pages/` — Astro file-based routing. All API routes are in `src/pages/api/`.
- `src/components/` — Reusable components. `layout/` for layouts, `sections/` for page sections, `marketing/` for conversion modules, `ui/` for shadcn/ui components.
- `src/lib/` — Server-side utilities: auth, db, telegram, plausible, features.
- `src/styles/` — `tokens.css` (design system), `base.css` (global styles).
- `site.config.ts` — **Single source of truth** for all site configuration.
- `drizzle/schema.ts` — Database schema (Turso/libsql via Drizzle ORM).
- `keystatic.config.ts` — CMS collections and singletons.

**Stack:**
- Framework: Astro 5, output: `hybrid`
- Styling: Tailwind CSS v4 with `@theme` directive
- Auth: Better Auth (email+password)
- Database: Turso (libsql) + Drizzle ORM
- CMS: Keystatic (git-based, `/keystatic`)
- Analytics: Plausible
- Icons: lucide-astro
- Fonts: Fontshare CDN (Satoshi + Cabinet Grotesk)

---

## The Golden Rules

1. **No hardcoded colors.** Always use CSS variables from `tokens.css` (`var(--color-primary)`, `var(--color-surface)`, etc.). Never write hex codes or rgb() values directly in component styles.

2. **No px font sizes.** Use type scale variables only: `var(--text-xs)` through `var(--text-hero)`. Never write `font-size: 16px` or `font-size: 1rem` directly.

3. **No inline styles.** Never use `style="..."` attributes for anything beyond dynamic values (e.g. countdown target date). All styling belongs in `<style>` blocks or `tokens.css`.

4. **No new packages without checking.** Before `npm install anything`, check if an equivalent already exists in the canonical list below. Install with `--legacy-peer-deps`.

5. **Always check `isEnabled()` before rendering marketing components.** All components in `src/components/marketing/` must guard their render with `if (!isEnabled('featureKey')) return;` at the top of the frontmatter.

6. **No `localStorage` in server-side code.** `localStorage` and `sessionStorage` are browser-only. Never access them in Astro frontmatter (server-side). Use cookies or request headers instead.

7. **No API keys in code.** All secrets go in `.env` (and `.env.example` for documentation). Access via `import.meta.env.KEY`. Never commit actual tokens.

8. **No duplicate components.** Before creating a new component, search `src/components/` for an existing one. Extend existing components with props rather than copying.

---

## Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Astro components | PascalCase | `HeroSection.astro` |
| Pages | kebab-case or `[slug].astro` | `about.astro`, `[slug].astro` |
| TypeScript files | camelCase | `auth.ts`, `features.ts` |
| CSS variables | `--kebab-case` | `--color-primary` |
| Feature flags | camelCase key in `SiteConfig['features']` | `plausibleAnalytics` |
| DB tables | snake_case | `form_submissions` |

---

## How to Add a New Page

1. Create `src/pages/your-page.astro`
2. Import and use `BaseLayout` (or `AdminLayout` for protected pages)
3. Add to Header navigation array in `Header.astro` if needed
4. Add to Footer navigation if appropriate
5. The page is automatically included in sitemap via `@astrojs/sitemap`

```astro
---
import BaseLayout from '../components/layout/BaseLayout.astro';
---

<BaseLayout title="Page Title" description="SEO description">
  <!-- content -->
</BaseLayout>
```

---

## How to Add a New Section Component

1. Create `src/components/sections/MySection.astro`
2. Define a typed `Props` interface in the frontmatter
3. Use only CSS variables for styling — no hardcoded values
4. Export as default (Astro handles this automatically)
5. Import and use in any page

```astro
---
interface Props {
  heading: string;
  items: { title: string; desc: string }[];
}

const { heading, items } = Astro.props;
---

<section class="my-section">
  <div class="container">
    <h2>{heading}</h2>
    <!-- ... -->
  </div>
</section>
```

---

## How to Add a New Feature Flag

1. Add the key to the `features` object in `SiteConfig` interface (`site.config.ts`)
2. Set a default value in the `siteConfig` export (default `false`)
3. Use `isEnabled('myFeature')` in any component to gate rendering
4. Document it in the modules page (`src/pages/admin/modules.astro`)

---

## Canonical Package List

Use these packages. Do NOT substitute with alternatives.

| Purpose | Canonical | Do NOT use |
|---------|-----------|------------|
| Auth | `better-auth` | lucia, next-auth, clerk |
| Database | `turso` + `drizzle-orm` | prisma, postgres.js, mongoose |
| CSS framework | `tailwindcss` v4 | styled-components, emotion, CSS modules |
| UI components | `shadcn/ui` (copied to `src/components/ui/`) | material-ui, chakra-ui, mantine |
| Icons | `lucide-astro` | heroicons, fontawesome |
| CMS | `keystatic` | sanity, contentful, strapi |
| Analytics | `plausible` | google-analytics (use only if enabled) |
| Fonts | Fontshare CDN (link tag) | Google Fonts, local font files |
| HTTP client | native `fetch` | axios, ky, got |
| Validation | native Zod (if needed) | joi, yup |
| Date | native `Intl.DateTimeFormat` | moment, dayjs, date-fns |

---

## Environment Variables

See `.env.example` for all required variables. Copy to `.env` and fill in values.

Required for core functionality:
- `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` — contact form notifications
- `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN` — database
- `BETTER_AUTH_SECRET` — session signing

Optional (enable feature in `site.config.ts` first):
- `PLAUSIBLE_API_KEY` + `PLAUSIBLE_SITE_ID`
- `YANDEX_METRIKA_ID`
- `GOOGLE_ANALYTICS_ID`

---

## Scripts

```bash
npm run dev          # Start dev server on :4321
npm run build        # Production build
npm run preview      # Preview production build
npm run typecheck    # TypeScript type check (0 errors required)
npm run db:generate  # Generate Drizzle migrations
npm run db:migrate   # Run pending migrations
npm run db:studio    # Open Drizzle Studio
```
