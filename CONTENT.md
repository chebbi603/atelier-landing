# Atelier — Website Content Inventory

This document is a content-only inventory of the landing page: every piece of copy currently on the site, where it lives, and the tone it's written in. It's meant as a reference for writing or revising copy — no code knowledge needed. Section order below matches the page from top to bottom.

**Brand:** Atelier — Paris. Primary accent color is neon yellow/lime (`#F3FF0B`), used throughout for highlights, active states, and emphasis.

---

## Page Structure (top to bottom)

1. Preloader (loading screen)
2. Navbar
3. Hero
4. Features ("Capabilities")
5. Workflow ("Workflow Architecture")
6. Metrics (stats)
7. Footer

---

## 1. Preloader

Brief loading animation (a bar that fills, skews into a diagonal slash, and morphs from white to neon yellow) before the site reveals itself. No copy — visual only.

---

## 2. Navbar

**Brand:** Atelier (logo image, `aria-label="Atelier Home"`)

**Nav links:**
- HOME
- PROJECTS
- ABOUT
- CONTACT

*(Note: all nav links currently point to placeholder anchors — `#`, `#projects`, `#about`, `#contact` — not real routes yet.)*

---

## 3. Hero

### Main title
> **We Put** [AI icon] [Arrow icon] **Work**

Reads as "We Put AI → Work" with icons standing in for words.

### Subtitle
> Atelier works alongside your team to ship AI systems that create measurable operational value.

### Cycling tagline
A short phrase beneath the subtitle that rotates every 4.5 seconds between:
1. "From hard problem to working system."
2. "Critical workflows into reliable AI operations."

### Scroll-reveal statement
A large two-line statement that animates in as the user scrolls through the hero:
> WE TRANSFORM HEAVY OPERATIONAL WORKLOADS
> **INTO RELIABLE AI SYSTEMS.** *(second line in neon yellow)*

### CTA buttons
- **"Start a conversation"** — primary button
- **"Who are we"** — secondary/outline button

*(Both currently link to `#` — placeholder, no real destination yet.)*

### Interactive slash slideshow
A hover-expandable visual element cycling through 3 slide images every 3.8 seconds (`slide-1.png`, `slide-2.png`, `slide-3.png` — no accompanying copy, image content not inspected).

---

## 4. Features — "Built for Critical Operations"

**Eyebrow tag:** `[ 01 // CAPABILITIES ]`
**Heading:** Built for Critical Operations

**Intro line:**
> We build production AI systems designed to take full ownership of heavy operational workloads with total reliability.

**Four feature cards:**

| # | Title | Description |
|---|-------|-------------|
| 01 | Autonomous Reasoning | Deep multi-step cognitive architecture built for complex enterprise domain workflows. |
| 02 | Real-Time Speed | Sub-second response times across distributed vector indexes and model routing. |
| 03 | Deterministic Safety | Rigorous guardrails and verification layers preventing hallucinations and edge failures. |
| 04 | System Integration | Native connectors into your existing infrastructure, data stores, and APIs. |

---

## 5. Workflow — "How Atelier Operates"

**Eyebrow tag:** `[ 02 // WORKFLOW ARCHITECTURE ]`
**Heading:** How Atelier Operates

**Three workflow steps:**

| # | Title | Description |
|---|-------|-------------|
| 01 | Data Ingestion & Mapping | Connecting unstructured enterprise telemetry, docs, and databases into a structured knowledge layer. |
| 02 | Model Orchestration | Routing tasks to specialized neural models and deterministic logic engines for max precision. |
| 03 | Action & Verification | Executing automated API actions with human-in-the-loop fallback and instant audit logging. |

---

## 6. Metrics

Four stat tiles, no section heading currently:

| Value | Label |
|-------|-------|
| 99.98% | System Uptime SLA |
| 4.2x | Workflow Throughput |
| <250ms | Latency Guarantee |
| $14M+ | Value Generated |

---

## 7. Footer

- **Location:** ATELIER - PARIS
- **Live clock:** `[ • HH : MM : SS ]` (updates every second, real-time)
- **Social link:** LINKEDIN → `https://linkedin.com` *(placeholder URL — not an account-specific link yet)*

The footer also appears as a lightweight inline version pinned to the bottom of the Hero section during the initial view.

---

## Tone & Voice

- **Register:** professional, technical, confident — enterprise B2B, not casual.
- **Vocabulary:** leans on technical/ops language — "autonomous reasoning," "deterministic safety," "orchestration," "audit logging," "SLA."
- **Rhythm:** short, punchy headlines and eyebrow tags (often all-caps or bracketed like `[ 01 // CAPABILITIES ]`) paired with longer, precise descriptive sentences.
- **Recurring theme:** transforming "heavy operational workloads" into "reliable AI systems" — this exact framing repeats across the hero statement, subtitle, and features intro, so it reads as the core value proposition.
- No filler or lorem-ipsum copy anywhere — everything currently on the page is finished, intentional copy.

## Known Placeholders (things a content pass may want to resolve)

- All nav links and both hero CTA buttons point to `#` (no real destinations/routes yet).
- Footer LinkedIn link is a generic `https://linkedin.com`, not a real profile/company URL.
- Metrics section has no heading/eyebrow tag, unlike Features and Workflow — may be intentional or missing.
