---
name: "PSYKAI Editorial Noir"
description: "A cinematic, dark-mode editorial and scientific research library design system combining high-contrast serif typography, obsidian surfaces, warm ivory ink, and restrained deep crimson accents."
---

## Overview

PSYKAI is an intelligent psychology content discovery and recommendation platform that feels like entering a fascinating world of psychological mysteries, behavioural science, hidden motives, and subconscious decisions. The visual identity merges a premium editorial magazine, a psychological thriller, and a scientific research library.

Designed exclusively in deep nocturnal dark mode, the system relies on generous negative space, razor-sharp 1px structural rules, dramatic monochromatic imagery, and selective crimson emphasis. It strictly avoids neon hues, purple/blue AI gradients, glassmorphism, glowing buttons, and wellness-app softness.

## Colors

The palette is anchored in obsidian blacks, charcoal elevation steps, warm ivory typography, and restrained crimson accents used solely for focal interactions, scientific markers, and editorial emphasis.

- **Primary (`#8B1015`):** Deep crimson used for primary action controls (such as the hero search submit arrow), editorial rule markers, and active states.
- **Highlight Red (`#B51F26`):** Elevated crimson used for hover states and restrained interactive emphasis.
- **Secondary / Ivory (`#F5EFE6`):** Warm editorial ivory for primary text, headlines, and high-contrast primary pill/rectangular actions (such as "Join Free").
- **Surfaces (`#090909`, `#121212`, `#191919`):** Step outward subtly from pure obsidian canvas (`#090909`) to secondary section bands (`#121212`) and elevated editorial cards (`#191919`).
- **Borders (`#303030`):** Hairline structural dividers that organize content without heavy shadows.

```yaml
colors:
  primary: "#8B1015"
  on-primary: "#F5EFE6"
  deep-crimson: "#8B1015"
  highlight-red: "#B51F26"
  accent: "#B51F26"
  on-accent: "#F5EFE6"
  secondary: "#F5EFE6"
  on-secondary: "#090909"
  ivory: "#F5EFE6"
  background: "#090909"
  on-background: "#F5EFE6"
  surface: "#090909"
  on-surface: "#F5EFE6"
  surface-container-low: "#121212"
  surface-secondary: "#121212"
  surface-container: "#191919"
  surface-elevated: "#191919"
  surface-container-high: "#222222"
  on-surface-variant: "#CBC6BD"
  text-secondary: "#CBC6BD"
  outline: "#303030"
  outline-variant: "#242424"
  primary-20: "#680008"
  primary-30: "#8E1317"
  primary-40: "#B02D2B"
  neutral-10: "#1C1B1B"
  neutral-20: "#313030"
  neutral-60: "#929090"
  neutral-80: "#C9C6C5"
```

## Typography

High-contrast editorial serif typography establishes intellectual authority and cinematic tension, paired with clean geometric sans-serif body copy and precision monospace scientific annotations.

- **Display & Headlines (`Playfair Display`):** Used for the PSYKAI wordmark, hero display headline (with selective italic emphasis on key psychological words like *thoughts*), and major section titles.
- **Editorial Headings (`Cormorant Garamond`):** Used for curated collection titles, editorial subheadings, and literary quotes.
- **Body & UI (`Inter`):** Used for navigation links, descriptions, search inputs, and author attributions.
- **Scientific Annotations (`IBM Plex Mono`):** Used for uppercase category labels, figure callouts (`FIG. 01 / GAZE`), eye-tracking coordinates, and research metadata.

```yaml
typography:
  display-xl:
    fontFamily: "Playfair Display"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 68px
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.015em
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.015em
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.005em
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0em
  title-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0em
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0em
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0em
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0em
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.12em
  label-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.12em
```

## Layout & Spacing

The desktop layout targets a 1440px canvas with a centered max-width editorial container (`1320px`) and generous horizontal margins (`60px` on desktop, `24px` on mobile). Sections are separated by 1px `#303030` horizontal rules and generous vertical breathing room (`64px`–`96px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section: 72px
  section-lg: 96px
  page-margin: 60px
```

## Elevation & Depth

Hierarchy is established purely through tonal surface stepping (`#090909` -> `#121212` -> `#191919`), crisp 1px `#303030` structural borders, and dark vignette scrims on photographic imagery. Drop shadows and backdrop blurs are intentionally omitted to preserve an ink-on-dark-paper editorial feel.

## Shapes

Sharp, architectural corners reinforce editorial seriousness and psychological precision. Cards, search bars, and buttons use crisp 0px–2px corners; excessively rounded cards and pill-shaped containers are avoided.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  lg: 4px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, deliberate, and tactile. Card thumbnails scale subtly (`1.04x`) on hover within overflow-hidden frames; links reveal crisp 1px underline transitions; interactive borders shift from `#303030` to `#8B1015` or `#B51F26`. Nothing bounces, pulses, or glows.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  image-zoom:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

PSYKAI speaks with the quiet authority of an investigative editorial journal and behavioural research archive. Copy is concise, evocative, and intellectually respectful—never preachy, gamified, or wellness-oriented.

- **Tone:** Curious, analytical, cinematic, understated.
- **Capitalisation:** Sentence case for headlines and buttons ("Who's shaping your *thoughts*?", "Join free", "Sign in"); uppercase with wide tracking (`IBM Plex Mono`) for scientific labels, categories, and figure annotations ("THE PSYCHOLOGY LIBRARY", "FIG. 01 / GAZE", "BOOK", "RESEARCH").
- **Restraint:** Avoid buzzwords, habit-tracking language, streaks, or coaching promises. Focus purely on discovery, curiosity, and human behaviour.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
