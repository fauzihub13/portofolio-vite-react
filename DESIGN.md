---
version: alpha
name: OpenScale Dark
description: A high-contrast dark landing page for AI infrastructure with crisp editorial typography and subtle neon energy.
colors:
  primary: "#ededed"
  secondary: "#34e3a0"
  tertiary: "#8a8a8a"
  neutral: "#121212"
  surface: "#1a1a1a"
  on-surface: "#ededed"
  error: "#ff5a5f"
  border: "#374151"
  accent-glow: "#34e3a066"
typography:
  headline-display:
    fontFamily: Stack Sans Notch Variable
    fontSize: 56px
    fontWeight: 300
    lineHeight: 62px
    letterSpacing: 0px
  headline-lg:
    fontFamily: Stack Sans Notch Variable
    fontSize: 44px
    fontWeight: 300
    lineHeight: 48px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: Stack Sans Notch Variable
    fontSize: 24px
    fontWeight: 200
    lineHeight: 26px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Inter Variable
    fontSize: 18px
    fontWeight: 200
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter Variable
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: -0.04px
  body-md:
    fontFamily: Inter Variable
    fontSize: 14px
    fontWeight: 200
    lineHeight: 20px
    letterSpacing: -0.08px
  body-sm:
    fontFamily: Inter Variable
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: -0.02px
  label-lg:
    fontFamily: Inter Variable
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: Inter Variable
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: Geist Mono Variable
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.08em
  overline:
    fontFamily: Geist Mono Variable
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.12em
rounded:
  none: 0px
  sm: 2px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 28px
  lg: 48px
  xl: 120px
components:
  button-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "40px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "40px"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "40px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 8px"
  nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    padding: "8px 12px"
  badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
---

## Overview

OpenScale feels like a premium developer-facing product: serious, fast, and slightly cinematic. The page uses a very dark canvas, restrained copy, and a few bright accent moments to suggest performance, confidence, and technical depth. Overall the tone is professional and high-contrast, with just enough glow and motion energy to keep the experience from feeling sterile.

## Colors

- **Primary (#EDEDED):** The main text and bright neutral used for headlines, body copy, and key UI surfaces in contrast with the dark background.
- **Secondary (#34E3A0):** A vivid mint-green accent used for status cues, selected states, and subtle glow effects that signal speed and innovation.
- **Tertiary (#8A8A8A):** A muted gray for secondary copy, supportive navigation text, and de-emphasized information.
- **Neutral (#121212):** The core background color, creating the near-black stage that makes text and accents feel luminous.
- **Surface (#1A1A1A):** A slightly lifted dark surface for buttons, cards, and overlays so components separate from the background without breaking the monochrome mood.
- **On-surface (#EDEDED):** The default readable text color on dark controls and panels.
- **Border (#374151):** A cool dark border used sparingly to outline cards, buttons, and framed sections without adding visual noise.
- **Accent-glow (#34E3A066):** A translucent version of the mint accent used for ambient highlights, glow blooms, and atmospheric depth.

## Typography

The system mixes two families: Stack Sans Notch Variable for expressive headlines and Inter Variable for practical UI and body copy. Headlines are light-weight, spacious, and editorial, with large sizes and tight optical contrast to create a premium SaaS feel. Body text is smaller and more utilitarian, while labels and navigation use medium weight for clarity. Uppercase microcopy and overlines should feel restrained and technical; the mono style is ideal for small meta labels like the “backed by” marker.

## Layout

The layout is centered and wide, with a strong hero-first composition and generous vertical breathing room. Use a fixed-max-width content column with large outer gutters, then allow decorative glows and background texture to extend beyond the container for atmosphere. Spacing follows a sparse rhythm: 8px and 16px for fine adjustments, 28px for content groups, 48px for major section separation, and 120px for large page breaks. Sections should remain visually airy and horizontally centered, with compact controls clustered under the hero copy.

## Elevation & Depth

Depth is created mostly through contrast, borders, and glow rather than heavy shadow. Controls and cards rely on thin outlines, subtle surface shifts, and occasional inset treatment instead of raised material shadows. The hero background uses soft radial color blooms and faint texture to imply motion and scale, while interactive elements are framed with crisp edges for precision.

## Shapes

The shape language is mostly architectural and sharp. Buttons, cards, and inputs use minimal radius or square corners, reinforcing the engineering-driven tone. Rounded treatment should be reserved for small badges, chips, or occasional soft utilities; the overall feel should remain precise, not playful.

## Components

Buttons should feel compact, precise, and high-contrast. Use `button-primary` for the main CTA and `button-secondary` for supporting actions; both should stay 40px tall with 12px by 20px padding and squared corners. Hover states can brighten toward `button-primary-hover`, which inverts the treatment into a lighter surface with dark text. `button-link` is reserved for nav and inline actions, with no container chrome and understated text decoration.

Cards should use the `card` treatment: dark surface, 1px border, modest 8px radius, and 16px padding. Keep card contents tightly organized and avoid heavy shadows. Inputs should match the same dark surface language as buttons and cards, with clean borders and a 40px height. Chips and badges should be small, readable, and utility-driven; use `chip` for status labels and `badge` for high-signal markers like “NEW.” Navigation items should stay text-only and quiet, with clear spacing rather than boxed buttons.

## Do's and Don'ts

- Do keep the UI mostly monochrome and let the mint accent signal emphasis, status, and momentum.
- Do use large, light-weight headlines with careful line breaks to preserve the editorial hero composition.
- Do keep buttons and inputs crisp, compact, and mostly square rather than overly rounded.
- Do preserve generous negative space around primary messaging so the page feels premium and fast.
- Don't introduce bright saturated colors beyond the mint accent unless they support a clear functional meaning.
- Don't use heavy drop shadows or glassmorphism; depth should come from borders, tonal steps, and glow.
- Don't make body text too large or too dense; the system depends on calm, understated copy hierarchy.
- Don't over-round cards, pills, or navigation elements; the brand should remain sharp and technical.