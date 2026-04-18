# Benchmark Coach Design System

## 1. Visual Theme & Atmosphere

Benchmark Coach is a light-mode-first coaching platform — a warm gray canvas (`#f9fafb`) where structured content lives in crisp white cards with subtle borders. The overall impression is approachable expertise: a tool that feels professional without being intimidating, educational without being academic. Think "friendly instructor" rather than "corporate dashboard."

The design uses indigo (`#6366f1` / `#4f46e5`) as its single brand accent, creating a calm, trustworthy presence. Color is used deliberately: indigo for actions and navigation, semantic colors (red/amber/green) exclusively for scoring severity, and purple for community-generated content. The interface is information-dense where needed (score breakdowns, analysis results) but breathes generously in browsing and exploration flows.

**Key Characteristics:**
- Light-mode-first: `#f9fafb` page background, `#ffffff` card surfaces, `#f3f4f6` secondary surfaces
- Inter or system font stack — clean, readable, no decorative typography
- Brand indigo: `#6366f1` (primary), `#4f46e5` (hover), `#eef2ff` (tinted surfaces)
- Scoring severity: red (`#ef4444`), amber (`#f59e0b`), green (`#22c55e`) — used ONLY for analysis feedback
- Video-forward: dark gradient placeholders (`#1e1b4b` → `#312e81`) for video areas, creating cinematic contrast
- Cards with `1px solid #e5e7eb` borders, `border-radius: 12px`, subtle shadows on hover
- Category pills with rounded-full corners, white/indigo toggle pattern
- Generous whitespace between sections — content breathes

## 2. Color Palette & Roles

### Background Surfaces
- **Page Background** (`#f9fafb`): The global canvas. Warm gray that prevents white fatigue.
- **Card Surface** (`#ffffff`): Primary content containers, forms, panels.
- **Secondary Surface** (`#f3f4f6`): Inset areas, stat boxes, code timestamps.
- **Hero Gradient** (`#4f46e5` → `#7c3aed`): Indigo to purple gradient for the landing hero section only.
- **Video Area** (`#1e1b4b` → `#312e81`): Dark gradient for video player placeholders and actual video containers.

### Text & Content
- **Primary Text** (`#111827`): Near-black. Headlines, titles, important labels.
- **Secondary Text** (`#6b7280`): Medium gray. Descriptions, metadata, timestamps.
- **Tertiary Text** (`#9ca3af`): Light gray. Placeholders, disabled text, de-emphasized info.
- **White Text** (`#ffffff`): On dark/colored backgrounds (hero, video controls, badges).

### Brand & Accent
- **Indigo Primary** (`#6366f1`): CTA buttons, active navigation, links, score rings.
- **Indigo Dark** (`#4f46e5`): Button hover state, strong emphasis.
- **Indigo Light** (`#eef2ff`): Tinted backgrounds for selected states, active filters.
- **Indigo Border** (`#c7d2fe`): Active border on selected cards, speed buttons.
- **Purple Community** (`#7c3aed`): Hero gradient endpoint; community tip timestamps use purple-50/700.

### Scoring & Severity (Analysis Only)
- **Major / Red** (`#ef4444`): Major differences, low scores. Background: `#fef2f2`, border-left: `4px solid #ef4444`.
- **Moderate / Amber** (`#f59e0b`): Moderate differences, mid scores. Background: `#fffbeb`, border-left: `4px solid #f59e0b`.
- **Minor / Green** (`#22c55e`): Minor differences, good scores. Background: `#f0fdf4`, border-left: `4px solid #22c55e`.
- **Match / Emerald** (`#10b981`): Perfect match on a key point.

### Category Colors (per-category progress charts)
- **Cooking / Indigo** (`#818cf8`): Indigo-400 for cooking category.
- **Fitness / Emerald** (`#34d399`): Emerald-400 for fitness category.
- **DIY / Amber** (`#fbbf24`): Amber-400 for DIY & crafts category.

### Border & Divider
- **Border Primary** (`#e5e7eb`): Standard card and section borders.
- **Border Light** (`#f3f4f6`): Subtle internal dividers.
- **Border Focus** (`#6366f1`): Focus ring on inputs, active cards.

## 3. Typography Rules

### Font Family
- **Primary**: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Monospace**: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace` — used for timestamps, scores, code.

### Hierarchy

| Role | Size | Weight | Color | Use |
|------|------|--------|-------|-----|
| Hero Title | 36px (2.25rem) | 700 | `#ffffff` | Landing page hero headline |
| Page Title | 24px (1.5rem) | 700 | `#111827` | Screen titles (h1) |
| Section Title | 18px (1.125rem) | 600 | `#111827` | Section headings within a page |
| Card Title | 16px (1rem) | 500 | `#111827` | Benchmark names, key point titles |
| Body | 14px (0.875rem) | 400 | `#6b7280` | Descriptions, paragraph text |
| Small | 13px (0.8125rem) | 400 | `#6b7280` | Metadata, timestamps |
| Caption | 12px (0.75rem) | 500 | `#6b7280` | Labels, badges, button text |
| Tiny | 11px (0.6875rem) | 500 | `#9ca3af` | Overlines, micro-labels |
| Mono Timestamp | 13px | 400 (mono) | `#4f46e5` | Key point timestamps `0:27` |
| Score Large | 30px (1.875rem) | 700 | `#6366f1` | Score ring number |
| Score Small | 14px | 600 | varies | Per-key-point scores, leaderboard scores |

## 4. Component Stylings

### Buttons

**Primary Button**
- Background: `#4f46e5` (indigo-600)
- Hover: `#4338ca` (indigo-700)
- Text: `#ffffff`, 14px, weight 500
- Padding: 12px 24px
- Radius: 8px
- Use: "Compare Against This", "Start Comparison", "Upload & Analyze"

**Secondary Button**
- Background: `#ffffff`
- Border: `1px solid #d1d5db`
- Text: `#374151`, 14px, weight 500
- Padding: 8px 16px
- Radius: 8px
- Hover: `#f9fafb` background
- Use: "View Side-by-Side", "View AI Results", secondary actions

**Category Pill (Inactive)**
- Background: `#ffffff`
- Border: `1px solid #e5e7eb`
- Text: `#6b7280`, 14px, weight 500
- Padding: 8px 16px
- Radius: 9999px

**Category Pill (Active)**
- Background: `#6366f1`
- Text: `#ffffff`, 14px, weight 500
- Padding: 8px 16px
- Radius: 9999px

**Speed Control Button (Inactive)**
- Background: `#ffffff`
- Border: `1px solid #e5e7eb`
- Text: `#6b7280`, 12px
- Padding: 4px 8px
- Radius: 4px

**Speed Control Button (Active)**
- Background: `#eef2ff`
- Border: `1px solid #c7d2fe`
- Text: `#6366f1`, 12px, weight 600
- Radius: 4px

### Cards

**Benchmark Card**
- Background: `#ffffff`
- Border: `1px solid #e5e7eb`
- Radius: 12px
- Shadow: none (default), `0 4px 6px -1px rgba(0,0,0,0.1)` (hover)
- Video thumbnail area uses dark gradient with play button icon
- Category badge: positioned top-left over thumbnail
- Source badge (YouTube/Drive/Upload): positioned bottom-right over thumbnail

**Difference Card (Analysis Results)**
- Background: `#ffffff`
- Border-left: `4px solid` (severity color)
- Background tint: severity background color
- Radius: 8px
- Contains: timestamp badge, severity pill, feedback text, blue suggestion box

**Suggestion Box (inside Difference Card)**
- Background: `#eff6ff` (blue-50)
- Border: `1px solid #bfdbfe` (blue-200)
- Radius: 8px
- Text: `#1e40af` (blue-800), 14px

### Score Ring
- Width/Height: 120px
- Background: `conic-gradient(#6366f1 0% [score]%, #e5e7eb [score]% 100%)`
- Inner circle: white, centered score number in indigo-600

### Calendar Day Cell
- Width/Height: 36px
- Radius: 8px
- Default: no background, 13px text
- Has Activity: `#eef2ff` background, `#6366f1` text, weight 600
- Today: `2px solid #6366f1` border

### Inputs

**Text Input**
- Background: `#ffffff`
- Border: `1px solid #d1d5db`
- Radius: 8px
- Padding: 12px 16px
- Focus: `ring-2 ring-indigo-500`, border becomes transparent
- Text: `#111827`, 16px
- Placeholder: `#9ca3af`

**Video Upload Dropzone**
- Border: `2px dashed #d1d5db`
- Radius: 12px
- Padding: 48px
- Background: `#ffffff`
- Hover: border-color shifts to `#818cf8` (indigo-400)
- Center-aligned icon + text

### Video Player Controls
- Background: `rgba(0,0,0,0.5)` overlay at bottom of video
- Rounded bottom matching video container radius
- Timeline: `rgba(255,255,255,0.3)` track, `#ffffff` progress
- Key point markers: 12px circles on timeline, color-coded by severity
- Speed buttons inline with timeline
- Frame-step buttons (prev/next frame) left of play button

### Leaderboard Row
- Padding: 12px
- Top row: `#fffbeb` (amber-50) background for #1 position
- Current user row: `#eef2ff` background + `2px left border #6366f1`
- Score: right-aligned, bold, sized by rank importance

### Community Tip
- Background: `#ffffff`
- Border: `1px solid #e5e7eb`
- Radius: 8px
- Timestamp badge: `#faf5ff` background (purple-50), `#7c3aed` text (purple-700)
- Upvote button: gray-400, hover indigo-600

## 5. Layout Principles

### Spacing System
- Base unit: 4px
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px
- Primary rhythm: 16px (gaps within cards), 24px (between cards), 32-40px (between sections)

### Grid & Container
- Max content width: 1280px (7xl), centered
- Standard page: single column, max-w-5xl for focused content
- Browse page: 2-column with 288px sidebar (calendar panel)
- Benchmark view: 3-column (2-col content + 1-col leaderboard sidebar)
- Side-by-side player: 2 equal columns for video players

### Whitespace Philosophy
- Light gray background IS the separator — no visible dividers between sections
- Cards float on the gray canvas, white surfaces create natural grouping
- Hero section uses color (indigo gradient) to separate from content area
- Generous padding inside cards (16-24px), comfortable gaps between them (24px)

### Border Radius Scale
- Small (4px): Speed buttons, timestamp badges, inline pills
- Standard (8px): Buttons, inputs, suggestion boxes
- Card (12px): Content cards, video containers, panels
- Full (9999px): Category pills, avatar circles, status dots

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow, `#f9fafb` bg | Page background |
| Surface (Level 1) | No shadow, `#ffffff` bg, `1px solid #e5e7eb` | Cards, panels at rest |
| Hover (Level 2) | `0 4px 6px -1px rgba(0,0,0,0.1)` | Cards on hover |
| Sticky (Level 3) | No shadow, `#ffffff` bg, bottom border | Sticky navigation bar |
| Overlay (Level 4) | `0 10px 15px -3px rgba(0,0,0,0.1)` | Dropdowns, modals |
| Video Controls | `rgba(0,0,0,0.5)` backdrop | Video player control overlay |

## 7. Do's and Don'ts

### Do
- Use indigo (`#6366f1` / `#4f46e5`) exclusively for interactive elements: buttons, links, active states, scores
- Use severity colors (red/amber/green) ONLY in analysis results and score displays — never decoratively
- Keep cards white with subtle gray borders — let the gray page background create separation
- Use the dark video gradient (`#1e1b4b` → `#312e81`) for all video placeholder/player areas
- Show video source badges (YouTube, Google Drive, Upload) on benchmark cards
- Display scores prominently: score ring on results, score numbers on cards and leaderboard
- Use monospace font for timestamps (`0:27`, `1:38`) and score displays
- Keep the calendar panel sticky on the browse page for chronological context

### Don't
- Don't use severity colors (red/amber/green) outside of analysis results
- Don't use dark mode — the app is light-mode-first; dark backgrounds are reserved for video areas and hero
- Don't use shadows at rest — only on hover and elevated elements (dropdowns, modals)
- Don't mix category colors with severity colors — they serve different purposes
- Don't put text directly on the gray page background — always use white card containers
- Don't use indigo for non-interactive elements — it signals "clickable"
- Don't add decorative gradients — the only gradient is the hero section (indigo→purple)

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | <768px | Single column, calendar panel hidden, full-width cards |
| Tablet | 768–1024px | 2-column benchmark grid, sidebar collapses |
| Desktop | 1024–1280px | Full layout, calendar sidebar visible |
| Large Desktop | >1280px | Max-width container, generous margins |

### Collapsing Strategy
- Browse: 2-col grid + sidebar → 2-col → single column; calendar panel hides on mobile
- Side-by-side player: 2 columns → stacked vertically on mobile
- Leaderboard sidebar: collapses below main content on mobile
- Score ring: maintains size, score bars stack underneath
- Speed controls: horizontal row maintained, may wrap to second line
- Navigation: full links → hamburger at 768px

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: Indigo (`#4f46e5`)
- Page Background: Warm Gray (`#f9fafb`)
- Card Surface: White (`#ffffff`)
- Heading text: Near Black (`#111827`)
- Body text: Medium Gray (`#6b7280`)
- Muted text: Light Gray (`#9ca3af`)
- Active accent: Indigo (`#6366f1`)
- Active surface: Indigo-50 (`#eef2ff`)
- Border default: Gray-200 (`#e5e7eb`)
- Major severity: Red-500 (`#ef4444`)
- Moderate severity: Amber-500 (`#f59e0b`)
- Minor severity: Green-500 (`#22c55e`)
- Video areas: Dark gradient (`#1e1b4b` → `#312e81`)

### Example Component Prompts
- "Create a benchmark card: white bg, 1px solid #e5e7eb border, 12px radius. Dark gradient video thumbnail (176px tall) with indigo play icon. Category badge top-left (white/90 bg, 12px font). Title at 16px weight-500 #111827. Metadata at 14px #6b7280. Author avatar (24px circle) with name. Avg score right-aligned in indigo-600."
- "Build the score ring: 120px circle, conic-gradient from #6366f1 (score%) to #e5e7eb. Inner white circle with score number at 30px bold indigo-600. Below: per-key-point horizontal bars with label, gray-100 track, severity-colored fill, and 'X/20' label."
- "Design analysis difference card: white bg, 4px left border in severity color, severity-tinted background. Timestamp badge (mono, gray-100 bg), severity pill, key point label. Description paragraphs. Blue suggestion box (#eff6ff bg, #bfdbfe border, #1e40af text)."
- "Create side-by-side player: 2 equal columns, dark gradient video areas (320px tall). Synced controls bar below: frame-step buttons, play, timestamp mono, timeline with colored key point markers (12px circles), speed buttons (0.25x through 2x) with active state in indigo-50."
