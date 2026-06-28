# Design Playground Template

Use this template for visual design, layout, slides, dashboards, components, landing pages, and any situation where the user needs to explore aesthetic or structural choices.

## Inputs to gather or infer

- Target artifact: page, component, dashboard, deck, proposal section, or other surface.
- Audience and tone: executive, technical, internal, customer-facing, formal, playful, etc.
- Existing source material: file path, screenshot description, HTML, markdown, brand colors, or rough idea.
- Desired output prompt: implementation instruction, design brief, or styling direction.

If the source is available in the repo/vault, read it. If not, build a representative preview with realistic placeholder content and clearly label assumptions.

## Control groups

Include 5-7 focused groups, chosen from:

- Layout: single column, split, card grid, sidebar, dashboard, hero-first.
- Density and spacing: compact, balanced, airy; section spacing; card gap.
- Typography: scale, heading weight, body size, mono/accent usage.
- Color system: neutral, executive blue, warm editorial, high contrast, brand-led.
- Surfaces: flat, bordered, elevated, glass, editorial panels.
- Cards/components: radius, border, shadow, media position, metadata visibility.
- CTAs/actions: button style, size, alignment, prominence.
- Navigation/sections: tabs, steps, timeline, anchors, progress indicators.
- Advanced: animation intensity, accessibility emphasis, mobile behavior.

Use sliders for continuous choices, segmented buttons or selects for discrete choices, and toggles for optional features.

## Preview requirements

- The preview should be a simplified but recognizable version of the target artifact.
- Reuse real headings, sections, labels, and content snippets when available.
- Show enough content to make spacing, hierarchy, color, and component decisions visible.
- On desktop, keep the preview large enough to evaluate visual changes.
- On mobile, stack controls before preview.

## Preset examples

Create presets that fit the actual request. Typical options:

- Executive Calm: restrained palette, strong hierarchy, balanced spacing.
- Product Modern: bold hero, rounded cards, high CTA prominence.
- Editorial: warm palette, generous typography, narrative sections.
- Dense Operator: compact spacing, data-forward layout, low chrome.
- High Contrast: accessibility-focused, clear boundaries, strong focus states.

## Prompt output style

The prompt must read like a practical design instruction. Example shape:

```text
Redesign the dashboard with an executive, calm visual direction. Use a split hero with a 40/60 content-to-chart ratio, airy 64px section spacing, elevated cards with 16px radius, restrained blue accents, and strong typographic hierarchy. Keep CTAs secondary and align filters in a compact top bar. Prioritize readability and stakeholder presentation quality over dense operational detail.
```

Only mention choices that matter. Avoid listing every slider value unless the value is important for implementation.

## Implementation hints

- Use CSS custom properties for colors, spacing, radius, shadows, and typography.
- Render preview classes from state rather than writing many inline styles.
- Give controls short helper labels, for example `Airy spacing makes the page feel more executive`.
- Make preset buttons update all relevant controls visually.
- Include a reset button that returns to defaults.
