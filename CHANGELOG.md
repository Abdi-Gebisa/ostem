## English-only festival edition
- Removed the unfinished second-language switch and selector.
- Set the interface to English only and clarified the language availability on the homepage.
- Updated the service-worker cache name so installed copies can fetch the revised interface.

# OSTEM v5.0 — Physics learning companion update

- Rebranded the product interface and PWA identity to **OSTEM**.
- Kept the platform exclusively focused on Physics.
- Added direct numeric input next to every continuous simulation slider.
- Synchronized number fields and sliders; clamped values to each model’s documented input range.
- Added mobile-sized touch targets and visible keyboard focus styling.
- Updated service-worker cache namespace to v5.
- Mirrored all web changes into `www/` for Capacitor.

## v5 — Physics learning companion
- Added offline Physics Tutor with curated topic explanations, equations, worked examples and hints.
- Added formula calculator for projectile range, Newton's second law, Ohm's law and kinetic energy.
- Added downloadable lab report builder.
- Added tutor entry points to navigation and home page.
- Clarified that a live generative AI tutor needs a secure backend and is not yet connected.

## OEB festival presentation refresh
- Reworked the homepage around the learning problem, the student's experiment journey, and the project's purpose.
- Removed the decorative scientist illustration and redundant promotional blocks; added a lightweight CSS motion visual instead.
- Kept the existing lab, simulations, navigation, practice, tutor, notes, and offline app files intact.
- Synchronized the root website and `www/` Capacitor copies.

## OEB Festival refinement
- Simplified the homepage wording and removed the extra lab-tools toolbar.
- Added an adjustable launch height to projectile motion, with the correct landing-time and range calculations for a projectile launched above ground level.
- Updated offline caching to show previously cached pages immediately on repeat visits while refreshing them in the background.
