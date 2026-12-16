# DTE design system

**P11 Rev. 0.2 | MyBrand implementation | 16 December 2026**

## Identity and scope

DTE is the platform identity. The interface uses the user's supplied original visual design direction. The sample images are references only. They are not embedded, reproduced, or distributed. Organization identity and training definitions remain separate from the core application.

## Color roles

| Token | Hex | Application |
|---|---|---|
| --bg-canvas | #1E2022 | Obsidian charcoal, base canvas |
| --bg-surface | #252B34 | Avionics charcoal, elevated panels |
| --bg-interactive | #2E3540 | Slate charcoal, interactive surfaces |
| --border-hairline | #3E4652 | 1 px dividers and borders |
| --accent-alert | #B8292F | Crimson forge, alerts and section accents |
| --accent-action-dark | #AC2228 | Solid primary controls |
| --accent-progress | #A66E46 | Western cedar, progress and milestone rules |
| --status-positive | #3B4638 | Ouachita olive, compact positive badges |
| --text-primary | #F4F4F5 | Hangar off-white, body and controls |
| --flagstone | #6C7278 | Flagstone slate, supporting linework |
| --text-muted | #B6BBC1 | Light flagstone tint for secondary text |
| --text-cedar | #D6A47E | Light cedar tint for small category labels |

Off-white on solid dark crimson: 6.34:1 calculated contrast. Muted text on slate charcoal: 6.39:1. Light cedar on slate charcoal: 5.57:1. These are selected color-pair calculations, not a complete accessibility certification.

## Layout and typography

- Aktiv Grotesk or Inter, with Arial fallback. JetBrains Mono or Consolas for identifiers and telemetry. Licensed Inter regular and bold are bundled for consistent offline rendering, with the original SIL OFL notice. The monospace font uses locally available fonts; no external font downloads are required.
- 28 px / 700 page titles, 48 x 3 px crimson rule. 20 px / 600 section titles. 15 px body with a 1.6 line height and a 68-character target reading width.
- 12 px uppercase category labels; 13 px monospace identifiers. Sentence case for standard headings.
- Rectangular panels, 4 px corners, 1 px borders, 3 px accent rules. Cedar indicators convey progress. Status badges include text; color is not the only indicator.
- Wide desktop: 260 px left workspace/curriculum rail, fluid central work area, and 340 px right context/evaluation panel on learning and review pages.
- At 1280 px and below, the right panel stacks. At 960 px and below, workspace and learning navigation move to the top. Tables can scroll horizontally within their containers. Controls have minimum 48 px height; touch interactions and browser rendering must be checked in acceptance testing.
- Print: white canvas, dark ink, light gray table headers and crimson section accents.

## Implementation decisions

- The requested offline sync indicator is replaced by the truthful status LOCAL STORAGE READY or TEMPORARY SESSION, with NO SYNC, because P11 does not synchronize user records.
- Use the lighter flagstone and cedar tints for small text instead of low-contrast raw palette values.
- Use a text-based DTE mark. No organization logo was supplied for the independent platform.
- The model, content definitions and storage implementation are unchanged from Rev. 0.1. The storage namespace is retained; a new URL or extraction folder may have separate data.

## Maintenance

Edit the CSS custom properties in styles/app.css for platform-wide style updates. Keep organization-specific content in content/catalog.js and avoid hard-coding an organization's name into the generic interface.
