---
version: alpha
name: Making Software
description: A quiet editorial system with a bright digital accent, combining bookish serif text and technical monochrome diagrams.
colors:
  primary: "#1E4CFF"
  secondary: "#000000"
  tertiary: "#FBFBFB"
  neutral: "#E5E7EB"
  surface: "#FBFBFB"
  on-surface: "#000000"
  error: "#D64545"
  primary-60: "#6D8CFF"
  primary-70: "#9BB0FF"
typography:
  headline-display:
    fontFamily: "ui-sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: "38px"
    letterSpacing: "0px"
  headline-lg:
    fontFamily: "ui-sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: "31px"
    letterSpacing: "0px"
  headline-md:
    fontFamily: "arizona"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "0px"
  headline-sm:
    fontFamily: "ui-sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0px"
  body-lg:
    fontFamily: "arizona"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "26px"
    letterSpacing: "0px"
  body-md:
    fontFamily: "arizona"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "0px"
  body-sm:
    fontFamily: "arizona"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "0px"
  label-lg:
    fontFamily: "ui-sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0px"
  label-md:
    fontFamily: "ui-sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "18px"
    letterSpacing: "0px"
  label-sm:
    fontFamily: "ui-sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.04em"
  caption:
    fontFamily: "departureMono"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "24px"
  md: "32px"
  lg: "44px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "40px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  chip:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  rule:
    backgroundColor: "{colors.neutral}"
    height: "1px"
---

# Making Software

## Overview
This system feels like a printed technical manual translated into a website: calm, intellectual, and lightly nostalgic, with one vivid electric-blue accent that gives it a digital edge. The audience appears to be readers, designers, and software builders who value clarity and explanation over marketing polish. Overall the tone is spacious, editorial, and precise, with strong contrast and generous breathing room.

## Colors
- **Primary (#1E4CFF):** A vivid electric blue used for the most expressive accents, especially the large title treatment, diagrams, labels, and structural callouts. It carries the brand’s technological personality and should be used sparingly for emphasis.
- **Secondary (#000000):** Deep black for body text, headings, and functional UI elements. It provides the strong editorial contrast that makes the page feel book-like and disciplined.
- **Tertiary (#FBFBFB):** Near-white used as the primary page and component surface. It keeps the system airy and lets line art and typography stay crisp.
- **Neutral (#E5E7EB):** A soft cool gray for subtle dividers, borders, and low-contrast structural rules. It supports hierarchy without introducing visual noise.
- **Surface (#FBFBFB):** The main canvas color for pages, cards, and panels. It is intentionally almost identical to tertiary so surfaces feel uninterrupted and quiet.
- **On-surface (#000000):** The default content color on light surfaces. Use it for readable text and iconography.
- **Error (#D64545):** Reserved for warnings, destructive actions, and validation states. It should remain rare so it does not compete with the blue accent.
- **Primary-60 (#6D8CFF) / Primary-70 (#9BB0FF):** Softer blue ramps for hover states, secondary diagrams, or lighter annotation layers when the electric blue needs attenuation.

## Typography
The system uses a mixed typographic voice: a geometric sans-serif for titles and labels, and a serif face for reading content. The result feels like an art-book or reference manual where headings are functional and the prose is authoritative.

- **Headlines:** `headline-display` and `headline-lg` use `ui-sans-serif` with strong weight and tight, upright forms. They are best for page titles, section headers, and prominent UI labels that need to feel technical and direct.
- **Subheads:** `headline-md` balances the system by using `arizona` at a medium weight. It works well for in-article headings, figure labels, and supporting hierarchy inside editorial layouts.
- **Body copy:** `body-lg`, `body-md`, and `body-sm` use `arizona` with comfortable line heights for long-form reading. This family supports the page’s bookish tone and should remain the default for paragraph text.
- **Labels and UI text:** `label-lg`, `label-md`, and `label-sm` are sans-serif and slightly more assertive than body copy. `label-sm` adds modest letter spacing for compact navigation, captions, and meta labels.
- **Monospace captions:** `caption` uses `departureMono` with increased letter spacing, matching the technical annotation style seen in diagrams and figure references. Use it for figure IDs, marginal notes, and schematic callouts.
- **Case and spacing:** Title treatments can appear all-caps with tight tracking, but the body remains sentence case. Avoid overly wide letter spacing except for small technical labels and figure markers.

## Layout
The composition is editorial and grid-based, with large white margins and a disciplined multi-column rhythm. Content feels centered within a fixed-max-width page rather than stretched full-bleed, allowing text blocks and illustrations to breathe.

Use generous vertical spacing between sections, paragraphs, and figures; the provided scale suggests a rhythm of 8px, 24px, 32px, 44px, and 96px. Section breaks and figure groups should be separated with visible whitespace instead of heavy containers. Cards and callout blocks should stay modest, with 16px internal padding and clear alignment to the main content grid.

## Elevation & Depth
The interface is intentionally flat. Instead of shadows or layered chrome, hierarchy comes from contrast, typography scale, spacing, and fine borders. The page relies on line art, rules, and tonal differences to separate content, which keeps the experience quiet and print-like.

If a component needs depth, use subtle borders or inset cues only; do not introduce glossy shadows or floating panels. The visual language should remain crisp and diagrammatic.

## Shapes
The shape language is restrained and mostly rectilinear. Corners are soft but minimal, with `rounded.sm` and `rounded.md` used for controls and cards while most editorial elements stay sharp. This creates a precise, engineered feel rather than a playful or organic one.

Circles and technical diagrams are acceptable as illustrative exceptions, but the UI itself should favor rectangles, rules, and clean edges. Avoid oversized radii except for pill chips and status tags.

## Components
- **Primary button (`button-primary`):** Solid black fill with white text, compact 8px by 16px padding, and `rounded.sm`. It should feel dependable and understated rather than loud. Use for the main action only.
- **Secondary button (`button-secondary`):** Light surface background with black text and a subtle border. It can carry the same size as the primary button but should feel visually lighter and more editorial.
- **Tertiary button (`button-tertiary`):** Text-only and borderless. Use for inline actions, figure navigation, or low-emphasis links where a full button would be too heavy.
- **Buttons, states, and sizing:** Keep buttons at about 40px tall with consistent horizontal padding. Hover states should rely on tonal change rather than shadow; active states may darken the fill or slightly shift the blue accent if used in diagrams or nav.
- **Cards (`card`):** White or near-white panels with a 1px neutral border and `rounded.md`. Cards should have 16px padding and no shadow, preserving the flat, printed quality of the page.
- **Inputs (`input`):** Simple bordered fields with modest rounding and comfortable internal padding. They should match card surfaces and use body typography for legibility.
- **Chips (`chip`):** Small pill elements with full rounding, subtle fill, and compact label text. Use them for tags, figure labels, or status markers.
- **Rules and dividers (`rule`):** Thin neutral lines used to structure the page and separate content blocks. They should be quiet and never dominate the composition.
- **Figures and diagrams:** Technical illustrations should use the primary blue for outlines and annotations, with occasional lighter blue tints for secondary layers. Keep labels small, precise, and tightly aligned to the diagram grid.

## Do's and Don'ts
- Do keep the page airy, with large margins and substantial separation between text and figures.
- Do use black text and blue accents as the main contrast pair.
- Do favor serif body copy for long-form reading and sans-serif for headlines, labels, and controls.
- Do keep components flat, bordered, and restrained; let spacing do the hierarchy.
- Don't introduce heavy shadows, gradients, or glossy UI treatments.
- Don't overuse the primary blue; reserve it for emphasis, labels, and diagrammatic moments.
- Don't make buttons overly rounded or pill-shaped unless they are chips.
- Don't crowd text blocks or over-pack the layout; the system should feel like an editorial spread, not a dashboard.