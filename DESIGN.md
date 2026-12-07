---
version: alpha
name: Inngest Dark Ops
description: A high-contrast developer brand system with bold editorial type, crisp code accents, and minimal chrome.
colors:
  primary: "#f65c4f"
  secondary: "#f6f6f6"
  tertiary: "#0c0a09"
  neutral: "#1c1c1c"
  surface: "#ffffff"
  on-surface: "#f6f6f6"
  error: "#f65c4f"
  background: "#0c0a09"
  border: "#374151"
  muted: "#9ca3af"
  success: "#4ade80"
  primary-20: "#f65c4f33"
  primary-40: "#f65c4f66"
  surface-contrast: "#ffffff"
typography:
  headline-display:
    fontFamily: "WhyteV1"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: "86px"
    letterSpacing: "-1.44px"
  headline-lg:
    fontFamily: "Whyte Inktrap"
    fontSize: "49px"
    fontWeight: 400
    lineHeight: "50px"
    letterSpacing: "-0.4px"
  headline-md:
    fontFamily: "WhyteV1"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: "48px"
    letterSpacing: "-0.88px"
  headline-sm:
    fontFamily: "CircularXX"
    fontSize: "23px"
    fontWeight: 400
    lineHeight: "28px"
    letterSpacing: "0px"
  body-lg:
    fontFamily: "CircularXX"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
    letterSpacing: "0px"
  body-md:
    fontFamily: "CircularXX"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "0px"
  body-sm:
    fontFamily: "CircularXX"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0px"
  label-lg:
    fontFamily: "WhyteMonoV1"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "0.8px"
  label-md:
    fontFamily: "WhyteMonoV1"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.6px"
  label-sm:
    fontFamily: "CircularXX"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0px"
  code-md:
    fontFamily: "WhyteMonoV1"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0.4px"
  code-sm:
    fontFamily: "WhyteMonoV1"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0.4px"
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  xs: 6px
  sm: 20px
  md: 36px
  lg: 64px
  xl: 120px
components:
  button-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "0px 20px"
    height: "32px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "0px 20px"
    height: "32px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
  input:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  chip:
    backgroundColor: "{colors.primary-20}"
    textColor: "{colors.primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  code-block:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.code-md}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Inngest Dark Ops

## Overview
This system feels technical, confident, and slightly theatrical: a dark developer canvas punctuated by bright coral accents and luminous white type. It targets builders and engineering teams, so clarity and trust matter more than decoration. The tone is spacious but information-rich, with strong contrast and a newsroom/editorial sense of urgency.

## Colors
- **Primary (#f65c4f):** A vivid coral red used for calls to action, status highlights, emphasis in code, and the animated energy of the brand. It should feel urgent and modern without becoming neon.
- **Secondary (#f6f6f6):** The main text color on dark surfaces. It reads as soft white rather than pure white, keeping the interface crisp but less harsh.
- **Tertiary (#0c0a09):** The near-black background and base surface for the whole experience. It creates the deep, cinematic contrast that makes the accent color feel louder.
- **Neutral (#1c1c1c):** A dark neutral for subtle containers, overlays, and low-contrast UI layers when a slightly lighter tone than the page background is needed.
- **Surface (#ffffff):** Used sparingly for inverted buttons and high-contrast chips. White elements act as a sharp visual reset against the dark shell.
- **On-surface (#f6f6f6):** Default foreground text on dark panels and cards.
- **Border (#374151):** Muted structural lines for cards, code panes, and separators.
- **Muted (#9ca3af):** Support text and secondary metadata.
- **Success (#4ade80):** A green status accent for “completed” states and positive runtime feedback.
- **Primary-20 (#f65c4f33) / Primary-40 (#f65c4f66):** Translucent coral layers for pills, badges, and code callouts that need emphasis without filling the whole block.

## Typography
The site combines three typographic personalities: a dramatic display family, a clean sans, and a monospaced coding voice. Headlines use WhyteV1 and Whyte Inktrap for a sharp editorial feel, with large sizes, light weight, and tight negative tracking that creates a premium, poster-like presence. Body copy and navigation lean on CircularXX for readability, while labels and code-like UI elements use WhyteMonoV1 to reinforce the developer tooling aesthetic.

Uppercase text is common in labels, nav items, and section tags, usually with slightly expanded letter spacing to feel technical and precise. Use `headline-display` for hero statements, `headline-lg` for secondary hero or marketing headings, `headline-md` for section headers, and `headline-sm` for smaller feature titles. Use `body-md` and `body-sm` for explanatory copy, `label-md` for buttons and nav actions, and `code-md` / `code-sm` for inline snippets and terminal-style surfaces.

## Layout
The layout is a wide, desktop-first composition with a large hero split into two columns: marketing copy on the left and code illustration on the right. Content sits in generous horizontal gutters, with substantial breathing room between the hero, trust logos, and lower sections. The rhythm follows a restrained scale: 6px for micro adjustments, then 20px, 36px, 64px, and 120px for increasingly structural spacing.

Sections should feel airy rather than dense, with plenty of negative space around major blocks. Use fixed, centered containers with broad max widths and asymmetric internal alignment when needed to support the editorial hero layout. Cards and panels should use modest internal padding rather than heavy framing, so the text remains the main visual weight.

## Elevation & Depth
The interface is intentionally flat, relying on contrast, borders, and tonal separation instead of shadows. The dark background acts as the base layer, while thin borders and translucent colored panels define hierarchy. Code snippets, chips, and hero callouts gain depth through color overlays rather than blur or drop shadow.

When a surface needs to feel active or selected, use a thin outline or inset treatment instead of elevation. This keeps the design grounded, technical, and highly legible. Avoid soft shadows unless they are extremely subtle and functional.

## Shapes
The shape language is restrained and slightly architectural. Most interactive elements use small radii in the 6px to 8px range, which keeps the interface crisp without looking harsh. Pills and status badges are fully rounded for contrast, while primary buttons remain compact and boxy.

Use `rounded.md` for primary controls, `rounded.lg` for cards and code blocks, and `rounded.full` for chips and status pills. The overall feel should stay clean and exact, not bubbly or playful.

## Components
Buttons should be compact and high-contrast. `button-primary` is a white button with dark text, used for the strongest conversion action; it should feel deliberate and premium, with `label-md` typography and a 32px height. `button-secondary` uses the coral primary color with light text for the main CTA treatment seen in the hero. `button-tertiary` is text-only for navigation and utility links.

Hover states should preserve clarity rather than add motion-heavy decoration. For emphasis, `button-primary-hover` can switch to coral or use a stronger accent treatment, but keep the form simple and the text legible. Buttons should stay horizontally tight with 20px side padding and minimal vertical chrome.

Cards and code panels should be dark, bordered, and mostly flat. Use `card` and `code-block` for containers with subtle structural separation, 16px padding, and `rounded.lg`. Code surfaces should use mono typography and rely on syntax-color accents only where needed. Avoid heavy gradients or glass effects.

Inputs should follow the same dark-surface treatment as cards, with borders or inset edges for focus. Keep them compact, text-forward, and consistent with the code-led aesthetic. Use `input` for any field, search box, or form control that needs to feel native to the system.

Chips and badges are important for runtime status and messaging. Use `chip` for small rounded pills like “Completed” or timing indicators, with translucent coral or green backgrounds and uppercase or monospaced microcopy. They should be visually light, never as dominant as primary buttons.

Lists, nav items, and trust logos should stay understated and aligned on a clean baseline. Use muted foregrounds by default, reserving the primary color for active states, links, or selected labels. Code highlights should be used sparingly to draw attention to specific function names, verbs, or status values.

## Do's and Don'ts
- Do keep the UI dark, spacious, and high-contrast.
- Do use coral as the single dominant accent for actions and highlights.
- Do favor editorial headline typography with restrained body copy.
- Do preserve monospaced labels for buttons, nav, and code-adjacent elements.
- Do use borders and tonal fills for hierarchy instead of shadows.
- Don't introduce bright secondary accent colors that compete with coral.
- Don't round everything heavily; keep most shapes compact and precise.
- Don't make buttons large, soft, or overly decorative.