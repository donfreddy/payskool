# DESIGN SYSTEM & BRANDING GUIDELINES — PAYSKOOL

> **Version:** 1.0.0  
> **Target Platform:** School Payment & Management SaaS  
> **UI Stack:** React / Next.js, Tailwind CSS, Shadcn UI primitives, Lucide Icons, TypeScript
> **Backend:** NestJS, Prisma, PostgreSQL, Redis and BullMQ

---

## 1. BRAND IDENTIFICATION & CORE POSITIONING

* **Brand Name:** Payskool
* **Tagline:** PAYSKOOL, the ideal solution for paying and tracking school fees for primary and secondary schools in Africa.
* **Target Audience:** School Owners/Promoters, School Directors, Cashiers, and Parents.
* **Brand Archetype:** High-Trust Fintech, Crisp, Professional, Frictionless. Inspired by Stripe, Linear, and Vercel.

### Logo & App Icon

* **Mark:** a white "P" on a navy tile (`#0F172A`), with an emerald check (`#059669`) on its bowl: a fee paid on time.
* **Wordmark:** `payskool`, lowercase, one color, Geist Bold, tracking `-0.035em`. Never split it into two colors, and never write `PAYS|KOOL` (French readers see "pays").
* **Source of truth:** master SVGs in `packages/ui/brand/`. In code, always use `Logo` or `LogoMark` from `@payskool/ui/components/payskool/logo`; never rebuild the logo from a Lucide icon.
* **Variants:**
  * `default`: navy tile, for light surfaces.
  * `inverse`: white tile, for dark surfaces where the navy tile disappears.
  * `mono`: glyph only in `currentColor`, check knocked out. For print and thermal receipts.
  * Maskable (full-bleed, no corner radius): PWA maskable icon and `apple-icon` only.
* **Minimum size:** 16px for the mark (the check fades below 32px, the P stays readable). Keep clear space of at least half the mark's width around the lockup.
* **Avoid:** blue instead of navy, italic or slanted P, shadows, gradients, recoloring the check. Navy plus a P sits close to PayPal; the emerald check is what keeps the mark distinct.
* **Generated files:** `favicon.ico` (16/32/48), `icon.svg` and `apple-icon.png` in each Next.js `app/` folder; favicon set, 192/512/maskable PNGs and `manifest.webmanifest` in `apps/parent/public/`. Regenerate them from the master SVGs whenever the mark changes.

---

## 2. COLOR PALETTE & TAILWIND TOKENS

The interface uses a **Light Mode First** aesthetic focused on financial security, clarity, and trust.

### Color Tokens

Single source of truth: `packages/ui/src/tokens.css` (Tailwind v4 `@theme`). Next.js apps load it through `@payskool/ui/global.css`, the parent PWA imports `@payskool/ui/tokens.css`. Never redefine a brand color inside an app.

| Token (class suffix) | Hex | Meaning | Usage |
| :--- | :--- | :--- | :--- |
| `payskool-navy` | `#0F172A` | Brand | Primary buttons, headers, logo tile, shadcn `primary` |
| `payskool-emerald` | `#047857` | Brand and **paid** | FCFA collected, "Payé" badges as text on a `/10` tint (switches in dark) |
| `payskool-emerald-solid` | `#047857` | Brand fill | Pay and CTA buttons, solid badges (white text 5.5:1, constant) |
| `payskool-amber` | `#92400E` | **Due soon**, notices | Upcoming installments, warnings, informational accents, low recovery rate (50 to 75%) |
| `payskool-amber-solid` | `#B45309` | Due-soon fill | Warning buttons, bars, chart fills (white text 5.0:1) |
| `payskool-brick` | `#B91C1C` | **Overdue**, errors | Late installments, arrears, overdue amounts, failed sends, validation errors, recovery under 50% |
| `payskool-brick-solid` | `#B91C1C` | Overdue fill | Solid overdue badges (30+ days), destructive actions (white text 6.5:1) |
| `payskool-bg` | `#F8FAFC` | Neutral | Page canvas (slate-50) |
| `payskool-muted` | `#64748B` | Neutral | Secondary text (slate-500) |
| `payskool-border` | `#E2E8F0` | Neutral | Borders and dividers (slate-200) |

* **Neutrals are slate only.** No zinc, gray, neutral or stone classes.
* **Two flavours per status color.** `payskool-<status>` is for text, `/10` tints, borders and icons, and switches shade in dark mode. `payskool-<status>-solid` (`emerald #047857`, `amber #B45309`, `brick #B91C1C`) is for filled surfaces carrying white text (buttons, solid badges, bars, dots) and never changes, so white text stays AA. Never put white text on a non-solid status token.
* **Status badges** use the soft style: `bg-<token>/10 text-<token>`.
* **Dark mode** follows the `.dark` class (next-themes), for both the tokens and `dark:` utilities (`@custom-variant dark` in `global.css`). In dark, emerald, amber and brick switch to their -400 shades in `tokens.css`; never hardcode a dark variant in a component. A navy island inside a light page (e.g. the parent hero card) gets the `dark` class so its status text stays readable.
* **Destructive** (shadcn) uses the same red as `payskool-brick-solid` in light mode (shadcn's darker red in dark mode).
* **Not status colors:** member roles use neutral hues (navy, violet, sky, slate), never emerald, amber or brick. `brand-orange` and `brand-cyan` in `global.css` are chart series colors only.
* The logo check keeps `#059669` on purpose: brighter than the UI emerald on the navy tile.

### Provider Badge Colors (Mobile Money Integrations)

* **Orange Money:** `momo-orange` (`#FF6600`) for fills, `bg-momo-orange/10 text-orange-700` for badges. Never use it for a status: overdue is `payskool-brick`.
* **MTN MoMo:** `momo-mtn` (`#FFCC00`) for fills, `bg-amber-50 text-amber-700 border-amber-200` for badges.
* **Wave:** `momo-wave` (`#1DC9CE`) for fills, `bg-cyan-50 text-cyan-700 border-cyan-200` for badges.
* **Cash / Guichet:** `bg-slate-100 text-slate-700 border-slate-300`

---

## 3. TYPOGRAPHY & ICONOGRAPHY

* **Font Family:** `Geist Sans` in every app (`next/font` in the Next.js apps, `@fontsource-variable/geist` in the parent PWA), system sans-serif as fallback. In the Next.js apps, `Geist Mono` with `tabular-nums` for amounts on receipts and ledgers. The parent PWA does not load Geist Mono yet: add `@fontsource-variable/geist-mono` before using `font-mono` there.
* **Icon Set:** Strictly use **Lucide Icons** (`lucide-react` / `lucide-vue-next`). Do not mix icon libraries.
* **Domain icons:** business concepts use the aliases from `@payskool/ui/components/payskool/domain-icons`, never a raw Lucide name, so one concept keeps one icon everywhere:

  | Concept | Alias | Lucide icon |
  | :--- | :--- | :--- |
  | Encaissements | `IconCollection` | `HandCoins` |
  | Guichet caisse | `IconCashDesk` | `Banknote` |
  | Paiements en ligne, Mobile Money | `IconMobileMoney` | `Smartphone` |
  | Intégrations paiement | `IconIntegrations` | `Plug` |
  | Reçus | `IconReceipt` | `ReceiptText` |
  | Grilles tarifaires | `IconFeeStructure` | `Tags` |
  | Échéances, tranches | `IconDueDate` | `CalendarClock` |
  | Bourses et réductions | `IconDiscount` | `BadgePercent` |
  | Payé | `IconPaid` | `CircleCheck` |
  | Impayé, en retard | `IconOverdue` | `Hourglass` |
  | Relances SMS | `IconReminder` | `MessageSquareText` |
  | Taux de recouvrement | `IconCollectionRate` | `ChartPie` |
  | École | `IconSchool` | `School` |

  Generic UI icons (chevrons, close, search, menu) are imported from `lucide-react` directly. Use current Lucide names (`TriangleAlert`, `CircleCheck`, `ChartPie`), not the deprecated aliases (`AlertTriangle`, `CheckCircle2`, `PieChart`).
* **Monetary Values Rules:**
  * Always format currency clearly: `50.000 FCFA` or `XAF`.
  * Money figures must be bold (`font-bold` or `font-semibold`) and use `text-payskool-navy` or `text-payskool-emerald`.

---

## 4. UI COMPONENTS DESIGN RULES

### A. Cards & Containers
* **Border Radius:** `rounded-xl` (12px) for desktop containers, `rounded-2xl` (16px) for mobile cards.
* **Borders:** Thin and crisp (`border border-slate-200`).
* **Shadows:** Minimalist (`shadow-sm`). Avoid heavy drop shadows.

### B. Buttons & Touch Targets
* **Primary Button (Navy):** `bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg px-4 py-2`
* **Finance Action Button (Emerald):** `bg-payskool-emerald-solid hover:bg-emerald-800 text-white font-semibold rounded-lg px-4 py-2 shadow-sm`
* **Mobile Touch Targets:** Minimum height of `48px` (`h-12`) for all mobile buttons.

---

## 5. ARCHITECTURAL PATTERNS & LAYOUT (OPTION A)

### A. Desktop Dashboard (School Admin & Promoter)

* **Layout:** 2-column shell with fixed left sidebar (`w-64`) and fluid main content area.
* **Sidebar Top Section — School Switcher Dropdown (Option A):**
  * Displays the currently selected school (e.g., `"CS Sainte-Marie"`).
  * Uses Shadcn `DropdownMenu` component.
  * Allows switching between schools owned by the same promoter or adding a new school.
  * Dynamically controls the context header (`X-School-Id`).
* **Main Area Grid:**
  * Top metrics bar featuring 4 stat cards (Total Revenue FCFA, Collection Rate %, Outstanding Balance, Active Students).
  * Main data table with clear payment status badges:
    * `SUCCESS / PAID`: Emerald Green badge
    * `OVERDUE / ALERT`: Brick badge (`payskool-brick`); `DUE SOON`: Amber badge (`payskool-amber`)
    * `PENDING / UPCOMING`: Slate badge

### B. Parent Mobile PWA (Paiement Mobile Money)

* **Viewport:** Mobile-First optimized layout (390px–412px focus).
* **Header:** the active child's school leads (logo, or initials on a navy tile, plus its name), then the student selector and the notification bell. Parents know their school, not Payskool.
* **Endorsement:** Payskool appears only as a discreet "Propulsé par payskool" line with the small mark, at the end of the home screen.
* **Hero Card:** Dark gradient card (`bg-slate-900`) showing total balance due in large white text with a glowing Emerald Green CTA: `"Payer via Mobile Money"`.
* **Payment Timeline:** Vertical timeline showing installment steps (Tranches) with visual checkmarks and status badges.
* **Fixed Bottom Navigation:** Sticky bottom bar with 4 primary destinations (Accueil, Reçus, Élève, Support WhatsApp).

---

## 6. AI PROMPT INSTRUCTIONS / SYSTEM PROMPT ADDON

When generating code for **Payskool** interfaces:
1. Always implement light mode by default using `#F8FAFC` as canvas and `#FFFFFF` for cards.
2. Ensure monetary inputs and displays explicitly use **FCFA** formatting.
3. Integrate the **School Switcher** component inside the upper section of the Sidebar.
4. Use Tailwind CSS v3/v4 classes and Shadcn UI component structures exclusively.