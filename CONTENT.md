# Atelier — Website Content & Narrative Inventory

This document is a content-only inventory of the landing page: every piece of copy currently on the site, where it lives, and the tone it's written in. It's meant as a reference for writing or revising copy — no code knowledge needed. Section order below matches the page from top to bottom.

**Brand:** Atelier — Paris. Primary accent color is neon yellow/lime (`#F3FF0B`), used throughout for highlights, active states, and emphasis.

---

## Page Architecture (One Continuous Composition)

1. Preloader (loading screen)
2. Navbar (`WORK`, `APPROACH`, `CONTACT`)
3. Hero (Atmospheric WebGL Dithering + Centerpiece Slash + Scroll Statement) — shares its live shader as a single fixed background running behind every section below
4. **Scene One** (`[ 01 // ATELIER ]`) — NOT AN AI DEMO. A SYSTEM PEOPLE CAN USE TOMORROW. Then, in the same scene: WE STAY WITH IT. (Merged — was two separate scenes; `#work` and `#approach` are both anchors within this one section now.)
5. **Closing Contact Scene** — HAVE WORK THAT SHOULD NOT BREAK? (Footer lives inside this scene, exactly like the hero's own footer overlay — there is no separate trailing footer section.)

---

## 1. Preloader

Brief loading animation before the site reveals itself. Visual only.

---

## 2. Navbar

**Brand:** Atelier (logo image, `aria-label="Atelier Home"`)

**Nav links:**
- WORK (`#work`)
- APPROACH (`#approach`)
- CONTACT (`#contact`)

---

## 3. Hero

### Main title
> **WE PUT** [AI icon] [Arrow icon] **TO WORK.**

### Subtitle
> Atelier builds AI systems around the work that already matters.

### Static line
> From a hard problem to a working system.

### On scroll
The mid-scroll statement text was removed — scrolling now just zooms through the centerpiece slash quickly (short pin, `+=60%`) and releases straight into Scene One, instead of holding on a second block of copy.

### CTA buttons
- **"START A CONVERSATION ↗"** — primary button (configurable contact destination)
- **"HOW WE WORK ↗"** — secondary button (scrolls to `#approach`)

---

## 4. Scene One — The Gap + The Route (merged)

**Eyebrow tag:** `[ 01 // ATELIER ]`
**Statement (withheld):** NOT AN AI DEMO. *(never fully resolves — recedes as the second phrase takes over)*
**Statement (resolved):** A SYSTEM PEOPLE CAN USE TOMORROW. *("TOMORROW." scrubs to neon lime on scroll)*
**Small copy:** Built around real people, real tools, and the decisions that make work move.

**Lead line (`#approach` anchor, same scene):** WE STAY WITH IT.
**Route (no step numbers/labels, last line resolved to lime):**
- Find the point of failure.
- Build the right thing.
- Make it hold.

---

## 5. Closing Contact Scene

**Heading:** HAVE WORK THAT SHOULD NOT BREAK?
**CTA:** LET'S TALK. ↗ *(large typographic link, not a boxed button — links to `siteConfig.contactDestination`)*

**Footer (embedded in this scene):**
- **Location:** Configurable via `siteConfig.locationLabel` (Default: `ATELIER — PARIS`)
- **Social link:** LINKEDIN ↗ (Configurable via `siteConfig.linkedinUrl`)
