# RemoteRecruit — Developer Guide

A modern, fully responsive marketing & auth front-end for the **RemoteRecruit** platform — a fee-free global remote job board. Built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Project Structure](#project-structure)
3. [Getting Started](#getting-started)
4. [Available Scripts](#available-scripts)
5. [Design System](#design-system)
6. [Routing](#routing)
7. [Component Reference](#component-reference)
8. [Pages](#pages)
9. [Data Layer](#data-layer)
10. [Animation System](#animation-system)
11. [Assets](#assets)
12. [Adding New Features](#adding-new-features)
13. [Build & Deployment](#build--deployment)

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI library |
| [TypeScript](https://www.typescriptlang.org) | 6 | Type safety |
| [Vite](https://vite.dev) | 8 | Dev server & bundler |
| [Tailwind CSS](https://tailwindcss.com) | 3.4 | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | 12 | Animations |
| [Lucide React](https://lucide.dev) | 1.20 | Icon library |
| [React Router DOM](https://reactrouter.com) | 7 | Client-side routing |
| [@fontsource/poppins](https://fontsource.org/fonts/poppins) | 5 | Self-hosted Poppins font |

---

## Project Structure

```
remoterecruit/
├── public/
│   ├── logo.svg                  # Navbar / auth page logo
│   └── hero-background.svg       # Full-bleed hero SVG backdrop
│
├── src/
│   ├── main.tsx                  # React root — mounts <App />
│   ├── App.tsx                   # BrowserRouter + route definitions
│   ├── App.css                   # (empty — all styles via Tailwind)
│   ├── index.css                 # Tailwind directives + base layer
│   ├── vite-env.d.ts             # Vite ambient types
│   │
│   ├── pages/
│   │   ├── SignIn.tsx            # /sign-in — split-panel login page
│   │   └── SignUp.tsx            # /sign-up — split-panel registration page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # Fixed top nav with scroll shrink effect
│   │   │   └── Footer.tsx        # Full-bleed footer with social links
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # Full-bleed hero header
│   │   │   ├── FeatureGlobalReach.tsx  # "Global Reach" feature section
│   │   │   ├── FeatureFeeFree.tsx      # "Fee-Free" feature section
│   │   │   ├── FeatureShowcase.tsx     # App showcase feature section
│   │   │   ├── HelpCta.tsx       # Mid-page CTA with dashboard screenshot
│   │   │   ├── CommonQuestions.tsx     # FAQ accordion section
│   │   │   └── Pricing.tsx       # Pricing card grid section
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx        # Reusable button (primary / outline / outline-white)
│   │   │   ├── EyebrowPill.tsx   # Section label pill badge
│   │   │   ├── PricingCard.tsx   # Individual pricing tier card
│   │   │   ├── FaqItem.tsx       # Collapsible FAQ row
│   │   │   ├── SocialIcon.tsx    # Circular social media icon link
│   │   │   └── ScrollToTopButton.tsx  # Sticky scroll-to-top FAB
│   │   │
│   │   └── motion/
│   │       └── Reveal.tsx        # Scroll-triggered fade-up animation wrapper
│   │
│   ├── data/
│   │   ├── pricingData.ts        # Pricing plan definitions + TypeScript interfaces
│   │   └── faqData.ts            # FAQ question/answer data + TypeScript interfaces
│   │
│   └── assets/                   # Static images & SVGs imported directly
│       ├── logo-element.png
│       ├── hero.png
│       ├── ss1.png / 2nd-ss.png / ss3.png  # App screenshots
│       ├── dashboard-ss.png
│       ├── chat-1..4.png         # Candidate chat card mockups
│       ├── persion-avatar-1.png
│       ├── help-bg.png
│       ├── footer-background.png
│       ├── RR-Icon.png
│       ├── color-dot.svg
│       ├── check-Icon.svg
│       ├── cross-icon.svg
│       ├── pro-Icon.svg
│       ├── global-reach.svg
│       ├── fee-free.svg
│       └── showcase.svg
│
├── tailwind.config.js            # Design tokens (colors, fonts, spacing)
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18 (project tested on v23)
- **npm** ≥ 9

### Installation

```bash
# 1. Clone the repo
git clone <repo-url>
cd remoterecruit

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR at `localhost:5173` |
| `npm run build` | Production build — outputs to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the whole `src/` tree |

---

## Design System

All design tokens live in [tailwind.config.js](tailwind.config.js). Never hard-code colors or font sizes — always use the token names below.

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `brand-blue` | `#2B5FD9` | Primary buttons, links, focus rings |
| `brand-blue-dark` | `#1E3E85` | Hover state for primary blue |
| `hero-grad-from` | `#1E3E85` | Hero / auth left-panel gradient start |
| `hero-grad-to` | `#336DA6` | Hero / auth left-panel gradient end |
| `accent-cyan` | `#52B4DA` | Accent icons, stat numbers, decorative dots |
| `check-blue` | `#2BA9E0` | Pricing check icon tint |
| `heading-navy` | `#11142D` | All heading text |
| `body-gray` | `#6B7384` | Body / secondary text, input placeholders |
| `eyebrow-bg` | `#C2EEFF` | EyebrowPill background |
| `section-lavender` | `#EEF1FE` | Alternating section backgrounds, input hover |
| `card-white` | `#FFFFFF` | Card backgrounds |
| `x-gray` | `#B7C0CE` | Inactive placeholder text, disabled states |
| `border-light` | `#E6EAF2` | Input borders, divider lines |

### Typography Scale

| Token | Size / Weight | Usage |
|---|---|---|
| `text-h1-hero` | 53px / 700 | Desktop hero headline |
| `text-h1-mob` | 32px / 700 | Mobile hero headline |
| `text-h2` | 40px / 500 | Desktop section headings |
| `text-h2-mob` | 28px / 500 | Mobile section headings |
| `text-body-lg` | 19px / 400 | Desktop body copy |
| `text-body-mob` | 16px / 400 | Mobile body copy |
| `text-body-hero` | 20px / 500 | Hero subtitle |
| `text-eyebrow` | 15px / 500 | EyebrowPill label |
| `text-mini-h3` | 16px / 500 | Small section labels |
| `text-btn` | 16px / 600 | Button text |
| `text-faq-q` | 19px / 500 | FAQ question |
| `text-faq-a` | 19px / 400 | FAQ answer |

Font family: **Poppins** (self-hosted via `@fontsource/poppins`, weights 400/500/600/700).

### Layout

- Max container width: `max-w-container` → **1068px**
- Horizontal padding: `px-5` (mobile) / `px-8` (desktop, lg+)
- The `bg-hero-gradient` utility applies `linear-gradient(135deg, #2C5FCB 0%, #3C7BD9 100%)`.

### Utility Classes

```css
/* Defined in src/index.css */
.focus-ring {
  focus:outline-none
  focus-visible:ring-2
  focus-visible:ring-brand-blue
  focus-visible:ring-offset-2
}
```

Apply `.focus-ring` to any interactive element that needs accessible keyboard focus styling.

---

## Routing

Routes are defined in [src/App.tsx](src/App.tsx) using `BrowserRouter`.

| Path | Component | Description |
|---|---|---|
| `/` | `LandingPage` | Full marketing landing page |
| `/sign-in` | `SignIn` | Login page |
| `/sign-up` | `SignUp` | Registration page |

### Adding a new route

```tsx
// src/App.tsx
import NewPage from './pages/NewPage';

// Inside <Routes>:
<Route path="/new-path" element={<NewPage />} />
```

Use `<Link to="/path">` from `react-router-dom` for all internal navigation. Never use raw `<a href>` for internal links — it causes a full page reload.

---

## Component Reference

### Layout

#### `Navbar`
**File:** [src/components/layout/Navbar.tsx](src/components/layout/Navbar.tsx)

Fixed top navigation bar. Shrinks with a frosted-glass effect (`bg-[#1E3E85]/95 backdrop-blur-sm`) after scrolling 20px. Contains links to Sign In (`/sign-in`) and Sign Up (`/sign-up`). Includes a mobile hamburger menu that slides open on small screens.

#### `Footer`
**File:** [src/components/layout/Footer.tsx](src/components/layout/Footer.tsx)

Full-bleed footer using an absolute-positioned background image. Overlaps the last section with a negative top margin that scales responsively (`-mt-[40px]` → `-mt-[215px]` at 2xl). Contains the logo and social icon links.

---

### Sections

All section components are used exclusively inside `LandingPage` in `App.tsx`, rendered in this order:

| Order | Component | Description |
|---|---|---|
| 1 | `Hero` | Full-bleed SVG background header with centered headline and subtitle |
| 2 | `FeatureGlobalReach` | Two-column: text left, layered screenshot illustration right |
| 3 | `FeatureFeeFree` | Two-column: illustration left, text right |
| 4 | `FeatureShowcase` | App feature showcase section |
| 5 | `HelpCta` | Split CTA with dashboard image pinned to bottom-left |
| 6 | `CommonQuestions` | FAQ accordion — driven by `faqData.ts` |
| 7 | `Pricing` | Two-card pricing grid — driven by `pricingData.ts` |

---

### UI Components

#### `Button`
**File:** [src/components/ui/Button.tsx](src/components/ui/Button.tsx)

```tsx
<Button variant="primary" withArrow>Get Started</Button>
<Button variant="outline">Learn More</Button>
<Button variant="outline-white">Sign Up</Button>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'outline' \| 'outline-white'` | `'primary'` | Visual style |
| `withArrow` | `boolean` | `false` | Appends a right-arrow icon |
| `className` | `string` | `''` | Extra Tailwind classes |
| `...props` | `ButtonHTMLAttributes` | — | All native button props |

All button variants are `rounded-full`, `px-7 py-[18px]`, and have scale + shadow hover transitions.

#### `EyebrowPill`
**File:** [src/components/ui/EyebrowPill.tsx](src/components/ui/EyebrowPill.tsx)

Small label badge placed above section headings.

```tsx
<EyebrowPill>Global Reach</EyebrowPill>
```

Renders with `bg-eyebrow-bg` background, `text-heading-navy` text, `rounded-full` shape.

#### `PricingCard`
**File:** [src/components/ui/PricingCard.tsx](src/components/ui/PricingCard.tsx)

Receives data from `pricingData.ts`. Highlighted (Premium) cards use a gradient CTA button; the Basic card uses a gradient border with white fill. Both cards have a `whileHover={{ y: -5 }}` lift animation.

```tsx
<PricingCard
  tier="Premium"
  price="$79.99"
  priceLabel="Per Month"
  cta="Get Started"
  highlighted={true}
  features={[{ label: 'Unlimited Job Posts', included: true }, ...]}
/>
```

#### `FaqItem`
**File:** [src/components/ui/FaqItem.tsx](src/components/ui/FaqItem.tsx)

Collapsible accordion row. Receives `question` and `answer` strings.

#### `SocialIcon`
**File:** [src/components/ui/SocialIcon.tsx](src/components/ui/SocialIcon.tsx)

Circular social media link wrapper used in the footer.

```tsx
<SocialIcon href="https://..." label="LinkedIn">
  <LinkedInIcon />
</SocialIcon>
```

#### `ScrollToTopButton`
**File:** [src/components/ui/ScrollToTopButton.tsx](src/components/ui/ScrollToTopButton.tsx)

Sticky floating action button (fixed bottom-right) that appears after scrolling 400px. Uses `AnimatePresence` for a smooth scale-in/out. Clicking smoothly scrolls back to top.

---

### Motion

#### `Reveal`
**File:** [src/components/motion/Reveal.tsx](src/components/motion/Reveal.tsx)

Scroll-triggered fade-up animation wrapper using `framer-motion`. Wraps any content to animate it in when it enters the viewport.

```tsx
<Reveal delay={0.15} y={40} duration={0.6}>
  <h2>Section heading</h2>
</Reveal>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `delay` | `number` | `0` | Seconds before animation starts |
| `y` | `number` | `40` | Starting vertical offset in px |
| `duration` | `number` | `0.6` | Animation duration in seconds |
| `className` | `string` | `''` | Applied to the motion div |

Respects `prefers-reduced-motion` — disables the `y` offset if the user has enabled reduced motion in their OS.

---

## Pages

### SignIn — `/sign-in`
**File:** [src/pages/SignIn.tsx](src/pages/SignIn.tsx)

Split-panel layout:
- **Left panel (lg+):** Dark blue gradient (`#1E3E85` → `#336DA6`) with logo, headline, three feature checkmarks, and three stat cards (50K+ Jobs, 120+ Countries, 200K+ Professionals). Entrance animations via `framer-motion`.
- **Right panel:** White, centered form with email input, password input (with show/hide toggle), "Forgot password?" link, Google OAuth button, OR divider, Sign In CTA button, and a link to `/sign-up`.
- On mobile (< lg), only the right panel is shown. The logo appears in the top-left corner.

**Local state:**

| State | Type | Description |
|---|---|---|
| `showPassword` | `boolean` | Toggles password field visibility |
| `form.email` | `string` | Controlled email input |
| `form.password` | `string` | Controlled password input |

---

### SignUp — `/sign-up`
**File:** [src/pages/SignUp.tsx](src/pages/SignUp.tsx)

Split-panel layout (same structure as SignIn with different copy and gradient).

**Additional features:**
- **Role selector** — pill toggle between "Job Seeker" and "Employer" (`type Role = 'job-seeker' | 'employer'`).
- **Password strength meter** — 4-segment bar that scores: length ≥ 8, uppercase letter, digit, special character. Labels: Weak / Fair / Good / Strong.
- **Confirm password validation** — real-time mismatch error with `AnimatePresence` for smooth mount/unmount.
- **Terms checkbox** — custom styled checkbox; the submit button is `disabled` until checked.

**Local state:**

| State | Type | Description |
|---|---|---|
| `showPassword` | `boolean` | Toggles password field visibility |
| `showConfirm` | `boolean` | Toggles confirm password field visibility |
| `role` | `'job-seeker' \| 'employer'` | Selected account type |
| `agreed` | `boolean` | Terms checkbox state |
| `form` | `{ name, email, password, confirm }` | Controlled form values |

---

## Data Layer

All data is stored as TypeScript modules in `src/data/`. To update content, edit the data files — no component changes needed.

### `pricingData.ts`

```ts
export interface PricingFeature {
  label: string;
  included: boolean;  // true = check icon, false = cross icon
}

export interface PricingPlan {
  id: string;
  tier: string;
  price: string;
  priceLabel: string;
  cta: string;
  highlighted: boolean;  // true = Premium gradient style
  features: PricingFeature[];
}
```

Exports a `PricingPlan[]` array. Currently contains **Basic** (free) and **Premium** ($79.99/mo) plans.

### `faqData.ts`

```ts
export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}
```

Exports a `FaqItem[]` array. Add more objects to extend the FAQ section.

---

## Animation System

The project uses **Framer Motion** for all animations. Two patterns are used:

### 1. Scroll-triggered — via `<Reveal>`

Use for any content that should animate in when scrolled into view. See [Component Reference → Reveal](#reveal).

### 2. Inline motion — via `motion.*` elements

Used in feature sections and auth pages for staggered or directional entrance animations:

```tsx
// Fade in from right
const fromRight = (delay: number) => ({
  initial: { opacity: 0, x: 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

// Usage:
<motion.img {...fromRight(0.1)} src={screenshot} />
```

Available helper factories in `FeatureGlobalReach.tsx`: `fromRight(delay)`, `fromLeft(delay)`, `popIn(delay)`.

### 3. Hover animations — via `whileHover`

Used on `PricingCard` for a lift effect:

```tsx
<motion.div whileHover={{ y: -5, boxShadow: '0 24px 48px rgba(43,95,217,0.13)' }}>
```

---

## Assets

### Public assets (`/public/`)

Files in `public/` are served at the root URL and referenced with absolute paths:

| File | Used in |
|---|---|
| `/logo.svg` | Navbar, Footer, auth pages |
| `/hero-background.svg` | Hero section background |

### Imported assets (`src/assets/`)

All other images are imported directly into components using ES module imports. Vite handles hashing and optimization:

```tsx
import ss1Img from '../../assets/ss1.png';
// ...
<img src={ss1Img} alt="Dashboard" />
```

> **Note:** Always add descriptive `alt` text to visible images. Decorative images should have `alt=""` and `aria-hidden="true"`.

---

## Adding New Features

### Adding a new landing page section

1. Create `src/components/sections/MySection.tsx`.
2. Import and render it inside `LandingPage` in `src/App.tsx` in the desired position.
3. Wrap content in `<Reveal>` for scroll animations and use `<EyebrowPill>` for the section label.

```tsx
// src/components/sections/MySection.tsx
import Reveal from '../motion/Reveal';
import EyebrowPill from '../ui/EyebrowPill';

export default function MySection() {
  return (
    <section className="pt-16 lg:pt-24 bg-white">
      <div className="max-w-container mx-auto px-5 lg:px-8">
        <Reveal>
          <EyebrowPill className="mb-5">Label</EyebrowPill>
          <h2 className="text-h2-mob lg:text-h2 font-medium text-heading-navy">
            Section Heading
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
```

### Adding a new page

1. Create `src/pages/MyPage.tsx`.
2. Add a `<Route path="/my-path" element={<MyPage />} />` inside `<Routes>` in `src/App.tsx`.
3. Link to it with `<Link to="/my-path">` from `react-router-dom`.

### Adding a new pricing plan

Edit `src/data/pricingData.ts` and add a new object to the array:

```ts
{
  id: 'enterprise',
  tier: 'Enterprise',
  price: 'Custom',
  priceLabel: 'Contact Us',
  cta: 'Talk to Sales',
  highlighted: false,
  features: [
    { label: 'Everything in Premium', included: true },
    { label: 'Dedicated Account Manager', included: true },
  ],
}
```

Then update the grid in `Pricing.tsx` if you need more than 2 columns (`grid-cols-3`).

### Adding a new FAQ entry

Edit `src/data/faqData.ts` and append a new object:

```ts
{
  id: 4,
  question: 'Is there a free trial?',
  answer: 'Yes, all plans come with a 14-day free trial...',
}
```

---

## Build & Deployment

### Production Build

```bash
npm run build
```

Outputs to `dist/`. The bundle includes:
- Tree-shaken React + Framer Motion JS
- Tailwind CSS (purged to only used classes)
- Hashed asset filenames for long-term caching

### Preview Build Locally

```bash
npm run preview
# → http://localhost:4173
```

### Deployment

The `dist/` folder is a standard static site. Deploy it to any static host:

- **Vercel** — connect the repo; set build command `npm run build`, output dir `dist`
- **Netlify** — same settings; add a `_redirects` file for SPA routing:
  ```
  /*  /index.html  200
  ```
- **GitHub Pages** — use `vite-plugin-gh-pages` or manually push `dist/` to `gh-pages` branch; note GitHub Pages requires the `base` option in `vite.config.ts` if deploying to a sub-path.

> **SPA routing note:** Because the app uses `BrowserRouter`, the server must redirect all 404s to `index.html`. On Netlify add `_redirects`, on Apache add a `.htaccess` rewrite rule, on Nginx add `try_files $uri /index.html`.

---

## Environment & Configuration

There are no environment variables required to run the project. All API integrations (auth, job board backend) are not yet wired — the forms currently call `e.preventDefault()` as placeholders.

When connecting a backend, add a `.env` file at the project root:

```env
VITE_API_BASE_URL=https://api.remoterecruit.com
```

Access it in code as `import.meta.env.VITE_API_BASE_URL`. Only variables prefixed with `VITE_` are exposed to the client bundle.

---

## Code Conventions

- **No comments** unless the *why* is non-obvious (a workaround, hidden constraint, or subtle invariant).
- **No barrel index files** — import components by their direct path.
- **Data and UI are separated** — all static content lives in `src/data/`, components only render.
- **Tailwind-only styling** — do not add inline `style` props except for dynamic values that Tailwind cannot express (e.g., `backgroundImage` with a runtime URL).
- **Accessibility** — all interactive elements have `aria-label` or visible text; decorative images have `alt=""` and `aria-hidden="true"`; focus states use `.focus-ring` or equivalent `focus-visible` classes.
- **Lucide React** for icons — import only what you need (tree-shaken per icon).
