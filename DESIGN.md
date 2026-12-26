---
name: Suzuki Ketapang — Swiss Studio Automotive Editorial
description: Cool silver-grey studio surfaces, Suzuki Cobalt Blue accents, matte charcoal contrast bands, and Swiss-grid precision tailored for Dealer Resmi Suzuki Ketapang.
colors:
  suzuki-blue: "#0B56CC"
  suzuki-blue-deep: "#00358E"
  suzuki-blue-footer: "#0D4FB8"
  suzuki-blue-tint: "#ECF3FF"
  suzuki-red: "#E30613"
  suzuki-red-tint: "#FEF2F2"
  studio-canvas: "#F2F4F7"
  studio-silver: "#E5E8EE"
  surface-white: "#FFFFFF"
  surface-charcoal: "#1B1E23"
  surface-charcoal-elevated: "#242830"
  ink-primary: "#14171C"
  ink-secondary: "#4F5663"
  ink-muted: "#8C93A0"
  border-hairline: "#D8DDE6"
  border-dark: "#2E333D"
  status-ready: "#15803D"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 3.4vw, 2.95rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.35rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "22px"
  xl: "28px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "64px"
  section: "clamp(64px, 6.5vw, 104px)"
components:
  button-primary:
    backgroundColor: "{colors.suzuki-blue}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  button-primary-hover:
    backgroundColor: "{colors.suzuki-blue-deep}"
  button-dark:
    backgroundColor: "{colors.surface-charcoal}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
  button-white-pill:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "10px 14px 10px 20px"
  card-studio:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.studio-canvas}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    height: "46px"
    padding: "0 16px"
---

# Design System: Suzuki Ketapang — Swiss Studio Automotive Editorial

## Overview

**Creative North Star: "The Swiss Studio Atelier"**

Suzuki Ketapang combines cool silver-grey photographic studio rooms with bold Suzuki Cobalt Blue action blocks and disciplined matte charcoal contrast bands. Rather than relying on heavy gradients or noisy dealer banners, the interface treats every Suzuki model—from family Hybrid SUVs (XL7, Fronx, Grand Vitara) to rugged 4x4 Jimny and commercial New Carry—like an engineered studio object framed by generous negative space, crisp vertical ruler tick-marks, and high-contrast two-tone typography.

The rhythm alternates deliberately between airy cool-silver studio floors, clean white modular cards, a single architectural matte charcoal engineering band (with a subtle top-edge chamfer notch), and a signature full-bleed Suzuki Cobalt Blue footer. Glassmorphism is deliberately minimized in favor of crisp opaque and near-opaque studio materials that read cleanly on both desktop monitors and mobile screens in daylight.

**Key Characteristics:**
- Cool silver-grey studio canvas paired with pure white cards and high-contrast two-tone headlines (charcoal ink + muted cool slate).
- Official Suzuki logo (`logo-suzuki.webp`: Red `S` emblem + Royal Blue `SUZUKI` wordmark) paired with relaxed `Ketapang` typography.
- Signature fine vertical tick-bar dividers (`||||||||||||`) separating major editorial sections.
- Tactile pill CTAs anchored by circular Suzuki Cobalt Blue directional arrow buttons (`→` / `↗`).
- Matte charcoal engineering spotlight section with floating white bar-meter metric widget and full Cobalt Blue footer.

## Colors

The palette anchors on Suzuki's authoritative Cobalt Blue and cool architectural silver-grey, reserving Suzuki Emblem Red strictly for the official logo mark and rare status highlights.

### Primary
- **Suzuki Cobalt Blue** (`suzuki-blue`): Primary interactive accent, hero floating CTA card, circular directional arrow badges, active filter pills, OTR price emphasis, and vertical satisfaction/service bar meters.
- **Deep Bavarian-Suzuki Blue** (`suzuki-blue-deep`): Hover and pressed states for primary interactive buttons and links.
- **Suzuki Footer Blue** (`suzuki-blue-footer`): Full-bleed solid footer canvas inspired directly by the reference's cobalt anchor band, paired with pure white typography and subtle translucent geometric mark.
- **Ice Blue Tint** (`suzuki-blue-tint`): Soft background tint for subtle tag pills, active mobile drawer states, and light icon enclosures.

### Secondary
- **Suzuki Emblem Red** (`suzuki-red`): Appears exclusively in the official Suzuki `S` logo mark, commercial/hot-promo micro-badges, and urgent alerts.

### Neutral
- **Studio Canvas** (`studio-canvas`): Primary light silver-grey page ground and subtle form field fill.
- **Studio Silver** (`studio-silver`): Secondary tonal studio band (hero studio backdrop, numbered showcase strip, editorial quote half-panel) creating depth without drop shadows.
- **Pure White** (`surface-white`): Elevated cards, floating white metric widgets, pill CTA interiors, and sticky navbar surface.
- **Matte Charcoal** (`surface-charcoal` & `surface-charcoal-elevated`): High-contrast dark engineering section (SHVS Hybrid & Garansi 8 Tahun spotlight), dark pill CTAs (`Book Test Drive`), and dark accent circles.
- **Charcoal Ink / Slate Body / Muted Slate** (`ink-primary`, `ink-secondary`, `ink-muted`): Three-step text hierarchy powering the signature two-tone headlines (`ink-muted` lead-in transitioning into `ink-primary` statement).
- **Hairline Borders** (`border-hairline`, `border-dark`): Subtle `1px` structural dividers on light and dark surfaces.

### Named Rules
- **The Cobalt-First Rule.** Suzuki Cobalt Blue leads all interactive accents and the full-bleed footer; Suzuki Red never exceeds 5% of any viewport and is never used as a full-section background.
- **The Tonal Floor Rule.** Use tonal shifts between Pure White, Studio Canvas, and Studio Silver to separate sections rather than heavy borders or drop shadows.

## Typography

**Display & Headline Font:** Plus Jakarta Sans (fallback: Inter, system-ui, sans-serif)
**Body & UI Font:** Inter (fallback: system-ui, sans-serif)

**Character:** Geometric, friendly yet disciplined neo-grotesque pairing that feels calm and confident in sentence case—matching the relaxed editorial posture of the reference while preserving instant readability for Indonesian automotive specs and OTR prices.

### Hierarchy
- **Display** (`600`, `clamp(2.4rem, 5vw, 4.25rem)`, `line-height: 1.06`): Hero main statement positioned top-right on desktop (`"Tangguh di Jalan. Nyaman untuk Keluarga."`) and oversized single-line wordmark (`SUZUKI KETAPANG`) in the subscribe banner.
- **Headline** (`600`, `clamp(1.85rem, 3.4vw, 2.95rem)`, `line-height: 1.12`): Section titles utilizing two-tone emphasis—muted slate for context, charcoal ink for the core message.
- **Title** (`600`, `clamp(1.1rem, 1.5vw, 1.35rem)`, `line-height: 1.25`): Vehicle model titles, numbered card titles, and modal/form headings.
- **Body** (`400`, `0.9375rem`, `line-height: 1.62`): Descriptions, spec copy, and editorial paragraphs constrained to `60ch`–`68ch` max width.
- **Label** (`600`, `0.6875rem`, `letter-spacing: 0.08em`, uppercase): Quiet technical micro-stamps (`(OTR KETAPANG 2026)`, `01 KONSULTASI`, `5-STAR SERVICE`) and card metadata.

### Named Rules
- **The Two-Tone Headline Rule.** Major editorial headings split emphasis between `ink-muted` and `ink-primary` (or white/45% and pure white on charcoal) so the eye lands immediately on the core value proposition without relying on loud colored eyebrows.
- **The Tabular Figures Rule.** Every OTR price, monthly installment, horsepower figure, and index (`01`, `02`, `03`) enforces `tabular-nums` for vertical alignment.

## Layout

- **Container:** Centered `max-width: 1280px` with responsive horizontal padding `clamp(20px, 4vw, 48px)`.
- **Home Page 8-Band Editorial Architecture (Mapped 1:1 from Visual Reference):**
  1. **Hero Studio Stage (`min-h-[680px] lg:h-[100svh]`):** Cool silver-grey studio canvas (`studio-silver`), top-left diagonal arrow `↗` & Ketapang dealer stamp, top-right Display headline + short uppercase technical summary, full-width centerpiece Suzuki SUV studio photography, floating bottom-left solid Cobalt Blue CTA card (`"Siap Temani Aktivitas & Usaha Anda."` + white pill `Lihat Katalog →`), and bottom-right `(OTR KETAPANG 2026)` stamp.
  2. **Two-Tone Editorial Split + Asymmetric Media Showcase (`studio-canvas`):** Top vertical tick-line divider; left 5-column two-tone headline + compact detail photo + `<` `>` controls + clean stat tile (`100% Resmi` / `10 Lini Model`); right 7-column tall rounded feature photo (`rounded-[22px]`) with white caption & bottom white pill CTA bar (`"Jadwalkan Test Drive"` + blue circular arrow).
  3. **Numbered Service/Category Strip (`studio-silver`) + Interactive Model Lineup Grid (`surface-white`):** Top tick-line divider; 3 numbered white cards (`01 SUV & Hybrid`, `02 MPV & Niaga`, `03 Off-Road & EV`) with top-right `↗` diagonal arrow and oversized muted index; directly followed by the filterable **Koleksi Suzuki Ketapang** (`Semua`, `SUV & Hybrid`, `MPV & City Car`, `Commercial`, `Electric`) displaying `VehicleCard` items with OTR Ketapang pricing.
  4. **Matte Charcoal Engineering Band (`surface-charcoal`):** Subtle chamfered top transition + dark vertical tick-line divider; headline (`"Efisiensi Hybrid & Tangguh di Segala Medan."`); wide pill-rounded showcase photo (`rounded-[28px]`) with top-right highlight (`"8 Tahun Garansi SHVS"`); overlapping bottom-left **White Metric Card** featuring **`50.000 km`** / **`98%`** Kepuasan Pelanggan + signature vertical Cobalt Blue pill bar-meter graphic, paired with bottom-right summary + `↗` link to `/after-sales`.
  5. **50/50 Split Customer & Delivery Story:** Left `studio-silver` editorial quote block with 3 micro-labels (`5-STAR SERVICE`, `READY STOCK`, `PROSES CEPAT`), mini thumbnail, and `<` `>` slider controls; right full-bleed delivery/showroom visual with bottom-right owner & model tag.
  6. **4-Step Purchase Process Strip (`studio-canvas`):** Left geometric Suzuki blue steering/compass emblem + `"Proses Pembelian Mudah, Langkah demi Langkah."`; right signature 4-circle sequence (`01 KONSULTASI`, `02 TEST DRIVE`, `03 SIMULASI / DP`, `04 SERAH TERIMA`).
  7. **Oversized Wordmark + Promo Subscribe Banner:** Full-bleed blue-tinted Suzuki image backdrop behind single-line giant wordmark **`SUZUKI KETAPANG`**, overlaid at the lower edge by a rounded light-silver card (`rounded-[20px]`) housing copy on the left and a pill email/WhatsApp input + circular blue arrow submit button on the right.
  8. **Full Suzuki Cobalt Blue Footer (`suzuki-blue-footer`):** Top fine tick-line motif, white brand mark & summary with subtle giant emblem watermark in the lower-left, contact email/WhatsApp bar, and 3 clean navigation/address columns.

## Elevation & Depth

This system is **flat-by-default with tonal layering**. Surface hierarchy is communicated primarily through contrast between Studio Silver, Studio Canvas, Pure White, and Matte Charcoal—not drop shadows.

### Shadow Vocabulary
- **Floating Hero / Widget Lift** (`0 18px 42px rgba(20, 23, 28, 0.12)`): Applied only to floating focal overlays (Hero Cobalt Blue card, overlapping White Metric Card on the dark band, and open modal/drawer panels).
- **Card Hover Response** (`0 12px 30px rgba(20, 23, 28, 0.07)`): Subtle ambient lift revealed only on interactive hover of vehicle and article cards.

## Shapes

- **Cards & Studio Frames:** Generously rounded studio corners (`16px`–`22px`); wide engineering hero image frame uses `28px`.
- **Buttons & Circular Controls:** Full pill buttons (`9999px`) paired with `34px`–`40px` perfect circular directional arrow buttons (`→` / `↗`).
- **Architectural Chamfer & Tick-Bars:** Top of the dark charcoal engineering band features a crisp centered studio notch/chamfer accent, and section boundaries carry repeating hairline vertical tick-bars (`repeating-linear-gradient(90deg, ...)`).

## Components

### Buttons
- **Shape:** Full pill (`9999px`) for primary/dark/white CTAs; soft rectangle (`10px`) for compact filter chips and table actions.
- **Primary (`btn-suzuki-blue`):** Solid Suzuki Cobalt Blue (`#0B56CC`) background, white `600` text, `11px 22px` padding, hover shifts to `#00358E` with `-1px` vertical lift.
- **Dark Pill (`btn-suzuki-dark`):** Matte Charcoal (`#1B1E23`) background, white text, used for Navbar `Book Test Drive` CTA and secondary high-contrast actions.
- **White Pill with Circular Arrow (`btn-suzuki-white-pill`):** Pure white pill container holding dark text on the left and a `32px` circular Cobalt Blue arrow badge (`→`) on the right (signature reference CTA).

### Cards / Containers
- **Corner Style:** `20px`–`22px` radius on studio vehicle cards and editorial blocks.
- **Background:** Pure white on light grey studio grounds; crisp `1px` `#D8DDE6` hairline border.
- **Vehicle Card:** `16:10` studio image top, `Ready Stock` & category badges, Cobalt Blue OTR price (`tabular-nums`), variant count note (`10 Tipe Tersedia`), and 4 Lucide icon mini-specs (`Mesin`, `Tenaga`, `Fuel`, `Transmisi`).

### Inputs / Fields
- **Style:** `46px` height, `10px` radius, `studio-canvas` fill with `1px` `#D8DDE6` stroke; focus transitions to pure white fill and `suzuki-blue` border.
- **Global Custom Select:** Native appearance removed; custom dark chevron anchored at `right 14px center` with `42px` right padding so text never collides with the arrow.

### Navigation
- **TopBar (`scrollY === 0`):** Pure white bar (`justify-between`) displaying **Dealer Resmi Suzuki Ketapang** on the left and Pricelist + Consultant WhatsApp phone on the right.
- **Main Bar:** Clean translucent-to-solid light header housing official `logo-suzuki.webp` + `Ketapang`, relaxed sentence-case links (`Home`, `Models`, `Pricelist`, `Promo`, `After Sales`, `News`, `About`), solid dark pill `Test Drive`, and staggered 3-line menu button.
- **Desktop `Models` Mega-Menu:** Full-width white drop panel with horizontal category tabs (`overflow-x-auto overflow-y-hidden no-scrollbar`) and non-card `border-b` editorial vehicle rows. Mobile drawer routes `Models` directly to `/models` and locks `html`/`body` `overflow-y: hidden`.

### Signature Components
- **Vertical Ruler Tick-Bar Divider:** `10px` tall horizontal band rendered with crisp vertical `1px` ticks spaced `8px` apart in `#CBD2DC` (light) or `rgba(255,255,255,0.14)` (dark).
- **Satisfaction / Service Bar-Meter Card:** White floating card containing a bold headline metric (`98%` / `50.000 km`), avatar/service badge, and 18 vertical rounded pill bars (14 filled in Cobalt Blue, 4 in light silver).

## Do's and Don'ts

### Do:
- **Do** keep the cool silver-grey (`#E5E8EE` / `#F2F4F7`) + pure white + Suzuki Cobalt Blue (`#0B56CC`) visual cadence intact across every route.
- **Do** use the official `logo-suzuki.webp` asset paired with `Ketapang` in the navbar and monochrome-safe white branding in the full Cobalt Blue footer.
- **Do** keep the footer wordmark (`SUZUKI KETAPANG`) cleanly on 1 single line (`whitespace-nowrap`) and keep only 1 floating WhatsApp button at bottom-right.
- **Do** keep the credit simulator to a single Model Suzuki dropdown (no redundant second variant dropdown) with DP starting at `15%` for Suzuki DP Ringan.

### Don't:
- **Don't** apply heavy glassmorphism blur (`backdrop-filter`) over cluttered photography—use solid crisp white, silver, blue, or matte charcoal cards.
- **Don't** overuse Suzuki Red (`#E30613`) on buttons, section backgrounds, or headings; let Cobalt Blue carry the interface.
- **Don't** place emoji characters as UI icons—always use `lucide-vue-next` (`stroke-width="1.75"`).
- **Don't** omit `overflow-y-hidden` on horizontal filter/tab strips or forget `html`/`body` scroll-lock when drawers/modals open.
