# lspctl Brand System

**Last updated:** 2026-12-08
**Mark:** Magnifying-Glass Prism (flat 2D Swiss modernist optical lens with 45-degree glare overprint refracting a single incoming beam into three parallel semantic bands)

## Assets

All production assets live in `assets/brand/`:

| File | Dimensions | Surface | Use |
|---|---|---|---|
| `assets/brand/icon-light.png` | `1024x1024` RGB | Bone `#F5F2EB` | Light-surface avatars, favicons, badges, crates/docs |
| `assets/brand/icon-dark.png` | `1024x1024` RGB | GitHub Dark `#0D1117` | Dark-surface avatars, terminal/Discord icons |
| `assets/brand/logo-stacked.png` | `1024x1024` RGB | Bone `#F5F2EB` | Square stacked mark + `lspctl` wordmark |
| `assets/brand/lockup-light.png` | `1200x360` RGBA | Transparent | GitHub README header (light themes via `<picture>`) |
| `assets/brand/lockup-dark.png` | `1200x360` RGBA | Transparent | GitHub README header (dark themes via `<picture>`) |
| `assets/brand/social-preview.png` | `1280x640` RGB | Bone `#F5F2EB` | GitHub Social Preview / Open Graph card (light) |
| `assets/brand/social-preview-dark.png` | `1280x640` RGB | GitHub Dark `#0D1117` | GitHub Social Preview / Open Graph card (dark) |

## Palette

### Light Mode (Primary Editorial)
- **Canvas (Bone):** `#F5F2EB`
- **Primary Ink (Ring, Handle, Wordmark):** `#121316`
- **Glass Lens Tint:** `#E4E7E8` with crisp `#FFFFFF` 45-degree glare overprint
- **Refracted Band 1 (Vermilion):** `#E04E26`
- **Refracted Band 2 (Ochre Gold):** `#E6A635`
- **Refracted Band 3 (Slate Ink):** `#252D35`
- **Secondary Text:** `#4A4E57`

### Dark Mode (GitHub Native)
- **Canvas (GitHub Dark):** `#0D1117`
- **Primary Ink (Ring, Handle, Wordmark):** `#F5F2EB`
- **Glass Lens Tint:** `#1B2430` with `#344558` 45-degree frosted glare overprint
- **Refracted Band 1 (Vermilion):** `#E85D35`
- **Refracted Band 2 (Ochre Gold):** `#EBB043`
- **Refracted Band 3 (Slate Silver):** `#8B98A8`
- **Secondary Text:** `#94A3B8`

## Typography & Visual Rules
- **Wordmark:** Lowercase geometric slab-monospace `lspctl` (never `LSPCTL` or `LspCtl`).
- **UI / Subtitle Copy:** Clean grotesque sans-serif (`LSP CLI for coding agents.`).
- **Visual Style:** Flat 2D Swiss editorial geometry with crisp edges and generous negative space. No 3D gloss, no drop shadows, no neon glows, no AI sparkles, and no heavy enclosing app-icon badges.
- **Asset Generation:** Generate new visual variants from the locked `assets/brand/logo-stacked.png` master using Nano Banana rather than hand-coding SVGs.
