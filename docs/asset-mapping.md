# Asset Mapping & Verification Registry — Jaghrala Group

This document inventories every visual and brand asset discovered in the workspace and extracted from the official company profile PDF (`A A GROUP - MUNAF A. JAGHRALA.pdf`), along with verified provenance and missing asset requirements.

---

## 1. Brand & Logo Assets

| Filename | Type | Intended Section | Verified Association | Asset Classification | Notes & Status |
|---|---|---|---|---|---|
| `Logo Image/Logo.png` (copied verbatim to `public/assets/logo/Logo.png`; alpha-cleaned at `public/assets/logo/Logo-transparent.png`) | PNG (`1254 × 1254` raw RGB; `1155 × 1085` RGBA transparent) | Header, Footer & Corporate Identity | Jaghrala Group | Official supplied file | Original file preserved untouched at `public/assets/logo/Logo.png`. Because the source PNG had a flattened grey/white checkerboard background, `Logo-transparent.png` removes only the neutral checkerboard background while preserving exact original proportions and gold emblem artwork for clean presentation in `BrandMark.tsx` and `AboutPage.tsx`. |
| `public/assets/favicon/favicon.svg` | SVG (`64 × 64`) | Browser Tab / App Icon | Jaghrala Group monogram (`JG`) | Neutral CSS/HTML UI asset | Minimal architectural geometric monogram (`#171A1B` / `#A58B65`) used as browser favicon. |

### Missing Logo Assets
- Official **Jaghrala Group** vector (`.svg`) logo variants if higher-scalability SVG artwork is desired alongside `Logo-transparent.png`.

---

## 2. Leadership & Team Assets

| Filename | Type | Intended Section | Verified Association | Asset Classification | Notes & Status |
|---|---|---|---|---|---|
| *(None supplied)* | Portrait photo | Homepage Leadership & `/leadership` | Munaf A. Jaghrala (Chairman) | Missing official asset | A neutral, refined architectural portrait placeholder is rendered with an explicit notice that the official Chairman photograph is awaited. No synthetic portrait generated. |

---

## 3. Project Portfolio Assets (Extracted from Official Company Profile PDF)

All 12 project visuals below were extracted directly from `A A GROUP - MUNAF A. JAGHRALA.pdf` (Pages 6–11) at 300 DPI in upright orientation, preserving exact project-to-visual association documented in the PDF.

| Filename | Dimensions | Source PDF Page | Verified Project Association | Source Category | Asset Classification | Notes |
|---|---|---|---|---|---|---|
| `public/assets/projects/suleman-arcade.jpg` | `1187 × 1247` | Page 6 | Suleman Arcade (Jogeshwari, OC 1999) | Past Projects | Official company PDF visual | Extracted architectural elevation/photo from PDF. |
| `public/assets/projects/papillon.jpg` | `1028 × 1246` | Page 6 | Papillon (Jankalyan Nagar, OC 2004) | Past Projects | Official company PDF visual | Extracted architectural elevation/photo from PDF (PDF spelling: "PAPILON"). |
| `public/assets/projects/blossom-park.jpg` | `1540 × 841` | Page 7 | Blossom Park (Jogeshwari, OC 2009) | Past Projects | Official company PDF visual | Extracted architectural rendering/photo from PDF. |
| `public/assets/projects/lake-bloom.jpg` | `1540 × 844` | Page 7 | Lake Bloom (Powai, OC 2010) | Past Projects | Official company PDF visual | Extracted architectural photo/render from PDF. |
| `public/assets/projects/silicon-park-1.jpg` | `1628 × 1123` | Page 8 | Silicon Park Building No. 1 (Jankalyan Nagar, OC 2013) | Completed Projects | Official company PDF visual | Extracted architectural render from PDF. |
| `public/assets/projects/silicon-park-2.jpg` | `791 × 1123` | Page 8 | Silicon Park Building No. 2 (Jankalyan Nagar, OC 2018) | Completed Projects | Official company PDF visual | Extracted architectural render/photo from PDF. |
| `public/assets/projects/j-crown.jpg` | `1980 × 1513` | Page 9 | J Crown (Taloja, Navi Mumbai) | Completed Projects | Official company PDF visual | Extracted architectural render from PDF. |
| `public/assets/projects/hotel-clifton-night.jpg` | `655 × 1263` | Page 10 | Hotel Clifton (Jogeshwari, OC 2020) | Completed / Running Projects | Official company PDF visual | Night facade view extracted from PDF (PDF title: "HOTEL CLIFFTON"). |
| `public/assets/projects/hotel-clifton-day.jpg` | `658 × 1264` | Page 10 | Hotel Clifton (Jogeshwari, OC 2020) | Completed / Running Projects | Official company PDF visual | Day elevation render extracted from PDF. |
| `public/assets/projects/marol.jpg` | `1322 × 1265` | Page 10 | Marol (Marol, Mumbai) | Completed / Running Projects | Official company PDF visual | Extracted architectural elevation render from PDF. |
| `public/assets/projects/silicon-park-3.jpg` | `762 × 1411` | Page 11 | Silicon Park No. 3 (Location not provided) | Completed / Running Projects | Official company PDF visual | Extracted architectural elevation render from PDF. |
| `public/assets/projects/orca-heights.jpg` | `1055 × 1408` | Page 11 | Orca Heights (Location not provided) | Completed / Running Projects | Official company PDF visual | Extracted architectural elevation render from PDF. |

---

## 4. General Architectural Atmosphere Assets

| Filename | Type | Intended Section | Verified Association | Asset Classification | Notes & Status |
|---|---|---|---|---|---|
| `public/assets/architecture/hero-architecture.jpg` | JPEG (`16:9` landscape) | Homepage Hero & general atmospheric background | None (Generic illustrative architectural photography) | Generic illustrative imagery | Explicitly labeled as an illustrative architectural visual; never captioned or represented as a Jaghrala Group development. |

---

## 5. Summary of Missing / Pending Assets

1. **Vector SVG Logo Pack (Optional)**: High-resolution `.svg` vector version of the official Jaghrala Group mark (the supplied `Logo.png` has been cleanly extracted to `Logo-transparent.png` for active website display).
2. **Chairman Portrait**: High-resolution formal portrait of Munaf A. Jaghrala (`public/assets/team/`).
3. **Completed Project As-Built Photography**: High-resolution site photography for completed buildings where the PDF contains architectural perspective renders (e.g., J Crown, Silicon Park No. 3, Marol, Orca Heights).
4. **Additional Editorial Photography**: Authentic construction/site-progress or office imagery if desired by client.
