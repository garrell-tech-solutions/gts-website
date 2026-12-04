# Garrell Tech Solutions Design System

Extracted from the live site (garrellts.com). This documents what the code actually does today, so it can be handed to a design tool as the source of truth for new work.

**Stack:** Next.js 15 (App Router), React 19, Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.js`), `next-themes` for dark mode, Contentlayer + Pliny for the blog.

**Brand character:** federal contractor credibility. Restrained, document-like, information-dense. Deep forest green carries authority, gold is the accent that marks emphasis, mint softens the panels. It should read closer to a capability statement than a startup landing page.

---

## 1. Color

Tokens are defined in `css/tailwind.css` under `@theme`, in OKLCH. Hex equivalents are given for design tools.

### Primary ramp (brand green)

Hue 142.9. Derived from the GTS logo green, which is pinned at `primary-800`.

| Token             | OKLCH                        | Hex                        |
| ----------------- | ---------------------------- | -------------------------- |
| `primary-50`      | `oklch(0.975 0.015 142.9)`   | `#f1faf0`                  |
| `primary-100`     | `oklch(0.95 0.035 142.9)`    | `#e1f5e0`                  |
| `primary-200`     | `oklch(0.895 0.06 142.9)`    | `#c6e7c3`                  |
| `primary-300`     | `oklch(0.815 0.085 142.9)`   | `#a3d19f`                  |
| `primary-400`     | `oklch(0.72 0.105 142.9)`    | `#7db679`                  |
| `primary-500`     | `oklch(0.61 0.12 142.9)`     | `#549551`                  |
| `primary-600`     | `oklch(0.52 0.122 142.9)`    | `#387a36`                  |
| `primary-700`     | `oklch(0.43 0.118 142.9)`    | `#1f5f1e`                  |
| **`primary-800`** | `oklch(0.3714 0.1122 142.9)` | **`#0f4e0f`** (logo green) |
| `primary-900`     | `oklch(0.28 0.09 142.9)`     | `#033304`                  |
| `primary-950`     | `oklch(0.19 0.065 142.9)`    | `#001a00`                  |

### Accents

| Token      | OKLCH                         | Hex       | Role                                                                                                      |
| ---------- | ----------------------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| `gold`     | `oklch(0.7461 0.1447 90.89)`  | `#cfa821` | CTA fills, rules, top borders, stat suffixes                                                              |
| `gold-ink` | `oklch(0.5412 0.1106 87.71)`  | `#8a6a00` | Gold as text or a rule on a light ground, where `gold` fails contrast. Dark mode switches back to `gold`. |
| `mint`     | `oklch(0.9656 0.0226 183.19)` | `#e4f9f5` | Light-mode panel and band background                                                                      |
| `paper`    | `oklch(0.9813 0.0058 153.78)` | `#f6faf7` | Light-mode page ground, a green-tinted near-white                                                         |

All are single values, not ramps. Opacity modifiers do the shading: `bg-gold/90`, `border-gold/70`.

### Neutrals

The stock Tailwind v4 gray ramp, restated in `@theme` (slate-leaning, slight blue cast):

`gray-50 #f9fafb` · `gray-100 #f3f4f6` · `gray-200 #e5e7eb` · `gray-300 #d1d5dc` · `gray-400 #99a1af` · `gray-500 #6a7282` · `gray-600 #4a5565` · `gray-700 #364153` · `gray-800 #1e2939` · `gray-900 #101828` · `gray-950 #030712`

### Semantic usage

These pairings are consistent across the site. Treat them as the rules.

| Role                                                 | Light                              | Dark                               |
| ---------------------------------------------------- | ---------------------------------- | ---------------------------------- |
| Page background                                      | `paper`                            | `gray-950`                         |
| Page text                                            | `black`                            | `white`                            |
| Heading text                                         | `gray-900`                         | `gray-100`                         |
| Body text                                            | `gray-600` or `gray-700`           | `gray-400` or `gray-300`           |
| Muted / meta / labels                                | `gray-500`                         | `gray-400`                         |
| Brand accent (headings, eyebrows, links in dense UI) | `primary-800`                      | `primary-300`                      |
| Inline link / tag                                    | `primary-500`, hover `primary-600` | `primary-500`, hover `primary-400` |
| Panel surface                                        | `mint`                             | `gray-900`                         |
| Subtle band surface                                  | `gray-50`                          | `gray-900/50`                      |
| Card surface                                         | `white`                            | `gray-950`                         |
| Site chrome (header, footer, homepage hero)          | `primary-900`                      | `primary-900` (unchanged)          |
| Hairline border                                      | `gray-200`                         | `gray-800` (cards) / `gray-700`    |
| Accent border                                        | `gold`                             | `gold` (unchanged)                 |
| Focus ring                                           | `primary-500`                      | `primary-500`                      |

Two shorthand constants appear in page code and are worth keeping:

```tsx
const PRIMARY = 'text-primary-800 dark:text-primary-300'
const PRIMARY_BORDER = 'border-primary-800/30 dark:border-primary-300/30'
```

**Note the split:** `primary-800/300` is the _display_ accent (eyebrows, stat numbers, section headings, dense-UI links). `primary-500` is the _inline link_ color inside prose and tags. They are not interchangeable.

**Dark mode** is class-based (`.dark` on `<html>`), via `@custom-variant dark (&:where(.dark, .dark *))`. Default theme is `system`. Gold does not shift between themes; mint is swapped for `gray-900` rather than darkened.

---

## 2. Typography

**Two families, both loaded through `next/font/google` in `app/layout.tsx` with `display: swap`.**

- **Source Serif 4** (`--font-source-serif`, bound to `--font-serif`): display. Every `h1` (set in the base layer), prose `h1` to `h3`, post titles in lists, stat figures, the wordmark, and the phone number in the contact block. Weight 600, with 500 italic for the gold emphasis line in the homepage hero.
- **Public Sans** (`--font-public-sans`, bound to `--font-sans`): everything else, including eyebrows, body, labels, and buttons. Weights 400, 500, 600.

No mono override, so code falls back to the Tailwind default mono stack.

The small uppercase section headings stay in Public Sans. Do not set them in the serif.

Custom line-height tokens extend the scale: `--line-height-11: 2.75rem`, `12: 3rem`, `13: 3.25rem`, `14: 3.5rem`.

### Type roles

| Role               | Classes                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| Hero H1            | `text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight`                         |
| Page H1            | `text-3xl leading-9 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14 font-extrabold tracking-tight` |
| Post title         | `text-2xl leading-8 font-bold tracking-tight`                                                          |
| Eyebrow (hero)     | `text-xs sm:text-sm font-semibold uppercase tracking-[0.25em]` + `PRIMARY`                             |
| Section heading    | `text-xs sm:text-sm font-semibold uppercase tracking-[0.2em]` + `PRIMARY`                              |
| Band label         | `text-sm sm:text-base font-semibold uppercase tracking-[0.2em]` at `primary-800/70`                    |
| Sub-heading (H3)   | `text-sm font-semibold uppercase tracking-wide text-gray-500`                                          |
| Field label (`dt`) | `text-xs font-semibold uppercase tracking-wide text-gray-500`                                          |
| Lead paragraph     | `text-lg leading-8 text-gray-600 dark:text-gray-400`                                                   |
| Hero subhead       | `text-lg sm:text-xl font-medium text-gray-600 dark:text-gray-400`                                      |
| Body               | default size, `text-gray-700 dark:text-gray-300`                                                       |
| Meta / caption     | `text-sm text-gray-500 dark:text-gray-400`                                                             |
| Disclaimer         | `text-sm italic text-gray-500 dark:text-gray-400`                                                      |

**Signature move:** headings on the marketing pages are not large. They are small, uppercase, heavily letterspaced, and brand-green, with a gold rule beneath. Size hierarchy is carried by the H1 and by whitespace, not by section headings.

---

## 3. Layout and spacing

Spacing is the stock Tailwind 4px-based scale.

**Container** (`components/SectionContainer.tsx`) wraps page content inside `<main>`:

```tsx
<div className="mx-auto max-w-3xl px-4 sm:px-6 xl:max-w-5xl xl:px-0">
```

So: 768px measure by default, 1024px from the `xl` breakpoint, where horizontal padding drops to zero. The header and footer pass `wide`, which makes the `xl` measure 1152px (`xl:max-w-6xl`) so the chrome lines up with the homepage.

**Body:** `bg-paper flex min-h-screen flex-col overflow-x-clip text-black antialiased dark:bg-gray-950 dark:text-white`. The header and footer are full-width green bars that sit outside the container. `<main>` grows to fill and keeps `pt-main-top pb-main-bottom` (2.5rem and 4rem) between content and chrome.

### Rhythm

- Header block: `py-5`
- Standard content section: `py-8`
- Section heading to content: `mb-5`
- Full-bleed band internals: `py-6`, `px-4` mobile / `sm:px-10`
- Panel padding: `p-5 sm:p-6`
- Grid gaps: `gap-3` (badge grids), `gap-4` (lists), `gap-6` / `gap-8` (major columns)

### Bleed patterns

Mobile full-bleed band that becomes an inset rounded card at `sm`:

```tsx
className = '-mx-4 px-4 py-6 sm:mx-0 sm:rounded-lg sm:px-10'
```

Wide-screen escape, used on the homepage to break past the 1024px measure and meet the 1152px chrome:

```tsx
className = 'xl:mx-[-4rem] xl:w-[calc(100%+8rem)]'
```

Full-width ground behind a section that stays inside the measure, via the `bleed` utility in `css/tailwind.css`. It paints a viewport-wide `::before` from the `--bleed-ground` variable:

```tsx
className = 'bleed [--bleed-ground:var(--color-mint)] dark:[--bleed-ground:var(--color-gray-900)]'
```

`hero-ground` sets `--bleed-ground` to green that stops 9.5rem short of the section's bottom edge, so the before/after cards sit half on green and half on the page. A page whose outer sections paint their own ground cancels the main gap with `-mt-main-top -mb-main-bottom`.

### Breakpoints

Stock Tailwind: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536. Real usage clusters at `sm` (the main mobile-to-desktop switch), `lg` (two-column splits), and `xl` (container widening and bleed).

### Radius, borders, elevation

- `rounded-sm` (4px) for buttons, form controls, and cards on the homepage and in the chrome
- `rounded-md` and `rounded-lg` remain on the inner pages (capability statement, blog cards) until they are restyled
- `rounded-sm` on focus rings
- Borders are 1px hairlines, except the `border-t-4 border-gold` accent and the `border-2` on blog cards
- Shadow is rare and deliberate. The homepage before/after cards and the lead form carry one soft, offset shadow so they lift off the ground they straddle. `shadow-lg ring-1 ring-black/5` appears on the theme dropdown. Everywhere else depth is borders and surface tint.

### Z-index

Custom tokens `--z-60`, `--z-70`, `--z-80` extend the scale. Assigned: `z-50` sticky header and theme menu, `z-60` mobile-nav scrim, `z-70` mobile-nav panel, `z-80` its close button.

---

## 4. Component patterns

Copy these shapes rather than inventing new ones.

### Section heading (gold-rule heading)

`components/SectionHeading.tsx`. It also exports the shared class constants `EYEBROW`, `BRAND_INK`, and `HAIRLINE`.

```tsx
<SectionHeading id="track-record-heading" align="center">
  Track record
</SectionHeading>
```

Renders `text-[13px] font-semibold tracking-[0.2em] uppercase` in brand green over a 48px gold hairline. `align` is `left` (default) or `center`; `as="p"` is for a label that sits above a real heading. The gold hairline under every section heading is the most repeated brand element on the site.

### Page hero

`components/PageHero.tsx`: the full-width green band that opens the capability statement and about pages. Eyebrow, gold hairline, serif `h1` in white, an optional lead line, an optional `aside` (buttons, an avatar), and optional `children` set below the title row (the capability statement's stat strip, white figures with gold suffixes on hairline cells). It cancels the main top gap so the green meets the header. The homepage has its own centered hero.

### Closing band

The last section of the homepage sits on a full-width mint ground that meets the footer:

```tsx
className =
  'bleed -mb-main-bottom [--bleed-ground:var(--color-mint)] dark:[--bleed-ground:var(--color-gray-900)]'
```

Cards on the band are white with a `HAIRLINE` border and `rounded-sm`. The older mint panel with a 4px gold top border is no longer used.

### Gold CTA button

The only filled button in the system:

```tsx
className =
  'bg-gold text-primary-900 hover:bg-gold/90 rounded-sm px-4 py-3 text-center text-sm font-semibold transition-colors duration-200'
```

Gold fill, dark green text, no border, no shadow. Wide variant uses `px-5 py-3`. Outline buttons are "Start a project" in the header (`border-gold text-gold`, filling gold on hover), shown from `xl`, and "Book a 30-min call" beside Download PDF in the capability statement's hero (`border-gold text-white`, a light gold wash on hover). Other secondary actions are plain links.

### Stat rule

`StatRule` in `components/SocialProof.tsx`: a ruled row of figures under a 2px green top rule, with hairlines between cells.

```tsx
<StatRule stats={stats} columns={4} />
```

Figures are serif, `font-semibold`, in brand green; a `+` suffix is `gold-ink` (light) or `gold` (dark). Labels are `text-sm` gray below the figure. `columns={4}` runs two across, then four at `xl`. `columns={5}` runs two across with the last full width, three over two from `sm`, then five at `xl`.

### Organization list

`OrganizationList` in `components/SocialProof.tsx` centers a 44px mark over each serif name (homepage). An organization with no logo gets the line-art building icon. The list of organizations comes from `data/capabilityStatement.ts`, so the homepage and the capability statement cannot disagree about who the company has worked for.

Icons are inline SVG, 24px viewBox, `stroke="currentColor"`, round caps and joins. No icon library. Line-art only, no fills.

### Briefing layout

The capability statement is a sidebar beside a main column from `lg`: `grid lg:grid-cols-[20rem_minmax(0,1fr)]`. The sidebar holds the company data (a white card with a 3px gold top border) and the point of contact (a mint panel). It is sticky at `top-6`, capped at the window height less 3rem, and scrolls on its own when taller, so the contact never falls below the fold. Below `lg` it stacks above the main column. The main column runs overview, past performance, competencies, differentiators, technologies. Differentiators are cards; the one that leads is filled `primary-900`.

### Ruled list

Competencies, technologies, and the principal's experience on the capability statement are lists where each item carries a top hairline:

```tsx
<li className={`border-t py-5 ${HAIRLINE}`}>
  <span className="text-primary-900 font-semibold dark:text-gray-100">{lead}</span> {body}
</li>
```

### Definition row

```tsx
<div className={`flex flex-col gap-1 border-t py-3 sm:flex-row sm:gap-6 ${HAIRLINE}`}>
  <dt className="text-xs font-semibold tracking-wide text-gray-600 uppercase sm:w-44 sm:shrink-0 dark:text-gray-400">
    {label}
  </dt>
  <dd className="text-gray-900 dark:text-gray-100">{value}</dd>
</div>
```

Stacks on mobile, becomes a 176px label column at `sm`.

### Project showcase

`components/ProjectShowcase.tsx`, used on `/projects`. A tab list of projects beside one panel per project; choosing a tab swaps the panel in place. The projects, their screenshots, and their copy live in `data/projectsData.ts`.

- **Tab:** small uppercase kind label over a serif title. The selected tab has a 2px gold left border and a white ground (`gray-900` in dark mode).
- **Panel:** a screenshot in a browser-style frame (mint title bar with the site's host name), a caption, then the kind, title, description, a gold "Visit" button, and a ruled list of highlights.
- **Screenshots** are 1440x900 WebP files in `public/static/images/projects/`. A project with more than one gets a row of toggle buttons beside the caption.
- **Linking:** `/projects#<project id>` opens the page on that project, and choosing a tab updates the address.
- Every panel is in the page's HTML and the unselected ones are `hidden`, so search engines and readers without scripts still get all of the text.

### Tag

```tsx
className =
  'text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 mr-3 text-sm font-medium uppercase'
```

Text only, no pill or background. Spaces become hyphens.

### Header

Full-width `bg-primary-900` bar in both themes, content in the wide container at `py-5`. 36px mint logo mark (`symbol.png`), wordmark in the serif at `text-xl font-semibold text-white`, hidden below `sm`. Nav links: `text-primary-200 text-[15px] font-medium hover:text-white`, in a `no-scrollbar` overflow strip capped at `max-w-40 md:max-w-80 lg:max-w-96`. Right cluster is phone, search, theme switch, the outline "Start a project" button (from `xl`), and the mobile menu. Focus outlines inside the header and footer are gold, because the default `primary-500` ring is too faint on green. Sticky nav is off (`stickyNav: false`).

### Footer

Full-width `bg-primary-900` bar. Three groups in the wide container: mark, wordmark, and `siteMetadata.summary`; the nav links; and contact links (email, phone, GitHub, LinkedIn), all `text-primary-200 text-sm`. Below a `border-white/15` hairline: the copyright line and a link to the site source.

### Mobile nav

Headless UI `Dialog`. Scrim `fixed inset-0 z-60 bg-black/25`, panel `fixed top-0 left-0 z-70 h-full w-full bg-white/95 dark:bg-gray-950/98` sliding in from the right. Links are `text-2xl font-bold tracking-widest`. Body scroll is locked while open.

### Prose

`@tailwindcss/typography` with overrides in `css/tailwind.css`:

- Links: `primary-500`, hover `primary-600` (light) / `primary-400` (dark)
- `h1`/`h2`: `font-weight: 700` with tight tracking; `h3`: 600
- Dark headings forced to `gray-100`
- Inline code: `--color-indigo-500` (see caveats)
- Footnotes: `mt-12 border-t border-gray-200 pt-8 dark:border-gray-700`
- Task-list bullets hidden

---

## 5. Motion

Minimal and functional. There is no scroll animation, parallax, or entrance choreography anywhere.

- Buttons and links: `transition-colors duration-200`
- Mobile nav: `ease-in-out duration-300` transform on enter, `ease-in duration-200` on leave, sliding `translate-x-full` to `translate-x-0` with opacity to 95%
- Theme dropdown: `ease-out duration-100` enter / `ease-in duration-75` leave, `scale-95` to `scale-100` with opacity
- `scroll-smooth` on `<html>`

Assume prefers-reduced-motion safety by keeping new motion in this range: color transitions and short scale or slide reveals only.

---

## 6. Accessibility

Established in `@layer base`:

```css
a,
button {
  outline-color: var(--color-primary-500);
}
a:focus-visible,
button:focus-visible {
  outline: 2px solid;
  border-radius: var(--radius-sm);
  outline-color: var(--color-primary-500);
}
```

Also standard in the codebase: every `<section>` carries `aria-labelledby` or `aria-label`, icon-only buttons carry `aria-label`, decorative SVGs carry `aria-hidden="true"`, and semantic `dl`/`dt`/`dd` is used for all metadata rather than divs. New work should match this.

Contrast check on the gold button: `#cfa821` on `#033304` text passes comfortably. Do not put gold text on white, it fails at body sizes. Gold is a fill and a rule color, not a text color, except as the stat suffix at 30px+.

---

## 7. Rules for new designs

**Do**

- Lead sections with a small uppercase letterspaced green heading plus a 48px gold hairline
- Close a marketing page on a full-width mint band, with white cards on it for a form or contact block
- Keep gold for a single CTA per view, plus rules and accents
- Prefer borders and surface tints over shadows; reserve a shadow for a card that straddles two grounds
- Let information density carry the page; this is a capability statement, not a splash page
- Define every color as a light/dark pair from the semantic table
- Use `dl`/`dt`/`dd` for label-value data

**Do not**

- Introduce a third typeface, or set small uppercase headings in the serif
- Add gradients, glassmorphism, or large drop shadows
- Use `gold` as text on a light background; use `gold-ink` there
- Use `primary-500` for display accents or `primary-800` for inline prose links
- Add a color ramp for gold or mint; use opacity modifiers
- Reach for an icon library; draw 24px 1.5px-stroke line icons instead

---

## 8. Known inconsistencies

Flagged so they are not copied forward as intentional:

1. **Off-brand inline code color.** `css/tailwind.css` sets prose inline code to `--color-indigo-500`, a leftover from the starter theme. It should be a brand or gray value.
2. **Dead Inter import.** `components/LayoutWrapper.tsx` imports and applies Inter, but the App Router renders through `app/layout.tsx`, which loads Public Sans and Source Serif 4. The component appears unused.
3. **Two primary conventions.** `primary-800/300` for display versus `primary-500` for links is deliberate in practice but undocumented in the token layer, so it is easy to mix up.
4. **No semantic token layer.** Everything is a raw ramp reference in utility strings. There are no `--color-surface`, `--color-border`, or `--color-text-muted` aliases, so the light/dark pairs above are conventions held by hand rather than enforced by tokens.
5. **No button primitive.** The gold CTA is duplicated inline at two call sites with slightly different padding.
6. **Unused tokens.** `primary-50`, `100`, `200`, `700`, `950` are defined but not referenced anywhere in the components reviewed.

---

## Quick reference

```
Green   #0f4e0f   primary-800, logo, display accent
Gold    #cfa821   CTA fill, rules, accents
Mint    #e4f9f5   panel surface (light)
Paper   #f6faf7   page ground (light)
Dark bg #030712   gray-950
Chrome  #033304   primary-900, header, footer, hero
Font    Source Serif 4 (display), Public Sans (text)
Measure 768px, 1024px at xl, 1152px chrome
Radius  4px buttons, controls, homepage cards
Motion  200ms color, 300ms slide
```
