---
name: Ceylon Wedding
colors:
  surface: '#fff8f5'
  surface-dim: '#e1d8d4'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2ed'
  surface-container: '#f5ece7'
  surface-container-high: '#efe6e2'
  surface-container-highest: '#e9e1dc'
  on-surface: '#1e1b18'
  on-surface-variant: '#504443'
  inverse-surface: '#34302c'
  inverse-on-surface: '#f8efea'
  outline: '#827472'
  outline-variant: '#d4c3c1'
  surface-tint: '#775653'
  primary: '#775653'
  on-primary: '#ffffff'
  primary-container: '#b8928e'
  on-primary-container: '#472c29'
  inverse-primary: '#e6bdb8'
  secondary: '#5e5f5d'
  on-secondary: '#ffffff'
  secondary-container: '#e0e0dd'
  on-secondary-container: '#626361'
  tertiary: '#715856'
  on-tertiary: '#ffffff'
  tertiary-container: '#b29491'
  on-tertiary-container: '#422e2b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#e6bdb8'
  on-primary-fixed: '#2c1513'
  on-primary-fixed-variant: '#5d3f3c'
  secondary-fixed: '#e3e2e0'
  secondary-fixed-dim: '#c7c6c4'
  on-secondary-fixed: '#1a1c1a'
  on-secondary-fixed-variant: '#464745'
  tertiary-fixed: '#fddbd7'
  tertiary-fixed-dim: '#dfbfbc'
  on-tertiary-fixed: '#291715'
  on-tertiary-fixed-variant: '#58413f'
  background: '#fff8f5'
  on-background: '#1e1b18'
  surface-variant: '#e9e1dc'
typography:
  headline-xl:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-gap: 80px
---

## Brand & Style

The brand identity is rooted in **Atmospheric Minimalism**. It aims to evoke a sense of timeless romance, professional curation, and high-end exclusivity. The target audience—engaged couples and luxury wedding vendors—expects a digital environment that feels as intentional and bespoke as a physical wedding invitation.

This design system utilizes a blend of **Minimalism** and **Editorial Design**. By prioritizing generous white space, we allow high-resolution photography to serve as the primary visual driver. The interface acts as a quiet, sophisticated frame for the art of photography, avoiding clutter to maintain a premium, serene user experience.

## Colors

The color palette is derived from the natural, desaturated tones of the dusty rose logo. 

- **Primary (Dusty Rose):** Used for key brand moments, primary actions, and subtle accents. It provides warmth without being overwhelming.
- **Secondary (Warm White):** This is the foundation of the design system, used for backgrounds to create an "airy" and "paper-like" feel that is softer than pure white.
- **Tertiary (Muted Mauve):** A deeper, more grounded version of the rose, used for hover states and secondary UI elements to provide depth.
- **Neutral (Charcoal):** Reserved exclusively for typography and iconography to ensure high legibility and a sense of "ink on paper" classicism.

## Typography

The typographic hierarchy relies on a classic serif and sans-serif pairing. **Noto Serif** provides the editorial authority required for a high-end marketplace, while **Manrope** offers a balanced, modern clarity for functional interface elements.

Headlines should be treated with generous leading (line height) to maintain the airy aesthetic. For labels and small metadata, use uppercase tracking to inject a sense of luxury boutique styling. Avoid heavy font weights; the "premium" feel is achieved through the contrast of scale and whitespace rather than thickness.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model for desktop to ensure a curated, centered viewing experience that mirrors a luxury magazine layout. 

- **Grid:** A 12-column grid with a maximum container width of 1280px.
- **Rhythm:** Spacing follows an 8px incremental scale. However, for section transitions, favor larger gaps (80px+) to emphasize the minimalist, "less is more" philosophy.
- **Padding:** Elements within cards and containers should utilize generous internal padding (32px+) to prevent the UI from feeling cramped.

## Elevation & Depth

Depth is communicated through **Ambient Shadows** and **Tonal Layers** rather than traditional heavy drop shadows. 

Shadows should be exceptionally soft, using a high blur radius and very low opacity (typically 4-6%). To maintain the warmth of the brand, shadows should be slightly tinted with the primary Dusty Rose hex code rather than pure black. This creates a "lifted" effect that feels natural and organic. Use "Surface-on-Surface" techniques, where elements are separated by subtle shifts in background tone (e.g., a slightly more mauve-tinted white surface on top of a warm white background).

## Shapes

The shape language is **Soft (0.25rem)**. This choice strikes a balance between the architectural precision of sharp corners and the overly casual nature of fully rounded elements. 

- **Small Components:** Buttons and input fields use a consistent 4px radius.
- **Large Components:** Image containers and cards may use `rounded-lg` (8px) to soften the visual impact of large photography blocks.
- **Buttons:** Maintain a rectangular silhouette with soft corners to preserve a sophisticated, "tailored" appearance.

## Components

- **Buttons:** Primary buttons use a solid Charcoal background with Warm White text for maximum contrast. Secondary buttons use a Dusty Rose border with Charcoal text. Keep padding generous and text centered.
- **Input Fields:** Use "Ghost" inputs—transparent backgrounds with a thin 1px border in a muted tone. Labels should sit above the field in the `label-sm` style.
- **Cards:** Photography is the hero. Cards should have no borders; instead, use a subtle ambient shadow on hover. Text within cards should be minimal—typically just the photographer's name (Serif) and location (Sans-serif).
- **Chips/Tags:** Use a soft Mauve background with a slight transparency (10-15% alpha) to categorize photography styles (e.g., "Fine Art," "Documentary") without distracting from the imagery.
- **Checkboxes & Radios:** Use a custom-styled circular radio and soft-square checkbox in the Dusty Rose primary color.
- **Additional Components:** Implement a "Portfolio Masonry" grid for photographer galleries to allow for varied aspect ratios, maintaining the editorial feel.