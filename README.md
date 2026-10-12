# 📊 KnowledgeOS — README v5.3 (Cleaned)

**Live:** https://2025akshat-lang.github.io/Dashboard-project-main/
**Repo:** 2025akshat-lang/Dashboard-project-main
**Stack:** Vite 8 · React 19 · TypeScript 5.9 · Inline Styles · GitHub Pages via GitHub Actions
**Owner / Admin:** Akshat · **Last updated:** 12-Oct-2026 · **Supersedes:** README v1–v5.2 (+ Patches v5.2a, v5.2b, v5.2c)

---

## 0. How to use this document & Quick Rules

* Paste this whole README first when collaborating with an AI.
* Refer to the symptom router (§2) or file-to-task map (§1) to know which file(s) to upload.
* Always keep the core architecture: system files (Drive C) remain stable, while content files / stores (Drive D) handle admin modifications.

---

## 1. Quick Index — File-to-Task Map

### 1.1 App Shell & Pages

| File | One-line Purpose | Storage / Notes |
|---|---|---|
| src/main.tsx | React entry point (StrictMode + App) | — |
| src/index.css | Global styling & keyframe definitions | — |
| src/App.tsx | Root routing, session state, global styles | knowledgeos_session, knowledgeos_role |
| src/LoginPage.tsx | Admin/Viewer login terminal with boot & matrix effects | — |
| src/DashboardHome.tsx | Home screen: greeting, menu prompt, and placeholder | — |
| src/NavBar.tsx | Universal burger menu navigation bar (desktop & mobile) | Uses menuGroups.ts |
| src/SourcesPage.tsx | Legacy sources and fake upload view | sources, upload |
| src/config.ts | Legacy configuration file | — |

### 1.2 src/config/ (Data & Stores)

| File | Purpose | Storage Key(s) |
|---|---|---|
| content.ts | Home cards and container definitions | — |
| menuGroups.ts | Grouped categories for the navigation menu | — |
| linkStore.ts | Generic link store factory (seeds, overrides, tombstones, custom links) | Dynamic per store key |
| simulationStore.ts | 9 seed simulations pointing to GitHub Pages base | knowledgeos_simulations_v1 |
| artCraftStore.ts | Art & Craft embed config | knowledgeos_artcraft_v1 |
| practicalStore.ts | Admin-editable practicals | knowledgeos_practicals_v2 |
| mockTestStore.ts | Category → Exam → Mock test hierarchy | knowledgeos_mocktests_v2 |
| govtExamStore.ts | Exam configurations and PYQ CRUD | knowledgeos_pyq_v1 |
| analyticsStore.ts | Test results, study sessions, and metric aggregates | knowledgeos_analytics_results, …_sessions |
| chemStore.ts | Periodic table elements, molar-mass parser, solubility matrix | — |
| codeSnippetStore.ts | Code snippets and sandbox utilities | knowledgeos_snippets_v1 |
| playgroundStore.ts | HTML/chemistry templates | knowledgeos_playground_templates |
| stemStore.ts | Lesson plans and rubrics | knowledgeos_lessons_v1, knowledgeos_rubrics_v1 |

### 1.3 src/ui/ (Shared UI Kit)

| File | Purpose |
|---|---|
| linkKit.tsx | Shared form (LinkItemForm) for adding/editing items and full-screen viewer (LinkIframeModal) |

---

## 2. Symptom Router & Troubleshooting

| What you see / want | Files to Upload / Check |
|---|---|
| Navigation menu or burger drawer broken | src/NavBar.tsx, src/config/menuGroups.ts, src/App.tsx |
| Simulation or Art & Craft admin items missing / not saving | src/config/simulationStore.ts, src/config/artCraftStore.ts, src/config/linkStore.ts, src/ui/linkKit.tsx |
| Rollup / rolldown build errors ("Cannot find native binding") | Delete node_modules + package-lock.json, run `npm install` |
| File case-sensitivity warnings (CI / Linux) | Ensure artCraftStore.ts starts with a lowercase "a" |

---

## 3. Architecture & Storage Model

### 3.1 C/D Layer Separation

* **Drive C (System):** Shell, routing, navbar, shared UI (src/ui/*), and core store engines. Changes here are infrequent and strictly controlled.
* **Drive D (Content / Data):** Dynamic user and admin inputs handled via store factories (linkStore.ts) persisting state in localStorage with seed fallback and tombstone support.

### 3.2 Storage Keys Inventory

* knowledgeos_simulations_v1 — Simulations store (overrides, custom items, tombstones)
* knowledgeos_artcraft_v1 — Art & Craft store (overrides, custom items, tombstones)
* knowledgeos_practicals_v2 — Practicals store
* knowledgeos_snippets_v1 — Code snippet store
* knowledgeos_pyq_v1 — Government exam PYQ store

---

## 10. Open Issues (only unresolved items)

| ID | Status | Description |
|---|---|---|
| B49 | 🟡 PARTIAL | Escape key closes LinkIframeModal; other legacy modals still pending update. |
| B53 | 🟡 PARTIAL | Unused simulation thumbs removed; active thumbs still being streamlined. |
| B1 | 🔴 OPEN | Browser-only persistence (edits live in localStorage until a shared manifest backend is introduced). |

---

## 17. Maintenance Log

| Date | Version / Update Name | Key Changes Implemented | Affected Files / Folders |
|---|---|---|---|
| 12-Oct-2026 | v5.2a — Burger menu + empty Home | NavBar extracted with universal burger menu; Home cards replaced with greeting, menu prompt, and "Indian Heritage — coming soon" placeholder. | src/NavBar.tsx, src/config/menuGroups.ts, src/DashboardHome.tsx, src/App.tsx |
| 12-Oct-2026 | v5.2b — Admin control for Simulations & Art&Craft | Generic link store + shared form/viewer. Admin can add, edit, delete, paste GitHub links, rename sections. Tombstone support added. | src/config/linkStore.ts, simulationStore.ts, artCraftStore.ts, src/ui/linkKit.tsx, sections/SimulationsSection.tsx, sections/ArtCraftSection.tsx |
| 12-Oct-2026 | v5.2c — Housekeeping | Restored playgroundStore.ts, regenerated node_modules & package-lock.json, set package name to axat-dashboard. | src/config/playgroundStore.ts, package.json, package-lock.json |
| 12-Oct-2026 | v5.3 — README cleanup | Removed fixed bugs (B32, B2, B57) from the bug list; only open/partial items remain. | README.md |
