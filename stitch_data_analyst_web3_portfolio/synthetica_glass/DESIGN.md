---
name: Synthetica Glass
colors:
  surface: '#13131b'
  surface-dim: '#13131b'
  surface-bright: '#393842'
  surface-container-lowest: '#0d0d16'
  surface-container-low: '#1b1b23'
  surface-container: '#1f1f28'
  surface-container-high: '#292932'
  surface-container-highest: '#34343d'
  on-surface: '#e4e1ed'
  on-surface-variant: '#c6c5d7'
  inverse-surface: '#e4e1ed'
  inverse-on-surface: '#303039'
  outline: '#908fa0'
  outline-variant: '#464555'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#0e00aa'
  primary-container: '#5b5fef'
  on-primary-container: '#f9f6ff'
  inverse-primary: '#474adb'
  secondary: '#4ce086'
  on-secondary: '#00391a'
  secondary-container: '#00b561'
  on-secondary-container: '#003e1d'
  tertiary: '#ffb955'
  on-tertiary: '#452b00'
  tertiary-container: '#9d6600'
  on-tertiary-container: '#fff6ef'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#05006c'
  on-primary-fixed-variant: '#2c2cc3'
  secondary-fixed: '#6dfda0'
  secondary-fixed-dim: '#4ce086'
  on-secondary-fixed: '#00210d'
  on-secondary-fixed-variant: '#005229'
  tertiary-fixed: '#ffddb4'
  tertiary-fixed-dim: '#ffb955'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#633f00'
  background: '#13131b'
  on-background: '#e4e1ed'
  surface-variant: '#34343d'
typography:
  display-lg:
    fontFamily: DM Serif Display
    fontSize: 72px
    fontWeight: '400'
    lineHeight: 80px
    letterSpacing: -0.02em
  display-md:
    fontFamily: DM Serif Display
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
  headline-lg:
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: DM Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The design system is a high-fidelity framework for a Data Analyst Portfolio, merging the immersive depth of spatial computing with the rigorous structure of enterprise data tools. The brand personality is "Technical Elegance"—authoritative enough for institutional finance, yet progressive enough for the Web3 ecosystem.

The aesthetic utilizes a **Hybrid Glassmorphism** style. It leverages high-density backdrop blurs and "Acrylic" transparency (Fluent-inspired) to create a sense of depth, while maintaining the "Physicality" of Material Design through clear information hierarchy and card-based containers. The interface should feel like a premium command center: airy, precise, and transparent.

## Colors
The system defaults to a **Dark Mode** environment to emphasize data visualizations and mesh gradients. 

- **Primary (Indigo):** Used for focus states, primary actions, and branding accents.
- **Success/Live (Mint):** Reserved for "Live" data feeds, status indicators, and positive growth metrics.
- **Highlight (Amber):** Used sparingly for critical insights, "Deep Dive" callouts, and curated highlights.
- **Neutral/Surface:** The background is a deep charcoal-navy. Surfaces utilize tiered transparency levels (80% to 40% opacity) to create the "Acrylic" effect.
- **Mesh Gradients:** Use a mixture of Primary and Secondary colors at 15% opacity as background "blobs" to provide organic movement behind the glass layers.

## Typography
The typographic system creates a tension between editorial sophistication and technical precision.

- **DM Serif Display:** Used for hero titles and major section headers. It provides a "Premium Publication" feel that balances the high-tech UI.
- **DM Sans:** The workhorse for all UI elements, body copy, and secondary headings. It ensures legibility within dense data environments.
- **DM Mono:** Strictly for data points, ENS addresses, code snippets, and metadata labels. It reinforces the "analyst" persona.

## Layout & Spacing
This design system utilizes an **8pt Grid System** for absolute consistency.

- **Layout Model:** A 12-column fluid grid for desktop with a maximum container width of 1440px. 
- **Sidebars:** Influence from Microsoft Fluent suggests a fixed 280px left-hand sidebar for navigation in data-heavy dashboard views.
- **Safe Areas:** Cards and glass containers should maintain a minimum of 24px internal padding (`md`) to allow the background blurs to breathe.
- **Adaptation:** On mobile, the 12-column grid collapses to a 4-column grid. The floating navbar transitions from a top-bar to a bottom-docked glass pill.

## Elevation & Depth
Elevation is communicated through **Z-axis Layering** and **Transparency**, not heavy black shadows.

1.  **Level 0 (Floor):** The `#0F1117` background with animated mesh gradients.
2.  **Level 1 (Sub-surface):** Standard cards with a 40% opacity background and `backdrop-filter: blur(20px)`.
3.  **Level 2 (Floating):** Navigation bars and Modals. These use `backdrop-filter: blur(40px)` and a subtle "inner glow" via a 1px top-border at 20% white opacity.
4.  **Stroke:** Every interactive element must have a `1px` solid border (`glass_stroke_hex`) to define the edge against the background, simulating the "precise borders" of Fluent and Material.

## Shapes
The shape language is "Soft-Modern." 

- **Cards & Containers:** Use `rounded-lg` (16px / 1rem) for a friendly but professional appearance.
- **Interactive Elements:** Buttons and Input fields use `rounded-lg`.
- **Badges/Tags:** Use the `pill-shaped` (Full round) setting to distinguish metadata from actionable components.
- **Icons:** Use SF-style thin-weight (0.75px to 1px) outlines with slightly rounded terminals to match the font geometry.

## Components

### Floating Navbar
A centered, pill-shaped container. Background: `rgba(26, 29, 38, 0.6)`. Backdrop Blur: `32px`. Border: `1px solid rgba(255, 255, 255, 0.1)`. Icons inside are Indigo when active.

### Data Cards
High-contrast containers with a solid 1px border. The header should use `label-sm` for the category and `headline-lg` for the primary metric. Include a "Micro-chart" sparkline (Primary color) at the bottom of the card.

### Interactive Chart Containers
Charts should use a custom color scale derived from the Primary (Indigo) and Success (Mint). Tooltips must be "Acrylic" (Glassmorphism) to ensure the background data remains partially visible.

### Web3 Badge Carousels
Horizontal scrolling lists of tokens/badges. Each badge is a circular glass element with a 1px white border. ENS signals or Wallet connections should be styled with `label-mono` and a small "Live" Mint-colored dot.

### Buttons
- **Primary:** Solid Indigo with a white label. 
- **Glass (Secondary):** Transparent background, 1px white border, and a subtle hover state that increases the backdrop blur intensity.