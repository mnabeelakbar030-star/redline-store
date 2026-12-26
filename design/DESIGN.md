---
name: Editorial Studio DTC
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#434844'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#737874'
  outline-variant: '#c3c8c3'
  surface-tint: '#55615a'
  primary: '#0b1510'
  on-primary: '#ffffff'
  primary-container: '#1f2a24'
  on-primary-container: '#859289'
  inverse-primary: '#bdcac1'
  secondary: '#486553'
  on-secondary: '#ffffff'
  secondary-container: '#c8e7d1'
  on-secondary-container: '#4c6957'
  tertiary: '#310000'
  on-tertiary: '#ffffff'
  tertiary-container: '#580000'
  on-tertiary-container: '#fa5643'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e6dc'
  primary-fixed-dim: '#bdcac1'
  on-primary-fixed: '#131e18'
  on-primary-fixed-variant: '#3e4943'
  secondary-fixed: '#caead4'
  secondary-fixed-dim: '#afceb9'
  on-secondary-fixed: '#042013'
  on-secondary-fixed-variant: '#314d3c'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4a8'
  on-tertiary-fixed: '#410000'
  on-tertiary-fixed-variant: '#930303'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 44px
    fontWeight: '400'
    lineHeight: 52px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2rem
  margin: 1.5rem
  margin-desktop: 3rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system embodies the quiet confidence of high-fashion print journalism translated into an elevated direct-to-consumer digital flagship. The audience values curation, provenance, and uncompromising physical craft. The interface recedes entirely to let photography and merchandise take center stage, establishing an atmosphere of deliberate calm, restraint, and architectural precision.

The visual direction merges **Minimalist Modernism** with **Editorial High Fashion**:
- Extreme spatial discipline with generous, purposeful negative space.
- Razor-sharp 1px structural hairlines acting as framing devices rather than visual clutter.
- Rejection of aggressive conversion hacks: no faux urgency countdowns, no artificial social proof toasts, no low-rent star badges. Product trust is built exclusively through visual clarity, authentic technical spec sheets, and material honesty.
- Elevated tactile polish: razor edges on frames paired with pill-shaped primary gestures for effortless haptic appeal.

## Colors

The system is architected around four distinct, selectable environmental themes. Each theme preserves strict contrast ratios meeting or exceeding WCAG AA standards (minimum 4.5:1 for body copy and 3:1 for large display elements). 

### Theme Token Architectures

#### 1. Theme A: "Light Studio" (Default Baseline)
An airy, museum-grade gallery canvas evoking untreated archival paper and crisp studio lighting.
- `bg`: `#FAFAF8`
- `surface`: `#F1F0EC`
- `card`: `#FFFFFF`
- `ink`: `#151515` (Primary copy, 16.2:1 contrast against bg)
- `ink-2`: `#5C5C58` (Secondary metadata, 5.8:1 contrast against bg)
- `hairline`: `#E3E1DA`
- `primary-button`: `#1F2A24` (Deep forest slate)
- `primary-button-text`: `#FAFAF8`
- `accent`: `#3F5B4A`
- `sale-alert`: `#B42318`
- `success`: `#15603A`

#### 2. Theme B: "Midnight"
A dramatic, high-end gallery vitrine with deep charcoal tones and warm champagne gilded accents.
- `bg`: `#0E0F12`
- `surface`: `#17191F`
- `card`: `#1D2027`
- `ink`: `#F3F2EE`
- `ink-2`: `#A5A7AE`
- `hairline`: `#2A2D36`
- `primary-button`: `#C8A97E` (Champagne ochre)
- `primary-button-text`: `#0E0F12`
- `accent`: `#C8A97E`
- `sale-alert`: `#F0705F`
- `success`: `#5CC48F`

#### 3. Theme C: "Warm Clay"
Earthy, tactile, and Mediterranean-inspired; reminiscent of terracotta, linen, and raw clay ceramics.
- `bg`: `#FBF6F1`
- `surface`: `#F3E6DA`
- `card`: `#FFFDF9`
- `ink`: `#2B1D18`
- `ink-2`: `#5B463D`
- `hairline`: `#E6D3C2`
- `primary-button`: `#8A3B24` (Burnt sienna)
- `primary-button-text`: `#FBF6F1`
- `accent`: `#C2703D`
- `sale-alert`: `#A3361F`
- `success`: `#2F6B4F`

#### 4. Theme D: "Ocean"
Crisp, maritime-inspired tailoring with brilliant whites and maritime navy architecture.
- `bg`: `#FFFFFF`
- `surface`: `#EEF3F9`
- `card`: `#FFFFFF`
- `ink`: `#0F1E33`
- `ink-2`: `#44566E`
- `hairline`: `#D8E2EE`
- `primary-button`: `#1B4B8F` (Regatta cobalt)
- `primary-button-text`: `#FFFFFF`
- `accent`: `#3C78C8`
- `sale-alert`: `#B42318`
- `success`: `#15603A`

### Implementation Rules
- Background fills remain purely flat: avoid gradient wash fills.
- Alert and sale colors must be used sparingly; discounts appear as restrained typography, never fluorescent sticker shapes.

## Typography

The typographic hierarchy establishes clear editorial pacing:
- **Playfair Display** introduces romantic, high-contrast, editorial presence. Used for major collection headings, product titles, and storytelling narratives. Letter tracking is kept slightly tight on larger sizes to accentuate letterform relationships.
- **Manrope** provides utilitarian, architectural legibility for long-form narrative body copy, tabular product specs, navigation links, and micro-labels.
- **Label-Caps Style:** All category titles, stock indicators, and sub-labels are rendered using `label-caps` (Manrope, uppercase, tracking `+0.08em`) to mimic index catalog typography.
- Paragraph copy is strictly capped at a 65-character line length (`max-w-prose`) to maintain reading flow and rhythm.

## Layout & Spacing

The layout is constructed strictly upon an **8px structural grid**. All element paddings, margins, and section heights must be multiples of 8 (or 4px for fine hairline alignment).

### Layout System
- **12-Column Fluid Layout:** Desktop screens use a 12-column grid with 32px (`2rem`) gutters and 48px (`3rem`) page margins.
- **Tablet (768px – 1024px):** 8-column grid with 24px (`1.5rem`) gutters and 32px page margins.
- **Mobile (< 768px):** 4-column grid with 16px (`1rem`) gutters and 24px (`1.5rem`) margins.
- **Maximum Content Width:** Product showcases constrain to a max container width of 1440px to preserve editorial balance on ultra-wide screens.

### Spatial Rhythms
- Section vertical spacing respects an expanded cadence: 80px to 120px between major merchandising vignettes.
- Product visual groupings utilize tighter internal gaps (`space-xs` to `space-sm`) to lock labels to imagery while separating unrelated products via `space-xl`.

## Elevation & Depth

This design system avoids multi-tiered drop shadows in favor of **structural planar layering** and **tactile flatness**.

- **Cards and In-Page Surfaces:** Grounded entirely by flat surface contrast and a crisp 1px hairline border (`hairline`). Standard product cards, collection grids, and modules cast **no drop shadows**.
- **Floating Overlays & Drawers:** Slide-over cart drawers, quick-view modals, and flyout navigation use a single, ultra-diffused atmospheric shadow to lift them cleanly off the ground plane:
  - `box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04);` (Light themes)
  - `box-shadow: 0 24px 64px -16px rgba(0, 0, 0, 0.60), 0 1px 2px rgba(0, 0, 0, 0.3);` (Midnight theme)
- **Modal Backdrops:** Blurred scrims (`backdrop-filter: blur(8px)`) with 35% opacity surface tinting keep the context visible beneath without introducing noise.

## Shapes

The geometry strikes a curated contrast between architectural framing and organic human touchpoints:
- **Cards, Containers, & Imagery:** Strictly constrained to `12px` border radius (`rounded-lg` token variant) for a tailored, architectural silhouette.
- **Hairlines:** 1px solid borders (`hairline`) accompany all containers, separating imagery from backgrounds cleanly.
- **Interactive Action Elements:** Primary, secondary, and tertiary buttons, filter chips, and pill badges use full pill geometry (`border-radius: 9999px`) to invite touch and establish quick affordance recognition.
- **Form Controls:** Text inputs, selects, and textareas use an 8px radius (`rounded-md`), pairing cleanly with adjacent 12px cards and 9999px action buttons.

## Components

### 1. Buttons
- **Touch Target Accessibility:** All buttons must uphold a strict minimum bounding target of `44px` height on mobile and desktop.
- **Primary Button:** Fully pill-shaped (`rounded-full`), filled with `primary-button` color and `primary-button-text` label. Padding: `14px 28px` (height 48px). Typography: `label-md`. Slight opacity transition (`opacity: 0.9`) on hover; no heavy skeuomorphic bounce.
- **Secondary Button:** Fully pill-shaped, 1px solid hairline (`hairline`) border, transparent background, text in `ink`. On hover: surface fill transitions to `surface`.
- **Tertiary/Ghost:** 44px min touch target, text in `ink`, underlined by a 1px baseline offset by 4px.

### 2. Product Merchandise Cards
- **Structure:** Card surface fill (`card`), 12px border radius, 1px `hairline` border, zero shadow.
- **Imagery:** 3:4 aspect ratio with subtle zoom on hover (scale 1.02 over 400ms ease-out). No roundness on the top inner corners that clashes with the outer border—overflow hidden applied to card wrapper.
- **Content Block:** Internal padding of `16px`. Product title in `headline-sm`, subtitle/fabric in `body-sm` (`ink-2`), and price aligned right or stacked below in `label-md` (`ink`).
- **Forbidden:** No automated star ratings, review counters, or "Hurry, 2 left!" flags.

### 3. Badges & Chips
- **Status/Edition Badges:** Micro pill-shaped capsules (`rounded-full`), padding `4px 10px`, font `label-caps`. For "Pre-order" or "Limited Archive", use `surface` background with `ink` text. For "Archive Sale", use soft tinted alert wash with `sale-alert` text.
- **Filter Chips:** Pill-shaped, 36px height (padded with a 44px invisible tap target for accessibility). 1px border. Selected state swaps fill to `primary-button` with `primary-button-text`.

### 4. Input Fields & Selectors
- **Height & Sizing:** 48px height, 8px border radius, background in `card`.
- **Borders:** 1px hairline border (`hairline`). Focus state transitions cleanly to 1.5px solid `ink` without colored glow rings.
- **Labels:** Floated above input using `label-caps` in `ink-2`. Placeholder text in `ink-2` at 60% opacity.

### 5. Checkboxes & Radio Buttons
- Bounding box 20x20px housed in a 44x44px touch area.
- Radio is circular, Checkbox has a 3px radius. Active fill takes `primary-button` with an interior white mark. 1px hairline unselected stroke.

### 6. Curated Editorial Modules (Lookbook Grid & Spec Drawers)
- **Lookbook Tile:** Asymmetric grid card pairing lifestyle editorial photography alongside technical garment details. Hairline divider lines seamlessly bisect photos and text.
- **Garment Specification Drawer:** Slide-out panel, surface fill `card`, bounded by a 1px left hairline and diffused atmospheric shadow, laying out fabric mills, weight (gsm), and care instructions in `body-md`.
