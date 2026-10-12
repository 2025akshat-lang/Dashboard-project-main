# 📊 KnowledgeOS — Project Kundli (README v5.3 · Master Merge + v5.2 changes)

**Live:** https://2025akshat-lang.github.io/Dashboard-project-main/
**Repo:** `2025akshat-lang/Dashboard-project-main` (🔒 appears private; the Pages site is public)
**Stack:** Vite 8 · React 19 · TypeScript 5.9 · inline `style={{}}` styling (Tailwind is imported but effectively unused) · GitHub Pages via GitHub Actions
**Owner / Admin:** Akshat · **Last updated:** 12-Oct-2026 (night) · **Supersedes:** README v1–v5.1 and the short "v5.2" changelog document (the v5.2 text was only a skeleton — **do not use it as the repo README**, it drops ~90 % of this file)

---

## 0. How to use this document

### 0.1 With an AI (the main purpose)
1. Paste this whole README first.
2. Describe the task. Use the **symptom router (§2)** or the **file-to-task map (§15)** to know which file(s) to upload — upload **only those** (plus screenshots / PDFs / notes of the idea).
3. Ask the AI to: *return full updated files, list any other file that must change, keep localStorage keys, update bug status in §10 and add a row to §17*.
4. Use the prompt templates in §15.3 (bug / feature / new-section).

### 0.2 By yourself ("bhul gaya" mode)
Read §1 (what each file does) → §2 (which file for which problem) → that file's card in §8 → its bug IDs in §10.

### 0.3 Status markers
| Marker | Meaning |
| :--- | :--- |
| ✅ | **Verified** — seen directly in code / screenshot |
| 🔶 | **Inferred** — deduced, not directly seen (verify before relying on it) |
| ❓ | **Not seen** |
| 🔴 🟠 🟡 | Bug severity high / medium / low |

### 0.4 What has been read
> ⚠️ **After v5.1 the owner changed code (v5.2a/b/c, §0.6).** Files created/changed in v5.2 — `NavBar.tsx`, `menuGroups.ts`, `linkStore.ts`, `simulationStore.ts`, `artCraftStore.ts`, `ui/linkKit.tsx`, new `SimulationsSection.tsx`, new `ArtCraftSection.tsx`, `DashboardHome.tsx`, `App.tsx` — have **not been uploaded**; they are documented here only from the owner's changelog (🔶). Cards §8.1/§8.4 below describe the **old** versions.

**Everything in the repo has been read (✅)** except the *contents* of `src/imports/Gallery.html` and `src/imports/axat_mock.html` (❓, unreferenced leftovers, B67).
Code seen: `main.tsx`, `index.css`, `vite-env.d.ts`, `App.tsx`, `LoginPage.tsx`, `DashboardHome.tsx`, `DashboardPage.tsx`, `SourcesPage.tsx`, `SimulationsPage.tsx`, `config.ts`; all 10 files of `src/config/`; all 14 files of `src/sections/`; `vite.config.ts`, `tsconfig.json`, `package.json`, both lockfiles, `index.html`, `.mise.toml`, `.gitignore`, `.gitattributes`, `AGENTS.md`, `CLAUDE.md`, `.github/workflows/deploy.yml`.

### 0.5 Open decisions (need the owner's answer)
| # | Question | Why it matters |
| :--- | :--- | :--- |
| D1 | ✅ **DECIDED (owner delegated): npm.** CI already uses npm + `package-lock.json`. Action: delete `pnpm-lock.yaml`, remove `"npm:pnpm"` from `.mise.toml`, use `npm ci` | B64 |
| D2 | ✅ **ANSWERED by owner: "Drive C" = SYSTEM layer (code that should rarely change); "Drive D" = CONTENT/DATA layer (things that change often).** Modelled on OS architecture. Mapping in §3.2 | Replaces the old guess in §16 |
| D3 | ✅ **DECIDED (owner delegated): remove Tailwind** (whole app is inline-styled; fewer deps, less to break). Action: delete `@import 'tailwindcss'` from `index.css`, remove `tailwindcss` + `@tailwindcss/vite` from deps | B60 |
| D4 | **Shared storage backend** for B1 (manifest.json in the `Akshat` repo vs Supabase/Firebase) | Biggest architectural change on the roadmap |

---

### 0.6 v5.2 changes (owner's work after v5.1) — source: changelog 🔶, code not yet re-read

| Part | What changed |
| :--- | :--- |
| **v5.2a — Burger menu + empty Home** | New `src/NavBar.tsx` = universal burger menu (desktop + mobile), driven by new `src/config/menuGroups.ts` (grouped categories). `DashboardHome.tsx` no longer shows the card grid: greeting + "open the menu" prompt + placeholder "Indian Heritage — coming soon". `App.tsx` updated |
| **v5.2b — Admin control for Simulations & Art & Craft** | New generic **link store factory** `src/config/linkStore.ts` (seeds + overrides + **tombstones** + custom links) and shared UI `src/ui/linkKit.tsx` (`LinkItemForm` add/edit form, `LinkIframeModal` full-screen viewer, closes on Esc). New stores `simulationStore.ts` (**9 seed simulations**, key `knowledgeos_simulations_v1`) and `artCraftStore.ts` (key `knowledgeos_artcraft_v1`). Admin can add / edit / delete / rename, paste GitHub links. `SimulationsSection.tsx`, `ArtCraftSection.tsx` rewritten on top of them |
| **v5.2c — Housekeeping** | `playgroundStore.ts` restored via `git restore`; `node_modules` + `package-lock.json` regenerated (fixes rolldown "Cannot find native binding"); package name set to `axat-dashboard` |

**Bug status after v5.2:** B32 ✅ fixed · B2 ✅ fixed for Simulations & Art&Craft only · B57 ✅ fixed · B49 🟡 partial (Esc closes `LinkIframeModal`; other modals still pending) · B53 🟡 partial (unused sim thumbs removed) · **B1 🔴 still open** — and now matters more, because admin-added simulations/art items live only in that browser.
**New risks found while merging:** B68 (9 vs 18 simulations), B69 (file-name case on Linux CI), B70 (menu ids vs routes) — see §10.4.
**Architecture progress:** `linkStore` is the first real `createStore` (seed + override + tombstone) and `ui/linkKit.tsx` is the first piece of the `src/ui/` kit — the roadmap §11.3 has started. Next step: reuse the same pattern for Practicals, Snippets, PdfReader, Playground, FutureProjects, STEM (kills B2/B48 everywhere).

---

## 1. Quick index — "kaun si file kya karti hai"

### 1.1 App shell & pages
| File | One-line purpose | Page id / used by | Storage |
| :--- | :--- | :--- | :--- |
| `src/main.tsx` | React bootstrap: `createRoot(#root).render(<StrictMode><App/></StrictMode>)`; imports `index.css` | entry | – |
| `src/index.css` | `@import 'tailwindcss';` + `html, body, #root { height: 100% }` | global | – |
| `src/vite-env.d.ts` | `/// <reference types="vite/client" />` | types | – |
| `src/App.tsx` | Session, state-based routing, `GlobalStyles`, Footer, legacy `CollectionDetail` | root | `knowledgeos_session`, `knowledgeos_role` |
| `src/LoginPage.tsx` | "BRAIN / ADMIN NETWORK" login, boot terminal, matrix rain, denied skull | shown when no session | – |
| `src/NavBar.tsx` | **NEW v5.2** universal burger-menu navigation (desktop + mobile), reads `config/menuGroups.ts` 🔶 | all pages | – |
| `src/DashboardHome.tsx` | **v5.2:** greeting + menu prompt + "Indian Heritage — coming soon" placeholder (card grid removed) 🔶 · *v5.1: card grid from `DASHBOARD_CONTAINERS`* | `home` | – |
| `src/DashboardPage.tsx` | **LEGACY** dark landing page; v5.1: *only its exported `NavBar` was used*. **v5.2: NavBar moved to `NavBar.tsx` → this file is probably deletable now 🔶 (verify no import remains)** | – | – |
| `src/SourcesPage.tsx` | Sources list + fake upload UI (legacy dark) | `sources`, `upload` | – |
| `src/SimulationsPage.tsx` | **DEAD** (imported in App, never rendered) ✅ safe to delete | – | – |
| `src/config.ts` | **Legacy config file**: credentials, COLLECTIONS, SIMULATIONS(18), SOURCES | LoginPage, SourcesPage | – |

### 1.2 `src/config/` (data layer, 10 files in v5.1 → 14 files after v5.2)
| File | Purpose | Storage key(s) |
| :--- | :--- | :--- |
| `content.ts` | Home cards (`DASHBOARD_CONTAINERS`), SIMULATIONS(9), PRACTICALS(6), `GITHUB_BASE` | – |
| `users.ts` | Viewer accounts | `knowledgeos_users` |
| `practicalStore.ts` | Admin-editable practicals | `knowledgeos_practicals_v2` |
| `mockTestStore.ts` | Category → Exam → Mock test tree | `knowledgeos_mocktests_v2` |
| `govtExamStore.ts` | Exam configs + 18 seed PYQs + PYQ CRUD (tombstones) | `knowledgeos_pyq_v1` |
| `analyticsStore.ts` | Test results + study sessions + aggregates | `knowledgeos_analytics_results`, `…_sessions` |
| `chemStore.ts` | 118 elements, molar-mass parser, solubility matrix | – |
| `codeSnippetStore.ts` | Snippet seeds (~17) + CRUD | `knowledgeos_snippets_v1` |
| `playgroundStore.ts` | HTML / chemistry / LaTeX templates (6 seeds) | `knowledgeos_playground_templates` |
| `stemStore.ts` | Lesson plans + rubrics | `knowledgeos_lessons_v1`, `knowledgeos_rubrics_v1` |
| `menuGroups.ts` | **NEW v5.2** grouped categories for the burger menu (ids must equal `App.tsx` page strings, B70) 🔶 | – |
| `linkStore.ts` | **NEW v5.2** generic link-store factory: seeds + overrides + tombstones + custom links. *System engine living in the data folder — consider moving to `src/core/` (§3.2)* 🔶 | dynamic per store key |
| `simulationStore.ts` | **NEW v5.2** 9 seed simulations on the GitHub-Pages base (B68) 🔶 | `knowledgeos_simulations_v1` |
| `artCraftStore.ts` | **NEW v5.2** Art & Craft embed config (file name must start with lowercase `a`, B69) 🔶 | `knowledgeos_artcraft_v1` |

### 1.3 `src/sections/` (one file = one dashboard card)
| Section file | Home card | Page id | Own data? | Storage key(s) |
| :--- | :--- | :--- | :--- | :--- |
| `SimulationsSection.tsx` | Simulations & Animations | `simulations` | **v5.2:** `simulationStore` (9 seeds, admin add/edit/delete) via `linkStore` + `ui/linkKit` 🔶 · *v5.1: hard-coded `SIMS` (18)* | `knowledgeos_simulations_v1` |
| `MockTestSection.tsx` | Mock Test & Assessment | `mocktest` | `mockTestStore` | via store |
| `PracticalsSection.tsx` | Practicals | `practicals` | `practicalStore` | via store |
| `ArtCraftSection.tsx` | Art & Craft | `artcraft` | **v5.2:** `artCraftStore` via `linkStore` + `ui/linkKit` 🔶 · *v5.1: hard-coded `BASE`* | `knowledgeos_artcraft_v1` |
| `StudyMaterialsSection.tsx` | Study Materials (nav: "Notes") | `studymaterials` | inline | `knowledgeos_notes` |
| `FutureProjectsSection.tsx` | Future Projects | `futureprojects` | inline | `knowledgeos_projects` |
| `PdfReaderSection.tsx` | PDF & Notes Reader | `pdfreader` | inline | `knowledgeos_pdfdocs` |
| `PlaygroundSection.tsx` | Code & Science Lab | `playground` | `playgroundStore` | via store |
| `AnalyticsSection.tsx` | Learning Analytics | `analytics` | `analyticsStore` | via store |
| `ChemToolkitSection.tsx` | Chemistry Toolkit | `chemtoolkit` | `chemStore` + inline `REACTION_DB` | – |
| `GovtExamSection.tsx` | Govt Exam Prep | `govtexam` | `govtExamStore` + inline | `knowledgeos_custom_quiz_history`, `knowledgeos_pyq_mastery` |
| `CodeSnippetSection.tsx` | Code Snippet Vault | `codesnippet` | `codeSnippetStore` | via store |
| `StemClassroomSection.tsx` | STEM Classroom Studio | `stemclassroom` | `stemStore` + inline slides | `knowledgeos_slides_v1` |
| `AdminPanel.tsx` | (admin pill on home) | `admin` (admin only) | `users.ts` | via store |

### 1.4 Root & tooling files
| File | Purpose |
| :--- | :--- |
| `index.html` | Vite shell; `<title>axatdash</title>`; `#root`; loads `/src/main.tsx` |
| `vite.config.ts` | **`export default { base: './' }` only** — no plugins, no alias (B60) |
| `tsconfig.json` | strict, bundler resolution, `jsx: react-jsx`, `noEmit`, `paths @/*` (B62) |
| `package.json` | scripts `dev` / `build` (= `vite build`, no tsc) / `preview` / `format` (= `oxfmt`) |
| `.github/workflows/deploy.yml` | push to `main` → `npm install` → `npm run build` → Pages (§4.3) |
| `.mise.toml` | Node 22, pnpm 10.34.3 |
| `.gitattributes` | **Git LFS for png/jpg/pdf/fonts/zip/…** (B65) |
| `.gitignore` | node_modules, dist, build, .cache, `.env*`, .vite, logs, `/.plugins/`, `/.opencode-skills/` |
| `AGENTS.md` / `CLAUDE.md` | AI-agent rules; `CLAUDE.md` is just `@AGENTS.md`; **AGENTS.md is outdated (B61)** |
| `package-lock.json` + `pnpm-lock.yaml` | two lockfiles with different versions (B64) |

---

### 1.5 `src/ui/` — shared UI kit (NEW v5.2, first piece of roadmap §11.3)
| File | Purpose |
| :--- | :--- |
| `ui/linkKit.tsx` | `LinkItemForm` (add/edit an item: title, URL, …) and `LinkIframeModal` (full-screen viewer, Esc closes) — shared by Simulations & Art & Craft; **intended to replace the 4 copy-pasted `IframeModal`s (B45)** 🔶 |

---

## 2. Symptom router — "problem aaye toh kaun si file upload karun?"

| What you see / want | Upload (besides this README) | Look at bug / § |
| :--- | :--- | :--- |
| Burger menu / navigation drawer broken, page opens wrong section | `NavBar.tsx`, `config/menuGroups.ts`, `App.tsx` | §0.6, B70 |
| Simulation or Art & Craft admin item missing / not saving / deleted item came back | `config/simulationStore.ts`, `config/artCraftStore.ts`, `config/linkStore.ts`, `ui/linkKit.tsx` | §0.6, B1, B68 |
| Only 9 simulations (earlier there were 18) / simulation iframe 404 | `config/simulationStore.ts` | B68, B31 |
| `npm install` / build error "Cannot find native binding" (rolldown) | delete `node_modules` + `package-lock.json`, run `npm install` (then commit new lock) | B64 |
| Works on Windows/macOS but fails on GitHub Actions ("Cannot find module './artCraftStore'") | the import line + the real file name (case!) | B69 |
| Login fails / login animation / skull screen | `LoginPage.tsx`, `config.ts`, `config/users.ts` | §6, B3–B8, B43 |
| Viewer can't log in on friend's phone | `AdminPanel.tsx`, `config/users.ts` | B1, B43 |
| Admin buttons visible/invisible wrongly | `App.tsx` (role) + the section | B3, §6 |
| Home card wrong text / count / missing | `DashboardHome.tsx`, `config/content.ts` | §5.4, B12/B40 |
| Navbar link missing / mobile menu (v5.2) | `NavBar.tsx`, `config/menuGroups.ts`, `App.tsx` | §5.2, B70 |
| Add a new page/section | `App.tsx`, `config/content.ts` + new file | §14.2 |
| Fonts / global CSS / blank page on load | `App.tsx` (GlobalStyles), `index.css`, `index.html`, `main.tsx` | B17, B60, B63 |
| Site works locally but not on Pages / old version on Pages | `deploy.yml`, `package.json`, both lockfiles, `vite.config.ts` | B64, B65, B66 |
| Build error / type error | the erroring file + `tsconfig.json`, `vite.config.ts` | B60, B62 |
| Simulation card missing / 404 inside iframe | `sections/SimulationsSection.tsx` | B31, §7.5 |
| Add a simulation | **v5.2: no code needed** — Admin → Simulations → add (paste GitHub link); only in your browser (B1). Seeds: `config/simulationStore.ts` | §0.6 |
| Practical doesn't show on other device | `PracticalsSection.tsx`, `config/practicalStore.ts` | **B1** |
| Practical iframe blank | `PracticalsSection.tsx` (URL?) | B47, B56 |
| Mock test JSON crashes / no timer / not in analytics | `MockTestSection.tsx`, `config/mockTestStore.ts`, `config/analyticsStore.ts` | B30, B38 |
| Custom quiz scores wrong / blank page at timeout | `GovtExamSection.tsx` | **B26, B27** |
| Wrong PYQ answer shown | `config/govtExamStore.ts` | B9 |
| Exam simulator has only 20 questions | `GovtExamSection.tsx`, `config/govtExamStore.ts` | B39 |
| Analytics empty | `AnalyticsSection.tsx`, `config/analyticsStore.ts` + the quiz section | **B30** |
| Chemistry balancer says "could not balance" | `PlaygroundSection.tsx` | **B28**, B29 |
| Periodic table / molar mass / 3D viewer / reactions | `ChemToolkitSection.tsx`, `config/chemStore.ts` | B50, B22 |
| Code snippet won't delete / markdown render issue / sandbox | `CodeSnippetSection.tsx`, `config/codeSnippetStore.ts` | B2, B41, B42 |
| Lesson plan / rubric (negative score, delete) | `StemClassroomSection.tsx`, `config/stemStore.ts` | B2, B37 |
| Whiteboard offset / not working on phone | `StemClassroomSection.tsx` | **B35** |
| Slide deck / worksheet print | `StemClassroomSection.tsx` | B36 |
| Notes upload "file stored" but no preview | `StudyMaterialsSection.tsx` | B33 |
| PDF doesn't open in reader | `PdfReaderSection.tsx` | B34, B65 |
| Ideas board edit/status | `FutureProjectsSection.tsx` | B52 |
| Art & Craft iframe | `ArtCraftSection.tsx` | B56–B59 |
| Layout broken on phone (my main device) | the section file + screenshot | **B44** |
| Slow first load / lag | `App.tsx`, `vite.config.ts`, the heavy section | B15, B17, §12 |
| Data lost after clearing browser | the relevant `*Store.ts` | **B1**, B10 |
| Make content editable by me but visible to all | relevant store + section | §11.2 (manifest.json) |

---

## 3. Big picture

KnowledgeOS is a **front-end-only single-page** personal hub (chemistry teacher / govt-exam learner). Login → card grid → one section at a time. **No backend.** Data = TypeScript seed arrays + browser `localStorage` + HTML pages hosted on GitHub Pages and loaded in iframes.

```
index.html → main.tsx → <App/>
   ├─ no session → <LoginPage/>
   └─ session    → <NavBar/> + ONE page chosen by `page` state
                      ├─ DashboardHome  ← DASHBOARD_CONTAINERS (config/content.ts)
                      └─ <Section onBack isAdmin/>  ←→  config/*Store.ts  ←→  localStorage
                                                   └→ iframes → GitHub Pages (Akshat repo)
```

**Owner's goals:** (1) content added without code changes (paste a GitHub link, no code edit), (2) every part **isolated** — one broken section must not affect the rest, (3) everything modifiable when admin is logged in, (4) fast / smooth / futuristic, (5) AI-friendly documentation so only the needed file is uploaded.

> ⚠️ **#1 architectural truth (B1):** everything the admin adds (practicals, mock tests, notes, PDFs, projects, snippets, lesson plans, **viewer accounts**…) lives in **that browser's localStorage only**. Other devices/visitors see only seed data written in code. Clearing site data erases everything.

### 3.2 System layer (Drive C) vs Content layer (Drive D) — owner's original design
Owner's principle: **system files should almost never change; content should change freely without touching system code** (like C: for OS, D: for data).

| Layer | Meaning | Files (current mapping 🔶) | Rule |
| :--- | :--- | :--- | :--- |
| **C — System** | shell, routing, auth, shared UI, store engine, build/CI | `main.tsx`, `App.tsx`, `LoginPage.tsx`, `DashboardHome.tsx`, `DashboardPage.tsx` (NavBar), `index.html`, `index.css`, vite/ts/CI files, *(future)* `src/ui/*`, `createStore`, `sections/registry.ts` | changes rarely; any change must pass typecheck + build; sections never edit it |
| **D — Content/Data** | what the user sees and the admin edits | `src/config/*` (seeds, stores, content.ts), the `Akshat` GitHub-Pages repo (simulations, practicals, eportfolio), *(future)* `manifest.json` | changes often; **must never require editing C files** (this is the "paste a GitHub link, zero code change" feature) |
| **Sections** | feature modules sitting between C and D | `src/sections/*` | read D through stores; plug into C through the `({onBack,isAdmin})` contract |

Known violations of the C/D split (fix list): content hard-coded in section files — `SIMS` + `THUMBS` (Simulations), `REACTION_DB` (ChemToolkit), `BASE` URL (ArtCraft), `SEED_SLIDES` (StemClassroom), seeds inside PdfReader/FutureProjects, `config.ts` legacy mixing credentials + content. Moving these into `config/` / manifest is roadmap §11.3.
**v5.2 progress:** the Simulations `SIMS` list and the ArtCraft `BASE` URL were moved into `simulationStore.ts` / `artCraftStore.ts` ✅ (two violations fixed). New files mapping: `NavBar.tsx`, `ui/linkKit.tsx` = **C**; `menuGroups.ts`, `simulationStore.ts`, `artCraftStore.ts` = **D**; `linkStore.ts` = **C engine sitting in the D folder** → move to `src/core/` (or `src/lib/`) so `config/` contains data only.

### 3.1 Isolation reality check ("blast radius")
Goal: one section's failure must not touch others. Current state:

| Property | Today | Consequence |
| :--- | :--- | :--- |
| Sections import each other? | **No** ✅ (each file only imports its own store) | good, keep this rule |
| Shared UI code? | copy-pasted helpers per file (B45) | a fix must be repeated ×N, but also failures don't propagate ✅ |
| Error handling | **no ErrorBoundary anywhere** (B15) | any render exception in one section → **white screen for the whole app** (B27 proves it can happen) |
| Loading | all 14 sections imported eagerly in `App.tsx` | a syntax/runtime error at import time breaks the whole bundle; slow first load |
| Storage | each section owns its own `knowledgeos_*` keys ✅ | isolated, except `analyticsStore` which is *intended* to be shared (B30) |
| Global state | only `userName`, `userRole`, `page` in `App.tsx` | tiny, good |
| Same-origin iframes | iframed Akshat pages are same-origin with the dashboard (B56) | embedded page can read all dashboard localStorage |

**Target isolation architecture (roadmap §11.3):** `SECTIONS` registry + `React.lazy` + a per-section `ErrorBoundary` + shared `src/ui/` kit + `createStore()` helper. Result: a crashing section shows "this section failed — back to dashboard" and nothing else changes.

---

## 4. Repository, tooling & deploy

### 4.1 Layout
```
Dashboard-project-main/
├─ .github/workflows/deploy.yml
├─ AGENTS.md, CLAUDE.md, README.md
├─ .mise.toml, .gitignore, .gitattributes
├─ index.html, vite.config.ts, tsconfig.json, package.json
├─ package-lock.json  +  pnpm-lock.yaml        ⚠ two lockfiles (B64)
└─ src/
   ├─ main.tsx · index.css · vite-env.d.ts
   ├─ App.tsx · LoginPage.tsx · DashboardHome.tsx · DashboardPage.tsx(legacy) · SourcesPage.tsx · SimulationsPage.tsx(dead)
   ├─ config.ts            (FILE)   ← name clashes with folder below (B13)
   ├─ config/              (FOLDER) content.ts, users.ts, 8 *Store.ts
   ├─ imports/             5 unreferenced files: 62052.jpg, 62054.jpg, Screenshot__17_.png, Gallery.html, axat_mock.html (B67)
   └─ sections/            14 section files
```
`import … from "./config"` resolves to the **file** `config.ts` (file wins over folder) — works only because `config/` has no `index.ts`. **Never add `config/index.ts`** (B13).

### 4.2 Tooling facts (✅)
| Item | Real content | Notes |
| :--- | :--- | :--- |
| `vite.config.ts` | `export default { base: './' }` | no `defineConfig`, **no plugins, no `@` alias** (B60). JSX still compiles because Vite 8 (oxc) reads `jsx: react-jsx` from tsconfig; no Fast Refresh |
| `tsconfig.json` | strict, `target ES2020`, `module ESNext`, `moduleResolution bundler`, `jsx react-jsx`, `noEmit`, `types ["node"]`, `paths {"@/*": ["./src/*"]}`, `ignoreDeprecations "6.0"`, include `src` + `vite.config.ts` | `ignoreDeprecations "6.0"` vs TS 5.9.3 may error 🔶; no `noUnused*` (B62) |
| `package.json` | name `axat-dashboard`, `"type":"module"`; deps react/react-dom ^19; devDeps vite ^8.0.5, @vitejs/plugin-react ^6, tailwindcss ^4, @tailwindcss/vite ^4, typescript ^5.7, oxfmt ^0.2, @types/* | plugin-react & @tailwindcss/vite installed but unused (B60). `build` never runs `tsc` (B62) |
| `index.html` | title `axatdash`, viewport meta, `#root`, `/src/main.tsx` | no favicon/description/theme-color/fonts link (B63) |
| `main.tsx` | `ReactDOM.createRoot(...).render(<React.StrictMode><App/></React.StrictMode>)` | StrictMode double-runs effects in **dev** (can make boot/login effects look doubled, B5) |
| `index.css` | `@import 'tailwindcss';` + `html, body, #root { height: 100%; }` | Tailwind directives only inlined as raw CSS (no plugin) — utilities likely inactive 🔶; preflight probably loads 🔶 |
| `.mise.toml` | `node = "22"`, `"npm:pnpm" = "10.34.3"` | Vite 8 needs Node ^20.19 or ≥22.12 |
| Lockfiles | pnpm: react 19.2.4, vite 8.0.5, tailwind 4.2.2, plugin-react 6.0.1 · npm: react 19.3.0, vite 8.3.4, tailwind 4.3.3, plugin-react 6.1.2 | CI uses **npm** → live site = npm versions (B64) |
| `.gitattributes` | LFS for images, video, audio, 3D, archives, **pdf/docx/xlsx/pptx**, fonts, data/ML, db, executables, wasm… | B65 |

### 4.3 CI/CD (`deploy.yml` ✅)
| Step | Real value |
| :--- | :--- |
| Trigger | `push` to `main` only (no PR build, no manual dispatch) |
| Permissions | `contents: read`, `pages: write`, `id-token: write` |
| Checkout | `actions/checkout@v4` — **no `lfs: true`** |
| Node | `actions/setup-node@v4`, `node-version: 20` (EOL Apr 2026, no cache) |
| Install | **`npm install`** (uses `package-lock.json`) |
| Build | `npm run build` = `vite build` (no `tsc`, no tests) |
| Upload / Deploy | `upload-pages-artifact@v3` (`./dist`) → `deploy-pages@v4`, environment `github-pages` |

Flow: push → build `dist/` → deploy. Live URL works because `base: './'`. Needs Settings → Pages → Source = **GitHub Actions** 🔶.

**Proposed workflow** (fixes B64/B65/B66; remove the `tsc` line until B62 is clean):
```yaml
name: Deploy Vite Site to Pages
on:
  push: { branches: [main] }
  pull_request:
  workflow_dispatch:
concurrency: { group: pages, cancel-in-progress: true }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: ./dist }
  deploy:
    if: github.ref == 'refs/heads/main'
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

**Proposed `vite.config.ts`** (only if you keep Tailwind/plugins, D3 — `__dirname` is undefined in ESM, so use `import.meta.url`):
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
```
If you drop Tailwind: delete the `@import 'tailwindcss'` line and remove `tailwindcss`, `@tailwindcss/vite` (optionally keep plugin-react for Fast Refresh).

### 4.4 Commands
`npm ci` → `npm run dev` → `npm run build` (→ `dist/`) → `npm run preview`. `npm run format` runs **oxfmt over the whole repo** — can rewrite every inline-style file; run only in a separate commit.

### 4.5 `AGENTS.md` / `CLAUDE.md`
`CLAUDE.md` = `@AGENTS.md`. `AGENTS.md` claims vite.config has React + Tailwind plugins and an `@` alias (false), says "Vite 6+" (it is 8), tells agents to use Tailwind classes (won't work), and only documents `App.tsx`/`main.tsx`. **Replace** it with the short guide in §15.4 (B61).

---

## 5. App shell

### 5.1 `App.tsx` ✅
- **State:** `userName` (from `localStorage.knowledgeos_session`), `userRole` (`knowledgeos_role`, default `viewer`), `page` (default `home`), `mounted`.
- **Handlers:** `handleLogin(name, role="admin")`, `handleLogout()`, `handleNavigate(p)` (blocks `admin` for non-admin; smooth scroll to top).
- **Routing = state, not React Router.** (long `if (page === …)` chain, B16)

| `page` | Component | | `page` | Component |
| :--- | :--- | :--- | :--- | :--- |
| `home` | DashboardHome | | `analytics` | AnalyticsSection |
| `simulations` | SimulationsSection | | `chemtoolkit` | ChemToolkitSection |
| `mocktest` | MockTestSection | | `govtexam` | GovtExamSection |
| `practicals` | PracticalsSection | | `codesnippet` | CodeSnippetSection |
| `artcraft` | ArtCraftSection | | `stemclassroom` | StemClassroomSection |
| `studymaterials` | StudyMaterialsSection | | `admin` (admin only) | AdminPanel |
| `futureprojects` | FutureProjectsSection | | `sources` / `upload` | SourcesPage + Footer |
| `pdfreader` | PdfReaderSection | | `collection:<id>` | CollectionDetail (legacy) + Footer |
| `playground` | PlaygroundSection | | | |

- **Section contract:** every section is `({ onBack, isAdmin })`.
- `GlobalStyles()` is rendered here: Google fonts via `@import` (B17), keyframes `spin, pulseDot, particleFloat, blobDrift, fadeSlideUp, cardEntrance, scrollPulse, shimmer` (**no `shake`**, B6), classes `.responsive-grid`, `.desktop-nav`, `.mobile-menu-btn`, `.hide-mobile`.
- **Rule:** a card `id` in `DASHBOARD_CONTAINERS` must equal a `page` string above.
- Unused imports in `App.tsx`: `DashboardPage` (default), `SimulationsPage`, `SIMULATIONS`, `GITHUB_SIMULATIONS_BASE`, `PERSONAL_CREDENTIALS`, `findUser`.

### 5.2 `NavBar` (exported from `DashboardPage.tsx`) ✅
> 🔄 **v5.2:** replaced by `src/NavBar.tsx` — a universal **burger menu** (desktop + mobile) built from `config/menuGroups.ts` 🔶. The text below describes the **v5.1** navbar (4 links + avatar + `≡` dropdown) and is kept for history.
Fixed 58 px white bar. Links (`navLinks`): `home`→Dashboard, `simulations`, `practicals`, `studymaterials`→"Notes". Avatar + name + Sign out. ≤768 px: `≡` dropdown (`.desktop-nav` / `.mobile-menu-btn`). Every section uses `paddingTop: 58` to clear it.

### 5.3 `DashboardHome.tsx` ✅
> 🔄 **v5.2:** card grid removed; home shows greeting + prompt to open the menu + "Indian Heritage — coming soon" placeholder 🔶. Adding a page now means: route in `App.tsx` **+ entry in `menuGroups.ts`** (not `DASHBOARD_CONTAINERS`). Whether `DASHBOARD_CONTAINERS` in `content.ts` is still used ❓ — if not, it is dead code (B12/B40 become moot). The text below is the v5.1 behaviour.
Light theme. Greeting, "Your Knowledge Hub", admin pill → `admin`, grid of `ContainerCard` from `DASHBOARD_CONTAINERS` (`enabled` filter). **Add / hide / reorder cards = edit `config/content.ts` only.**

### 5.4 Home cards (`content.ts`) vs reality ✅
> 🔄 v5.2: the home grid no longer renders these cards (🔶). Table kept because it also documents what each section *really* contains (tabs/tools).
| id | Card text says | Section actually has |
| :--- | :--- | :--- |
| simulations | "9 simulations" | **18** in the section (count comes from `content.ts` list) |
| mocktest | "3 sub-sections: Mock Tests (K-12, JMI, DRDO), Quiz (Topic Selector), Auto Assessment" | only Category→Exam→Mock tree; **no topic quiz / auto-assessment** (B40) |
| practicals | "6 practicals" | live count from store (card count static) |
| playground | "3 tools" | 3 tabs ✓ |
| chemtoolkit | "4 tools" | **6 tabs** (adds 3D Viewer, Reactions) |
| govtexam | Sim, Flashcards, Negative marking | + **Custom Quiz** tab |
| codesnippet | Python/JS/TS/HTML/SQL/Markdown | + **Sandbox** & **Inspector (JSON + REST client)** tabs |
| stemclassroom | Lesson Plans, Rubric, Scoring, Export | + **Whiteboard** & **Slide Deck** tabs |

---

## 6. Authentication & login ✅ (`LoginPage.tsx`)

| | Admin (Owner) | Viewer |
| :--- | :--- | :--- |
| Defined in | `PERSONAL_CREDENTIALS` (`config.ts`: email + SHA-256 hash + name) | `knowledgeos_users` via `users.ts` |
| Username accepted | admin email **or** literal `akshat` (case-insensitive) | viewer's email |
| Check | `crypto.subtle.digest('SHA-256')` of typed password == hash | `findUser(email, password)` plain-text compare |

Flow: submit → admin check → viewer check → else denied. Success → `BootScreen` (11 terminal lines, ≈3 s) → `handleBootDone` → matrix canvas → after 400 ms `onLogin(name, role)` → App stores session in localStorage. Denied → red skull/eyes, `DeniedTerminal` fake log, TRY AGAIN. Components: `MatrixCanvas`, `SkullSVG`, `BootScreen`, `DeniedTerminal`. Roles: `admin` (edit + Admin Panel), `viewer` (read-only; each section hides edit UI via `isAdmin`). `AUTH_PROVIDERS` in `config.ts` is **not read** by LoginPage. Palette: neon `#baff00` / `#00ff88` / red `#ff2222`.
Issues: B3 (role trusted from localStorage — anyone can set `admin` in DevTools; hash is in the public bundle), B4 (plain-text viewer passwords), B5 (`BootScreen` effect may fire `onLogin` twice), B6 (`shake` keyframes missing), B7 (forced ≈3 s boot every login), B8 (no lockout), B43.
> **Security model in one line:** admin/viewer separation is **cosmetic UI gating**. Never store anything secret in this app.

---

## 7. Data layer

### 7.1 Static config
- **`config.ts` (legacy):** `AUTH_PROVIDERS`, `PERSONAL_CREDENTIALS`, `COLLECTIONS` (10 fake cards), `SIMULATIONS` (18, root-path underscore file names, fields `label/accent/category/file`), `GITHUB_SIMULATIONS_BASE`, `GITHUB_UI_REPO`, `SOURCES`.
- **`content.ts`:** `GITHUB_BASE` (duplicate), `SIMULATIONS` (9, same wrong root paths), `PRACTICALS` (6, mirrors practicalStore seed), `DASHBOARD_CONTAINERS` (13 cards). Header says "single source of truth" — it is not (B11, B31): **three different simulation lists** exist (`config.ts`, `content.ts`, `SimulationsSection.SIMS`) with three different shapes.

### 7.2 Store reference (shapes & behaviour)
- **practicalStore** — `Practical{id,title,label,icon,accent,desc,tags[],type:"github"|"html",content,createdAt}`; API `getPracticals/addPractical/updatePractical/deletePractical/reorderPracticals` (reorder unused by UI); `ACCENT_OPTIONS`, `ICON_OPTIONS`. Empty storage → seeds return (B2/B48).
- **mockTestStore** — `MockCategory{id,name,icon,exams[]}` → `MockExam{id,name,tests[]}` → `MockTest{id,name,type:"github"|"json",content}`. JSON test = `{title, duration, questions:[{q, opts[4], ans(index)}]}` (`duration` ignored by runner, B38). API `get/add/rename/delete` for Category, Exam, Test.
- **govtExamStore** — `EXAM_CONFIGS` (SSC CGL 100Q/60min/−0.5/+2 with 4 `sections`; UPSC CSAT 80Q/120min/−0.333/+2.5; GATE 65Q/180min/−0.333/+2; DSSSB 200Q/120min/−0.25/+1; IBPS PO 100Q/60min/−0.25/+1). `PYQQuestion{id,exam,year,subject,question,opts[4],answer(0-based),explanation}`; 18 seeds; storage = map id→PYQ|`null` (tombstone ✅ correct); `getPYQs/savePYQ/deletePYQ/generateId`.
- **analyticsStore** — `TestResult`, `StudySession`; `log/get/delete`; aggregates `getSubjectStats/getTotalStudyMinutes/getAvgAccuracy/getActivityByDate`. Caps: 200 results, 500 sessions. **`logTestResult` is never called anywhere (B30).**
- **chemStore** — `ELEMENTS` (118, with `row/col` grid; lanthanides row 9, actinides row 10), `CAT_STYLES` (Tailwind classes — **unused**), `ELEMENT_MAP`, `parseMolarMass` (nested parentheses OK; no hydrates/charges), `SOLUBILITY` (10 cations × 8 anions: S/SS/I).
- **codeSnippetStore** — `LANGUAGES`, `CodeSnippet`, ~17 seeds, `getSnippets/saveSnippet(upsert)/deleteSnippet/generateId` (dead code after `return`, B20).
- **playgroundStore** — `PlaygroundTemplate{id,name,type:"html"|"chemistry"|"latex",content}`; 6 seeds; `getTemplates/saveTemplate/deleteTemplate`.
- **stemStore** — `LessonPlan`/`LessonActivity` (phases Opening → Direct Instruction → Guided Practice → Independent Practice → Closure), `Rubric`/`RubricCriterion`/`RubricLevel` (Excellent 4 / Proficient 3 / Developing 2 / Beginning 1); 3 lesson seeds, 2 rubric seeds; `get/save/delete` each; `generateId`.
- **users** — `AppUser{id,email,password(plain),name,role,note?,addedAt}`; `getUsers/saveUsers/addUser/updateUser/removeUser/findUser`.

### 7.3 localStorage inventory (complete ✅)
| Key | Owner | Contents |
| :--- | :--- | :--- |
| `knowledgeos_session` / `knowledgeos_role` | App | name / `admin`\|`viewer` |
| `knowledgeos_users` | users.ts | viewer accounts (**plain-text passwords**) |
| `knowledgeos_practicals_v2` | practicalStore | `Practical[]` |
| `knowledgeos_mocktests_v2` | mockTestStore | category tree |
| `knowledgeos_pyq_v1` | govtExamStore | id → PYQ \| null |
| `knowledgeos_pyq_mastery` | GovtExamSection | array of mastered PYQ ids |
| `knowledgeos_custom_quiz_history` | GovtExamSection | last 20 custom-quiz scores |
| `knowledgeos_analytics_results` / `_sessions` | analyticsStore | results (≤200) / sessions (≤500) |
| `knowledgeos_snippets_v1` | codeSnippetStore | snippets |
| `knowledgeos_playground_templates` | playgroundStore | templates |
| `knowledgeos_lessons_v1` / `knowledgeos_rubrics_v1` | stemStore | plans / rubrics |
| `knowledgeos_slides_v1` | StemClassroomSection | slide deck (inline, not in store) |
| `knowledgeos_notes` | StudyMaterialsSection | notes (text only, B33) |
| `knowledgeos_pdfdocs` | PdfReaderSection | docs + bookmarks |
| `knowledgeos_projects` | FutureProjectsSection | ideas board |

Backup today: DevTools → Application → Local Storage → copy all `knowledgeos_*` keys (an export/import button is on the roadmap).

### 7.4 Seed + user-data behaviour (4 inconsistent patterns)
| Pattern | Used by | Behaviour | Problem |
| :--- | :--- | :--- | :--- |
| A. seed only if storage empty | practicalStore, playgroundStore, PdfReader, FutureProjects | stored list replaces seed | deleting everything resurrects seed |
| B. stored + append missing seeds | stemStore, codeSnippetStore | seeds always merged | **"Delete" on a seed item does nothing visible — it reappears instantly** |
| C. seed + tombstones | govtExamStore | deleted seed stored as `null` | ✅ correct |
| D. stored only | mockTestStore, analyticsStore, users, notes | simple | fine |

### 7.5 Where the Akshat GitHub-Pages content lives ✅
Both repos are on origin `https://2025akshat-lang.github.io` (⚠ same-origin, B56).
| Used by | Base URL | Files |
| :--- | :--- | :--- |
| Practicals (seed URLs) | `…/Akshat/` | `Butterfly_debugged_preserve_all.html`, `Fullwa.html`, `Biochemistry.html`, `instrumental.html`, `Chemistry.html`, `Lab_visit.html` |
| SimulationsSection | `…/Akshat/animation/files/` (trailing `/`) | 18 files **with spaces/mixed names**: `Water_cycle.html`, `Evaporation Vs boiling.html`, `Distillation setup.html`, `crystallization.html`, `vaccum evaporation.html`, `Chromatography.html`, `Sublimation.html`, `Carbon cycle.html`, `Magnets direction.html`, `Solubility.html`, `solar system.html`, `tyndall effect.html`, `rutherford-goldfoil.html`, `cathode_ray_tube_lab.html`, `Thomson Plum Pudding Model 3D (Watermelon).html`, `temperature-scale.html`, `bohr_model_axat.html`, `neuclear-reactor.html` |
| ArtCraftSection | `…/Akshat/eportfolio` (**no trailing `/`**) | `Art and craft.html` |
| config.ts / content.ts / SourcesPage / dead SimulationsPage | `…/Akshat/` root + underscore names | `Water_cycle.html`, `Evaporation_Vs_boiling.html`… ⚠ likely 404 (B31) |
| UI experiments | `…/ui-design-ideas-akshat/` | BRAIN login origin |

---

## 8. Section kundlis — one card per file

Format: **Purpose · Data · Features/Tabs · Internals · Bugs (IDs) · Suggestions.** `isAdmin` = admin; viewers read-only unless stated. **Isolation:** every section below is independent (imports only its own store) ✅; none has an ErrorBoundary (B15).

### 8.1 `SimulationsSection.tsx` — page `simulations`
> 🔄 **SUPERSEDED in v5.2 (card below = v5.1, old).** Now: data from `config/simulationStore.ts` (9 seeds, key `knowledgeos_simulations_v1`) through `linkStore` (seeds + overrides + tombstones + custom links); admin can add / edit / delete / rename, paste GitHub links; viewer = `ui/linkKit` `LinkIframeModal` (Esc closes). Fixed: B32, B2 (for this section), B53 partly. **Open:** B1 (admin additions are browser-only), B56 (same-origin iframes), **B68** (9 vs 18 simulations — verify seeds/paths). Upload the new section + stores to get a proper v5.2 card.
- **Purpose:** gallery of 18 HTML simulations; click → full-screen iframe modal (`IframeModal`) or open in new tab.
- **Data:** own `SIMS` array `{id,title,file,category,thumb|html}`. `BASE = …/Akshat/animation/files/`; `simUrl(file) = BASE + encodeURIComponent(file)`. First 7 use React SVG thumbs (`WaterCycleThumb`, `EvaporationThumb`, `DistillationThumb`, `CrystalThumb`, `VacuumThumb`, `ChromaThumb`, `SublimationThumb`); the other 11 use `THUMBS[html]` strings injected with `dangerouslySetInnerHTML` (keys used: carbonCycle, magnets, solubility, solarSystem, tyndall, rutherford, cathodeRay, thomson, tempScale, bohr, nuclear).
- **Features:** search box, category pills (`category.split(" /")[0]`), staggered `cardEntrance` animation, dark card style.
- **Add a simulation:** upload HTML to `Akshat/animation/files/` → append `{id,title,file,category,html:"<key>"}` to `SIMS` (+ add an SVG to `THUMBS` or reuse one).
- **Bugs:** B31 (3 inconsistent bases, count mismatch), B32 (heading `#f8f8ff` + search text on light page ⇒ near-invisible), B53 (unused `MixtureThumb/MindmapThumb/LabThumb/ChemThumb` and 7 unused THUMBS keys), B49 (modal: no Esc/scroll-lock), B56 (same-origin iframe), "Class 9th Science Model" + "3D Simulation" badges hard-coded on every card, no empty-search state, `isAdmin` unused.
- **Suggest:** read list from `Akshat/manifest.json` (§11.2); generate thumbs from iframe screenshot or `thumb` field; per-item `class`/badge.

### 8.2 `MockTestSection.tsx` — page `mocktest`
- **Purpose:** 3-level browser **Categories → Exams → Mock tests**; each mock is a GitHub-hosted HTML page (iframe) or a JSON quiz run by built-in `QuizRunner`. Admin can add/rename/delete at every level and upload a `.json` file.
- **Components:** `InlineRename`, `IframeModal`, `QuizRunner`, `AddForm`, `CategoriesView`, `ExamsView`, `MockTestsView`, root with `view` state (`categories|exams|tests`).
- **JSON schema:** §7.2. Result screen: score/accuracy + per-question right/wrong.
- **Bugs:** B38 (`duration` ignored, no timer, no negative marking, JSON unvalidated → `data.questions.map` crash on bad shape; top back-button label wrong: in `exams` view says "Back to Dashboard" but goes to categories, in `tests` view label is blank), **B30 (result never logged to analytics)**, B44, B49, B56; each sub-view keeps its own copy of `cats` state.
- **Suggest:** call `logTestResult` on submit; honour `duration` with a timer; share one `QuizEngine` with GovtExam custom quiz; single breadcrumb header.

### 8.3 `PracticalsSection.tsx` — page `practicals`
- **Purpose:** cards for hands-on practicals; "Run Practical" opens iframe modal. **This is the "paste a GitHub link, no code change" feature.**
- **Data:** `practicalStore` only (`type:"github"` → URL iframe; `type:"html"` → raw HTML in a `data:text/html` iframe). `content.ts → PRACTICALS` only feeds the home-card count.
- **Admin UI:** add/edit (`PracticalForm` with icon picker, accent picker, tags, content-type toggle), delete. No reorder UI (store has `reorderPracticals`).
- **Bugs:** **B1** (added practicals invisible to others), B47 (large HTML in `data:` URL → use `srcDoc`; edit form rendered inside the narrow card; no URL validation), B2/B48, B49, B56 (any admin-pasted URL on `*.github.io` becomes same-origin).
- **Suggest:** drag-to-reorder with `reorderPracticals`; validate `https://`; "Test link" button; move seeds to manifest.json.

### 8.4 `ArtCraftSection.tsx` — page `artcraft`
> 🔄 **SUPERSEDED in v5.2 (card below = v5.1, old).** Now: `config/artCraftStore.ts` (key `knowledgeos_artcraft_v1`) via `linkStore` + `ui/linkKit`; admin can add/edit/delete/rename items; hard-coded URL duplication gone (**B57 ✅**). **Open:** B1, B56, B58 (loading/404 fallback ❓ unknown), B59 (mobile) — verify. File name must be `artCraftStore.ts` with lowercase `a` (B69).
- **Purpose:** single embedded page `…/Akshat/eportfolio/Art and craft.html` in a full-height dark iframe card + "Open full screen ↗" link.
- **Data:** hard-coded `BASE = "…/Akshat/eportfolio"` (no trailing slash); URL assembled twice with `${BASE}/Art%20and%20craft.html`. No state, no store. `isAdmin` accepted but unused (`_isAdmin`). Header label "Section 4 · Art & Craft" hard-coded; pink accent `#f472b6`.
- **Bugs:** B56 (same-origin iframe), B57 (duplicated URL string, inconsistent base), B58 (no loading/404 fallback), B59 (mobile nested scroll, dark card on light page, hard-coded labels), B31, B25.
- **Suggest:** generic `EmbedSection({title,url,accent,label})` reusable for any single-page module; build URL once via `new URL(file, base+"/")`; read from manifest; skeleton + "open in new tab" fallback.

### 8.5 `StudyMaterialsSection.tsx` — page `studymaterials` (navbar "Notes")
- **Purpose:** personal notes library: browse/search, preview overlay; admin uploads a file or pastes a YouTube transcript.
- **Data:** inline `Note{id,title,format,content,fileName?,fileSize?,topic?,uploadedAt,preview?}` in `knowledgeos_notes`; `useEffect` saves on every change. `detectFormat`: pdf / ppt(x) / txt+md+docx+doc→"text" / other.
- **Bugs:** **B33** — "Upload any format" misleading: only files with `type.startsWith("text/")` are read (truncated to 5000 chars); PDF/PPT/DOCX are **not stored** (only name & size) yet the preview says "File stored"; search ignores content; no edit; `uploadedAt` is a locale string (not sortable); `saveNotes` not try/catch (B10); overlay no Esc/backdrop close (B49); YouTube URL not clickable.
- **Suggest:** store only a *link* for binaries (GitHub Pages / Drive) or small files as base64 in IndexedDB; unify with PdfReader; add edit & content search.

### 8.6 `FutureProjectsSection.tsx` — page `futureprojects`
- **Purpose:** ideas board with status chips (idea → planning → building → paused), filter, add/rename/delete (admin).
- **Data:** inline `Project{id,title,desc,status,tags[],createdAt}`, key `knowledgeos_projects`, 3 seeds (ids "1","2","3").
- **Bugs:** B48 (empty → seeds return), only the **title** is editable, status cycles with no "done/archived", B10, B52.
- **Suggest:** kanban columns, "done" state, priority & target date, link a project to a Section/Repo.

### 8.7 `PdfReaderSection.tsx` — page `pdfreader`
- **Purpose:** document library (PDF link / HTML link / pasted text), categories + search, reader with Day/Night/Sepia, full-screen iframe, free-text bookmarks.
- **Data:** inline `PdfDoc{id,title,category,type,url,content?,bookmarks[],addedAt}`, key `knowledgeos_pdfdocs`, 1 seed text doc.
- **Bugs:** **B34** — placeholder suggests `raw.githubusercontent.com/...pdf`; GitHub raw usually won't render in an iframe 🔶 (use a Pages URL or `https://docs.google.com/viewer?embedded=true&url=…`); and **B65** (PDFs are LFS-tracked in this repo, so Pages/raw would serve pointer text); Day/Night/Sepia affect **only text notes**; bookmarks are labels not page positions; `selected` duplicates `docs` state; no edit; layout `300px 1fr` breaks on phone (B44); B48; viewers can add bookmarks (not admin-gated); B56.
- **Suggest:** embed PDF.js; store `page` in bookmarks and jump (`#page=N`); CSS-filter dark mode for iframes.

### 8.8 `PlaygroundSection.tsx` — page `playground` ("Code & Science Lab")
- **Tabs:** (1) HTML/JS editor with live preview (1.2 s debounce, **safe** `sandbox="allow-scripts"`), (2) Chemical-equation balancer, (3) LaTeX renderer (KaTeX from jsDelivr inside a sandboxed iframe).
- **Data:** `playgroundStore` templates (admin can save/delete).
- **Bugs:**
  - **B28 🔴** balancer brute-forces coefficients 1…9 with the *first compound fixed to 1*, then only divides by GCD ⇒ equations needing a first coefficient > 1 return "Could not balance". **3 of 6 Quick Examples fail** (`H2 + O2 -> H2O`, `Fe + O2 -> Fe2O3`, `Al + O2 -> Al2O3`) and so does the seeded "Iron Rusting" template. No parentheses support (`Ca(OH)2` mis-counted), max 5 compounds, max coeff 9.
  - **B29** `chemToHtml` subscripts *every* digit (coefficients become subscripts) and injects with `dangerouslySetInnerHTML` unescaped (self-XSS).
  - **B46** LaTeX "save name" input is shown only while `saveName !== ""`, so deleting all characters hides it.
  - B51 (needs internet for KaTeX), B44 (editor split pane fixed `1fr 1fr` / 420 px), B1.
- **Suggest:** replace brute force with integer null-space (Gaussian elimination with fractions); parse parentheses like `chemStore.parseMolarMass`; `<sub>` only after element symbols; SRI for KaTeX or bundle it.

### 8.9 `AnalyticsSection.tsx` — page `analytics`
- **Purpose:** stat cards (tests, avg accuracy, study time, best subject), tabs Overview / Test Log / Study Log; SVG bar chart (last 20), subject bars, 30-day heatmap, quick stats; admin can log/delete study sessions & delete results.
- **Data:** `analyticsStore` getters called on every render (no memo); `tick` + `key` force refresh.
- **Bugs:** **B30 🔴 nothing ever writes test results**, so Score History / Subject Performance / Test Log are always empty and the empty-state text ("Complete a quiz in the Mock Test section") is untrue; B19 (UTC date keys); overview grid `1fr 360px` not responsive (B44).
- **Suggest:** hook `logTestResult` into MockTest + GovtExam (simulator + custom quiz); CSV export; weekly goals.

### 8.10 `ChemToolkitSection.tsx` — page `chemtoolkit`
- **Tabs (6):** Periodic Table (18×10 CSS grid, hover popup, click modal), Molar Mass Calculator, Molecular Viewer (MolView iframe), Solubility Matrix, 🧬 3D Viewer (own canvas engine in `srcDoc`: 10 molecules, 3 render styles), ⚗ Reactions (`REACTION_DB`, 14 organic reactions, **defined inside this file**).
- **Data:** `chemStore` (`ELEMENTS`, `ELEMENT_MAP`, `parseMolarMass`, `SOLUBILITY`); own `CAT_COLORS`/`CAT_LABELS`.
- **Bugs / notes (B50):** `chemStore.CAT_STYLES` dead; "Empirical Formula:" label echoes the typed molecular formula (wrong); mass shown to 3 decimals = false precision (offer "NCERT rounded masses": H 1, C 12, N 14, O 16, Na 23, Cl 35.5…); % composition shown twice; Reactions search matches by substring (`"H"` matches almost everything); "Markovnikov's rule applies" for ethene hydration is irrelevant; MolView main-site embedding should be verified (an official embed host exists) 🔶; 3D viewer **mouse-only** and not DPR-scaled (B44); duplicate hover handlers; REACTION_DB should live in `config/` (convention 2).
- **Suggest:** pointer events in 3D viewer; move `REACTION_DB` → `chemStore`; element detail: electron configuration, oxidation states, state at STP.

### 8.11 `GovtExamSection.tsx` — page `govtexam`
- **Tabs:** (1) **PYQ Flashcards** (flip card, exam & subject filters, mastery progress, admin add/delete), (2) **Timed Exam Simulator** (select exam → question palette, mark-for-review, negative marking, review screen), (3) ⚡ **Custom Quiz** (subject, 5/10/15/20 Qs, 5/10/15/30 min, +2 / −0.25, history of last 20).
- **Data:** `govtExamStore` + keys `knowledgeos_pyq_mastery`, `knowledgeos_custom_quiz_history`.
- **Bugs:**
  - **B26 🔴 Custom Quiz off-by-one:** scoring/review use `q.answer - 1`, but `answer` is **0-based** everywhere else. Every custom-quiz answer is judged against the previous option; `answer: 0` becomes −1 (never correct). *Fix: 2 places, `q.answer - 1` → `q.answer`.*
  - **B27 🔴 Timer stale closure:** `submitQuiz` is called from a `setInterval` created in `startQuiz`, capturing the old `questions/answers` (`[]`). On timeout the score is computed on empty arrays and the review screen does `score.breakdown[i].userAns` → **TypeError → blank page** (no ErrorBoundary). Also calls `submitQuiz` inside a `setState` updater.
  - **B39** Simulator asks at most **20** questions (`Math.min(totalQuestions, 20)`) although duration is full (SSC 60 min for 100 Q), pads with questions from *other* exams, ignores `EXAM_CONFIGS[...].sections`; custom quiz clamps negative scores to 0 while the simulator can go negative.
  - **B54** shuffle via `sort(() => Math.random() - 0.5)` is biased. **B55** Add-PYQ form doesn't validate subject/year; no *edit* PYQ.
  - B9 (wrong seed keys), B30 (nothing logged), B44 (palette 220 px), B53 (`pool` should be `const`, unused `examKey` props).
- **Suggest:** one shared `QuizEngine`; fix B26/B27 first; log results; resume-after-refresh; sectional timing for SSC; spaced repetition for flashcards.

### 8.12 `CodeSnippetSection.tsx` — page `codesnippet`
- **Tabs (4):** Snippets (sidebar + code view + copy; admin add/delete), Markdown Renderer (hand-written `renderMarkdown`), ⬡ Sandbox (HTML + Tailwind CDN live editor), 🔍 Inspector (JSON tree viewer + REST API client with CORS notice).
- **Data:** `codeSnippetStore`; Markdown/Sandbox/Inspector are stateless.
- **Bugs:**
  - **B41 🔴** Sandbox iframe uses `srcDoc` + `allow-scripts allow-same-origin` ⇒ framed code is **same-origin** with the dashboard and can read `localStorage` (viewer passwords, session/role). Remove `allow-same-origin` (Tailwind CDN works without it; PlaygroundSection already does this correctly).
  - **B42** Markdown renderer escapes only code spans; other text/links go in raw (`<img onerror>`, `javascript:` href); regex **look-behind** `(?<!\*)` throws SyntaxError on Safari < 16.4 (can break the whole bundle there); no tables / numbered lists although `DEFAULT_MD` contains a table.
  - **B2** "Yes, Delete" on any of the 17 seed snippets appears to do nothing (seed re-merged). No *edit* UI (B52). B44 (sidebar 280 px, markdown editor `flex: 0 0 400px`).
- **Suggest:** `marked` + `DOMPurify`; syntax highlighting; search inside code; export all snippets as JSON.

### 8.13 `StemClassroomSection.tsx` — page `stemclassroom`
- **Tabs (4):** Lesson Plans, Rubric Builder, 🎨 Whiteboard, 📊 Slide Deck.
- **Lesson plans:** list/view/edit/new; "Print Layout" = `window.print()` (prints the whole page incl. navbar). **Rubrics:** criteria × 4 levels with weights that must total 100; view mode lets you click a descriptor per row → **weighted %**; "Export as Text" downloads `.txt`.
- **Whiteboard:** canvas 1200×620, pen/eraser/line/rect, colours, size, undo (30 steps), PNG download. **Slide deck:** list / preview / editor, present mode, "Worksheet" printout; storage `knowledgeos_slides_v1` (inline).
- **Bugs:**
  - **B37 🟠** Rubric: deselecting a level stores `-1`; `allSelected` treats it as selected and `calcWeightedScore` adds `(-1/4)*weight` ⇒ **negative score**. Count label prints **"criteriona"** (`criterion` + `"a"`). `totalPoints` stored but never used/editable.
  - **B35** Whiteboard: mouse events only (no touch → unusable on phone); coordinates use `clientX - rect.left` **without scaling** to the 1200-px canvas ⇒ pen draws offset when displayed width ≠ 1200; 30 full-size `ImageData` snapshots ≈ 90 MB; eraser paints white while Clear is transparent.
  - **B36** Slide deck: `layout` field unused; `$$formula$$` shown as raw text (not KaTeX); text colour decided by a hard-coded dark-background list; fixed pixel widths (200 + preview + 280) break on phone; editor inputs lack `boxSizing` (overflow); present mode has no keyboard navigation; worksheet HTML built from unescaped slide text; whiteboard & slides **not admin-gated**.
  - B2 (seed lessons/rubrics can't be deleted), B44 (lesson form `1fr 1fr 1fr`), US-standard refs (NGSS) while audience is Indian (suggest CBSE/NCERT/NEP fields).
- **Suggest:** `onPointerDown/Move/Up` + scale factor; slides into `stemStore`; `@media print` hiding NavBar; KaTeX for `$$…$$`; export slides to PDF/PPTX.

### 8.14 `AdminPanel.tsx` — page `admin` (admin only)
- **Purpose:** manage **viewer** accounts: add (name, note, email, password ≥ 4), change password, remove. Shows a hard-coded admin row ("Akshat (You)", `akshat@knowledgeos.dev`).
- **Data:** `users.ts` (localStorage).
- **Bugs (B43):** accounts exist **only in this browser** → a friend on another device can never log in (the panel's promise "friends can browse" doesn't work cross-device); "Remove" does not revoke an *already logged-in* session; plain-text passwords (B4); role always `viewer`; admin row hard-coded instead of reading `PERSONAL_CREDENTIALS`; native `confirm`.
- **Suggest:** BaaS auth (Supabase/Firebase) or a read-only `users.json` with *hashed* passwords; session expiry.

### 8.15 Legacy: `DashboardPage.tsx`, `SourcesPage.tsx`, `CollectionDetail` (in App.tsx), `SimulationsPage.tsx` → see §12.

---

## 9. Cross-cutting notes

### 9.1 Styling system
Inline styles; fonts **Fraunces** (headings), **Outfit** (body), **JetBrains Mono** (labels) via `@import` in `GlobalStyles` (B17). Palette: brand `#8b5cf6 → #06b6d4`, bg `#f8fafc`, text `#0f172a`, muted `#64748b`. Section accents: simulations `#06b6d4`, practicals `#10b981`, art `#f472b6`, notes `#f59e0b`, STEM `#f97316`, code `#3b82f6`. Login neon `#baff00`/`#00ff88`/`#ff2222`. Sections define their own backgrounds (`#f8fafc`, `#fff`, dark panels) → mixed look (B25). **Tailwind utility classes do not work reliably (B60) — write inline styles.**

### 9.2 Third-party runtime dependencies (offline = broken)
Google Fonts (`@import`), **KaTeX** (jsDelivr, Playground), **Tailwind CDN** (Code sandbox), **MolView** (Chem viewer), `jsonplaceholder` / `api.github.com` (REST client examples), all GitHub-Pages simulations. None have SRI or fallbacks (B51).

### 9.3 Duplicated UI code (B45)
`inp` input style ×8 files · `IframeModal` ×4 (Simulations, Practicals, MockTest, PdfReader) · `Btn`/`Tabs`/`Badge` ×2 · back-button + section-header block ×14 · `confirm()/alert()` everywhere. Proposed `src/ui/` kit: `SectionShell`, `IframeModal`, `Tabs`, `Btn`, `Input`, `Modal`, `EmptyState`, `useIsMobile`.

### 9.4 Iframe security model
| Where | sandbox | Risk |
| :--- | :--- | :--- |
| Playground HTML preview, LaTeX | `allow-scripts` | ✅ safe (opaque origin) |
| CodeSnippet Sandbox | `allow-scripts allow-same-origin` + srcDoc | 🔴 reads dashboard localStorage (B41) |
| Simulations, ArtCraft, Practicals(github), MockTest(github), PdfReader(html) | `allow-scripts allow-same-origin allow-forms allow-popups` | 🟠 pages on `*.github.io` are same-origin with the dashboard (B56); safe only while you author every page |
| Practicals(html) via `data:` URL | same flags | opaque origin; large HTML in URL (B47) |

### 9.5 Performance / latency findings (for "make it fast")
- All 14 sections + legacy pages imported eagerly in `App.tsx` (B15) → one big bundle, slow first paint on mobile 4G.
- Fonts loaded by `@import` inside a React component (B17) → flash of unstyled text; move to `<link rel="preconnect"> + <link>` in `index.html` with `display=swap`.
- `SimulationsSection` embeds 18 SVG strings + 7 components; `ChemStore` has 118 elements + 3D engine string; fine but should be lazy-loaded with their section.
- Forced ≈3 s boot animation on every login (B7).
- `AnalyticsSection` recomputes all aggregates on every render (no memo).
- Iframes load immediately when opened; add `loading="lazy"`, skeleton, and thumbnails.
- Heavy `backdrop-filter: blur` in legacy pages (ok once deleted).
- Build has no manual chunking; add `build.rollupOptions.output.manualChunks` (vendor / per-section) once lazy loading exists.

---

## 10. Master bug register

Severity: 🔴 high · 🟠 medium · 🟡 low. **IDs are stable — keep them when fixing.**

### 10.1 Architecture / data
| ID | Sev | Issue | Where | Fix |
| :-- | :-- | :--- | :--- | :--- |
| **B1** | 🔴 | **All admin edits live only in that browser's localStorage.** Other devices/visitors see only seed data; clearing site data erases everything (incl. viewer accounts) | all stores/sections | Shared storage: `manifest.json` in `Akshat` repo (read-only, fetched at runtime) → later Supabase/Firebase. Keep store APIs, swap backend |
| **B2** | 🟠 | Seed resurrection: deleting a seed lesson/rubric/snippet "does nothing"; wiping all practicals/templates/docs/projects restores seeds | stem, codeSnippet, practical, playground, PdfReader, FutureProjects | tombstones (pattern C) via shared `createStore` |
| **B10** | 🟡 | `localStorage.setItem` unguarded (quota / Safari private) → crash; big inline HTML/notes can exceed 5 MB | most stores/sections | central `safeSet` + toast |
| **B11** | 🟠 | Duplicate sources of truth: `config.ts` vs `content.ts` SIMULATIONS & base URL; `PRACTICALS` vs `practicalStore.SEED`; `SimulationsSection.SIMS` is a 3rd list (3 shapes) | config.ts, content.ts, sections | one manifest |
| **B12/B40** | 🟡 | Home-card text drifts from sections (§5.4) | content.ts | generate chips/counts from a section manifest |
| **B21** | 🟡 | `Date.now()` ids may collide; 3 separate `generateId()`; date formats mixed (ISO / YYYY-MM-DD / toLocaleString) | stores | single `uid()` (`crypto.randomUUID`) + ISO dates |
| **B23** | 🟡 | Two question schemas (`q/opts/ans` vs `question/opts/answer`) | mockTest vs govtExam | adapter / shared `Question` type |
| **B24** | 🟡 | Versioned keys but no migration | all | `migrate()` helper |
| **B30** | 🔴 | **No code calls `logTestResult`** → Analytics always empty | Mock, GovtExam, Analytics | call it on every quiz/exam submit |
| **B31** | 🟠 | Content paths inconsistent (root + `Water_cycle.html` style vs `/animation/files/` with spaces vs `/eportfolio`); home card says 9, section has 18 | config.ts, content.ts, SourcesPage, SimulationsSection | single manifest; update SourcesPage links |

### 10.2 Security
| ID | Sev | Issue | Fix |
| :-- | :-- | :--- | :--- |
| **B3** | 🔴 | Auth is client-side: admin hash + email in public bundle; role trusted from `localStorage.knowledgeos_role` ⇒ anyone can set `admin` in DevTools | treat as UI-gate only; real auth needs backend |
| **B4** | 🔴 | Viewer passwords **plain text** in localStorage | hash or use auth service |
| **B41** | 🔴 | CodeSnippet Sandbox: `allow-scripts allow-same-origin` + `srcDoc` = same-origin; pasted HTML can read all localStorage | drop `allow-same-origin` |
| **B56** | 🟠 | Dashboard and `Akshat` Pages repo share origin `https://2025akshat-lang.github.io` ⇒ every iframe with `allow-same-origin` (ArtCraft, Simulations, Practicals, MockTest, PdfReader) can read dashboard localStorage; unsafe for admin-pasted URLs | drop `allow-same-origin` where not needed; or separate origins (custom domain/other account) |
| **B42** | 🟠 | Markdown renderer: unescaped HTML + `javascript:` links; look-behind regex breaks old Safari | `marked` + `DOMPurify` |
| **B43** | 🟠 | Viewer accounts per-browser; removal doesn't revoke sessions; admin row hard-coded | §8.14 |
| **B29** | 🟡 | `dangerouslySetInnerHTML` of unescaped balancer output (self-XSS) | escape then format |
| **B8** | 🟡 | No lockout / rate-limit; "SYSTEM LOCKED" cosmetic | attempt counter + delay |

### 10.3 Functional bugs
| ID | Sev | Issue | Where | Fix |
| :-- | :-- | :--- | :--- | :--- |
| **B26** | 🔴 | Custom Quiz scores with `q.answer - 1` (answers are 0-based) | GovtExam CustomQuizTab | use `q.answer` |
| **B27** | 🔴 | Custom Quiz auto-submit uses stale closure → empty score + crash on review | GovtExam CustomQuizTab | `useRef` for state / `useEffect` on `timeLeft===0` |
| **B28** | 🔴 | Equation balancer fixes first coefficient = 1 → fails for `H2+O2`, `Fe+O2`, `Al+O2`; no parentheses | PlaygroundSection | Gaussian elimination / null-space |
| **B9** | 🟠 | Wrong PYQ seed keys: `seed-009` has `answer:1` ("261") but explanation gives 255 (index 0); `seed-004`, `seed-018` explanations self-contradictory; `seed-006` mislabelled subject | govtExamStore | fix `seed-009 → answer:0`; rewrite 004/018 |
| **B37** | 🟠 | Rubric weighted score goes negative after deselect; "criteriona" typo; `totalPoints` unused | StemClassroom | filter `-1`; `criteria`; use/remove totalPoints |
| **B38** | 🟠 | Mock QuizRunner: ignores `duration`, no analytics, unvalidated JSON; back-button label wrong | MockTestSection | §8.2 |
| **B39** | 🟠 | Simulator caps 20 Q, pads from other exams, ignores sections; custom quiz clamps negatives | GovtExam | use config counts / warn |
| **B33** | 🟠 | Study Materials doesn't store binary files; text truncated to 5000; misleading "File stored" | StudyMaterials | store links / IndexedDB |
| **B34** | 🟠 | PdfReader: GitHub-raw PDFs won't render; Day/Night/Sepia only for text; bookmarks not positional | PdfReader | Pages URL / PDF.js |
| **B35** | 🟠 | Whiteboard mouse-only, unscaled coordinates, heavy undo | StemClassroom | pointer events + scale |
| **B32** | 🟠 | Simulations heading/search text invisible on light background | SimulationsSection | use `#0f172a` / dark input style |
| **B7** | 🟠 | Forced ≈3 s boot on every login | LoginPage | skippable / once per session |
| **B5** | 🟡 | `BootScreen` effect `[done,onDone]` re-fires → `onLogin` twice | LoginPage | `useCallback`/ref |
| **B6** | 🟡 | `shake` keyframes missing | LoginPage/App | add keyframes |
| **B19** | 🟡 | Heatmap keys use UTC date; `getActivityByDate` unlimited | analyticsStore | local date |
| **B20** | 🟡 | Dead code after `return` in `getSnippets` | codeSnippetStore | remove |
| **B22** | 🟡 | `parseMolarMass`: no hydrates/charges/brackets | chemStore | extend |
| **B36** | 🟡 | Slide deck issues (unused `layout`, raw `$$`, fixed widths, unescaped printout, not gated) | StemClassroom | §8.13 |
| **B46** | 🟡 | LaTeX save-name input disappears when emptied | Playground | separate `showSave` boolean |
| **B47** | 🟡 | Practicals: `data:` URL for big HTML; unused reorder; cramped edit form | Practicals | `srcDoc` |
| **B48** | 🟡 | "Empty → seed" in PdfReader/FutureProjects/Practicals/Playground | see B2 | |
| **B50** | 🟡 | ChemToolkit: dead `CAT_STYLES`, mislabelled "Empirical Formula", false precision, fuzzy reaction search, MolView verify, mouse-only 3D, content in section | ChemToolkit | §8.10 |
| **B52** | 🟡 | Missing *edit* UIs: PYQ, snippet, project (only title), notes, PDF docs | various | add edit |
| **B54** | 🟡 | Biased shuffle | GovtExam | Fisher–Yates |
| **B55** | 🟡 | PYQ form validation (subject/year) | GovtExam | validate |
| **B57** | 🟡 | ArtCraft: duplicated URL string, base without trailing slash, hand-encoded `%20` | ArtCraft | `new URL()`; shared helper |
| **B58** | 🟡 | ArtCraft: no loading / 404 fallback (iframe `onError` doesn't fire for HTTP 404) | ArtCraft | skeleton + timeout fallback + `loading="lazy"` |

### 10.4 UX / performance / hygiene / build
| ID | Sev | Issue | Fix |
| :-- | :-- | :--- | :--- |
| **B44** | 🟠 | Many fixed multi-column layouts break on phone (your main device): PdfReader (300px+1fr), CodeSnippet (280px sidebar, 400px editor), Analytics (1fr 360px), GovtExam palette (220 px), Playground split pane, Stem slide deck / lesson form / present mode, ChemToolkit 3D viewer touch | `auto-fit/minmax` grids, `useIsMobile`, stack panels |
| **B15** | 🟠 | All sections eagerly imported; **no ErrorBoundary** (B27 shows why) | `React.lazy` + per-section boundary |
| **B60** | 🟠 | `vite.config.ts` has no plugins; `plugin-react` & `@tailwindcss/vite` unused; Tailwind utilities likely inactive 🔶; no Fast Refresh | Option A remove Tailwind + deps; Option B add plugins (§4.3) |
| **B61** | 🟠 | `AGENTS.md` outdated/misleading (claims plugins/alias, says use Tailwind classes, ignores `config/`/`sections/`) | replace with §15.4 |
| **B64** | 🟠 | Two lockfiles with different versions; **CI uses npm**, local mise uses pnpm; root name mismatch (`custom-admin-dashboard`); no `packageManager` | pick one (D1): simplest = keep npm, delete `pnpm-lock.yaml`, `npm ci` in CI |
| **B65** | 🟠 | `.gitattributes` LFS for `*.pdf/png/jpg/ico/woff*…`; `deploy.yml` checks out without `lfs: true` ⇒ LFS pointer text in CI/Pages | remove LFS rules or add `lfs: true` |
| **B62** | 🟡 | tsconfig: `ignoreDeprecations "6.0"` vs TS 5.9.3 🔶; `@` alias not in Vite; no `noUnused*`; build skips `tsc` | `typecheck` script + CI step; alias or drop `paths` |
| **B63** | 🟡 | `index.html`: title `axatdash`, no favicon/meta/fonts link | rename, add links |
| **B66** | 🟡 | CI: Node 20 EOL & ≠ mise 22; no cache, no tsc, no PR build, no concurrency, no `workflow_dispatch` | workflow in §4.3 |
| **B67** | 🟡 | `src/imports/` = 5 unreferenced files (LFS images + 2 HTML) | move to `docs/design-refs/` or delete |
| **B59** | 🟡 | ArtCraft: mobile nested scroll, dark card on light page, hard-coded labels, unused `isAdmin`, back button without `padding:0` | `EmbedSection` |
| **B45** | 🟡 | Duplicated UI helpers (inp ×8, IframeModal ×4…) | `src/ui/` kit |
| **B49** | 🟡 | Modals lack Esc/backdrop/scroll-lock/aria; `confirm()`/`alert()` | shared `Modal` |
| **B51** | 🟡 | CDN dependencies without SRI/offline fallback | bundle or pin + SRI |
| **B53** | 🟡 | Unused code: 4 thumb components + 7 `THUMBS` keys, `lcm`, unused props, `isAdmin` in several sections, `let pool` | clean-up |
| **B13** | 🟡 | `config.ts` vs `config/` name clash | rename `config/legacy.ts`; never add `config/index.ts` |
| **B14** | 🟡 | Two lockfiles (see B64) | |
| **B16** | 🟡 | Long `if(page===…)` chain | `SECTIONS` registry |
| **B17** | 🟡 | Fonts via `@import` in a component; heavy blur in legacy page | `<link>` in `index.html` |
| **B18** | 🟡 | Inline hover handlers | CSS classes |
| **B25** | 🟡 | Mixed light/dark pages | theme tokens |

---

## 11. Roadmap (priority order)

### 11.1 Do first — small, high impact (≈1 day)
1. **B26** `q.answer - 1` → `q.answer` (2 places) — 2 minutes.
2. **B27** fix timer stale closure (refs, or auto-submit from a `useEffect`).
3. **B9** `seed-009 → answer: 0`; rewrite `seed-004`/`seed-018`.
4. **B28** rewrite balancer (null-space).
5. **B37** rubric `-1` filter + "criteria".
6. **B41** remove `allow-same-origin` from CodeSnippet Sandbox (and review B56 for the others).
7. **B32** Simulations heading/search visible.
8. **B30** call `logTestResult` from Mock + Govt submit handlers.
9. **B38** MockTest back-button label.
10. **B35** whiteboard pointer events + coordinate scaling.
11. **B60 / D3** decide Tailwind; fix `vite.config.ts`.
12. **B61** replace `AGENTS.md` (§15.4).
13. **B64 / D1** one lockfile + `npm ci`; **B66** new `deploy.yml`.
14. **B65** remove LFS rules (or `lfs: true`).
15. Delete `SimulationsPage.tsx` + its import; move `src/imports/` (B67).

### 11.2 Phase 1 — shared content without a backend (fixes B1/B11/B31)
Create `Akshat/manifest.json` (GitHub Pages serves it with CORS `*`):
```json
{ "simulations": [{ "id":"watercycle","title":"Water Cycle Model","path":"animation/files/Water_cycle.html","category":"Physics" }],
  "practicals":  [{ "id":"butterfly","title":"Chemistry Practical","path":"Butterfly_debugged_preserve_all.html" }],
  "mocktests":   [], "pdfs": [], "notes": [] }
```
Dashboard `fetch`es it at runtime (fallback to seeds). You edit one JSON file on GitHub (even from the mobile GitHub app) → **everyone sees it, no redeploy**. `localStorage` stays only for personal things (bookmarks, mastery, history).

### 11.3 Phase 2 — architecture (isolation + maintainability)
Target: every section is a sealed module.
```ts
// src/sections/registry.ts — drives home cards, navbar, routing
export const SECTIONS = [
  { id: "simulations", title: "Simulations", icon: "🧪", accent: "#06b6d4",
    load: () => import("./SimulationsSection"), navbar: true },
  // … one entry per section
] as const;
```
```tsx
// App.tsx (sketch)
const Section = lazy(SECTIONS.find(s => s.id === pageId)!.load);
<ErrorBoundary key={pageId} fallback={<SectionFailed onBack={goHome}/>}>
  <Suspense fallback={<Skeleton/>}><Section onBack={goHome} isAdmin={isAdmin}/></Suspense>
</ErrorBoundary>
```
- `createStore<T>({key, version, seeds, tombstones, migrate})` — safe writes, seeds+tombstones (kills B2, B10, B21, B24, B48).
- `src/ui/` kit (SectionShell, IframeModal, Tabs, Btn, Input, Modal, EmptyState, EmbedSection, useIsMobile) (B45/B49/B57–B59).
- `QuizEngine` shared by Mock + Govt (B23/B26/B27/B30/B38/B39).
- CSS variables for theme + `useIsMobile` (B25/B44).
- Rules enforced by README §14: no section imports another; data in `config/`; shared UI only from `src/ui/`.

### 11.4 Phase 3 — real features
Backend auth (Supabase/Firebase) with hashed passwords & session expiry; file storage for notes/PDFs; admin edit for every list; spaced repetition; sectional exam timers; PDF.js reader with page bookmarks; PWA/offline cache; CBSE/NCERT fields in lesson plans; **export/import of all `knowledgeos_*` data (do this early — localStorage can be wiped)**.

### 11.5 "Futuristic / smooth" ideas
Skippable cinematic login (play once per session), page transitions, skeleton loaders, command palette (`Ctrl+K` to jump to any section/snippet/PYQ), glass/neon theme tokens, `prefers-reduced-motion`, lazy-loaded iframes with thumbnails, install-as-app (PWA), keyboard shortcuts in quiz modes.

---

## 12. Legacy / unused code (safe-cleanup candidates)
| Item | State |
| :--- | :--- |
| `DashboardPage.tsx` default export (Hero, SimStrip, CollectionsGrid, Recent, SourcesPreview, ParticleField) | not rendered; only `NavBar` is imported |
| `SimulationsPage.tsx` | ✅ **confirmed dead** (imported, never rendered); reads `./config` (3rd simulation shape `label/accent/category/file`), black theme, same-origin iframe, wrong root paths. **Delete** with its import |
| `CollectionDetail`, `COLLECTIONS`, `sampleTitles` | reachable only via `collection:<id>`; fake data |
| `SourcesPage` | fake upload; stats hard-coded; links use wrong paths (B31) |
| Unused imports in `App.tsx` | see §5.1 |
| `AUTH_PROVIDERS` | not read by LoginPage |
| `chemStore.CAT_STYLES`, `practicalStore.reorderPracticals` | unused |
| `src/imports/*` | 5 unreferenced files (B67) |
| `package-lock.json` or `pnpm-lock.yaml` | one of them is redundant (D1) |

Cleanup order: unused imports → delete dead files → move legacy to `src/legacy/` → delete after one release.

---

## 13. Developer recipes

| Task | Steps |
| :--- | :--- |
| Add a practical (only on your browser) | Admin → Practicals → "+ Add Practical" (type GitHub, paste Pages URL) |
| Make a practical visible to everyone | add to `practicalStore.SEED` (+ `content.ts → PRACTICALS` for the count) — or, better, manifest (§11.2) |
| Add a simulation | upload HTML to `Akshat/animation/files/` → append to `SIMS` in `SimulationsSection.tsx` (+ `THUMBS` key) |
| Add a mock test | Admin → Mock Test → Category → Exam → Add (GitHub URL or JSON schema §7.2) |
| Add a PYQ | Admin → Govt Exam → Flashcards → "+ Add PYQ" (answer = A–D, stored 0-based) or `SEED_PYQS` |
| Add an exam type | `EXAM_CONFIGS` in `govtExamStore.ts` |
| Add a snippet / lesson plan / rubric | Admin UI in the section (or seed arrays) |
| New section | create `sections/XSection.tsx` (`{onBack,isAdmin}`) → optional `config/xStore.ts` → `{page==="x" && …}` in `App.tsx` → card in `DASHBOARD_CONTAINERS` (`id:"x"`) → optional `navLinks` |
| Hide a card | `enabled:false` in `DASHBOARD_CONTAINERS` |
| Add a viewer | Admin Panel (works only in this browser, B43) |
| Change admin password | compute SHA-256 hex of new password → replace `passwordHash` in `config.ts` |
| Backup data | DevTools → Application → Local Storage → copy all `knowledgeos_*` keys |
| Build / deploy | `npm ci` → `npm run dev` / `npm run build`; push to `main` → Actions → Pages (§4.3) |

---

## 14. Conventions & rules
1. Section contract `({ onBack, isAdmin })`; **no section imports another section**.
2. Data (arrays, seeds, reaction DB, question banks) lives in `src/config/*`, not inside UI files.
3. Store API: `get…()` returns array; mutators return the **new** array; one owner per `knowledgeos_*` key; never rename a key/shape without a migration.
4. Seed IDs are stable forever.
5. Admin-only UI wrapped in `isAdmin` (cosmetic security, B3).
6. Answer keys are **0-based indexes** into `opts` (B26 happened because of a 1-based assumption).
7. Iframes: `sandbox="allow-scripts"` for untrusted code; `allow-same-origin` only for trusted pages you author — and remember `*.github.io` is same-origin with the dashboard (B56). Never for admin-pasted URLs.
8. No `dangerouslySetInnerHTML` with user text unless escaped/sanitised.
9. Mobile first: test every new screen at 360 px width.
10. Inline styles (Tailwind classes are not reliable, B60).
11. Do not create `src/config/index.ts` (B13). Do not run `npm run format` in feature commits.
12. After any change: update this README (§10 status + §17 log).

---

## 15. File-to-task map & prompt templates

### 15.1 Which file do I upload?
| I want to… | Upload this README + |
| :--- | :--- |
| Login screen / auth | `LoginPage.tsx`, `config.ts`, `config/users.ts` |
| Viewer accounts | `sections/AdminPanel.tsx`, `config/users.ts` |
| Home cards / nav | `DashboardHome.tsx`, `config/content.ts`, `DashboardPage.tsx` (NavBar) |
| New section / routing | `App.tsx`, `config/content.ts` |
| Global CSS / fonts | `App.tsx` (GlobalStyles), `index.css`, `index.html` |
| Simulations | `sections/SimulationsSection.tsx` |
| Practicals | `sections/PracticalsSection.tsx`, `config/practicalStore.ts` |
| Mock tests | `sections/MockTestSection.tsx`, `config/mockTestStore.ts`, `config/analyticsStore.ts` |
| Govt exam / flashcards / custom quiz | `sections/GovtExamSection.tsx`, `config/govtExamStore.ts` |
| Analytics | `sections/AnalyticsSection.tsx`, `config/analyticsStore.ts` |
| Chemistry toolkit | `sections/ChemToolkitSection.tsx`, `config/chemStore.ts` |
| Code & Science Lab | `sections/PlaygroundSection.tsx`, `config/playgroundStore.ts` |
| Snippet vault / markdown / sandbox / inspector | `sections/CodeSnippetSection.tsx`, `config/codeSnippetStore.ts` |
| STEM classroom | `sections/StemClassroomSection.tsx`, `config/stemStore.ts` |
| Notes | `sections/StudyMaterialsSection.tsx` |
| PDF reader | `sections/PdfReaderSection.tsx` |
| Art & Craft | `sections/ArtCraftSection.tsx` |
| Future projects | `sections/FutureProjectsSection.tsx` |
| Sources page | `SourcesPage.tsx`, `config.ts` |
| Build / deploy | `vite.config.ts`, `package.json`, `deploy.yml`, `tsconfig.json`, lockfile |
| Shared storage migration (B1) | relevant `*Store.ts` + its section |

### 15.2 What else to attach
Screenshots of the broken screen (phone width), the exact error text from DevTools/Actions logs, the PDF/notes/idea you want implemented, and the **bug IDs** from §10.

### 15.3 Prompt templates
**Bug fix**
```
Context: attached README.md (KnowledgeOS v5).
Task: fix <symptom>   |   Bug IDs: <e.g. B26, B27>
Files attached: <list>   |   Screenshot/log: <what it shows>
Constraints: touch only attached files; keep { onBack, isAdmin }; keep localStorage keys (or write a migration); inline styles; mobile-first (360 px); 0-based answers.
Return: full updated file(s) + any other file that must change + README §17 changelog row + updated §10 status.
```
**New feature**
```
Context: attached README.md (v5).  Feature: <idea / attached PDF or screenshots>
Section: <existing section or "new section">  |  Admin-editable: yes/no  |  Data should be: personal (localStorage) / shared (manifest.json)
Constraints: isolated (no cross-section imports), data in src/config, safe on mobile.
Return: full files, list of other files to touch, README updates (§1, §8 card, §10, §17).
```
**New section**: follow §13 "New section"; ask the AI to also add an ErrorBoundary-ready export (default export, no side effects at import time).

### 15.4 Proposed `AGENTS.md` (replace the current one — B61)
```md
# KnowledgeOS — Agent Guide
Front-end-only React 19 + Vite 8 + TypeScript dashboard (GitHub Pages). **Read README.md first** (file map §1, symptom router §2, bug register §10, conventions §14). Open only files relevant to the task.
## Commands
npm ci · npm run dev · npm run build (→ dist/) · npm run preview. Do NOT run `npm run format` in feature commits.
## Architecture
- State-based routing in src/App.tsx (no React Router). Home card id (config/content.ts) must equal a `page` string in App.tsx.
- Sections: src/sections/XSection.tsx, signature ({ onBack, isAdmin }). Sections never import each other.
- Data/seeds/stores in src/config/*; persistence = localStorage keys knowledgeos_* (README §7.3). Never rename a key/shape without migration. Seed IDs are stable.
- Legacy (do not extend): config.ts (file), DashboardPage.tsx, SimulationsPage.tsx, SourcesPage.tsx, CollectionDetail.
## Styling
Inline style={{}} with Fraunces / Outfit / JetBrains Mono. Tailwind utilities are NOT reliable (no plugin in vite.config.ts). Mobile first (360 px).
## Rules
1) Answer keys are 0-based. 2) Untrusted iframes: sandbox="allow-scripts" only; never allow-same-origin on admin-pasted URLs. 3) No dangerouslySetInnerHTML with user text. 4) Admin-only UI behind isAdmin (cosmetic). 5) Double quotes for strings with apostrophes. 6) Touch only files named in the task; return full files. 7) After changes update README §10 and add a §17 row.
```

---

## 16. Pending / open questions
- [ ] **D1** npm vs pnpm · **D2** "Drive C / Drive D" meaning (hypothesis: *C = older sections with inline storage* — Notes, Projects, PdfReader, Simulations, ArtCraft; *D = newer store-based features* — Playground, Analytics, Govt, Chem, Snippets, STEM; note `analyticsStore` says MockTestSection should use it but doesn't, B30) · **D3** Tailwind keep/remove · **D4** shared-storage backend
- [ ] Contents of `src/imports/Gallery.html` / `axat_mock.html` (only if you want them documented; otherwise move/delete, B67)
- [ ] Confirm whether each Akshat-repo file (`animation/files/*`, `eportfolio/*`) needs thumbnail/metadata for the future manifest
- [ ] Verify in DevTools whether Tailwind utility classes / preflight are active (B60)
- [ ] Verify Settings → Pages → Source = GitHub Actions; verify repo visibility (🔒 private?) and what is publicly served

---

## 17. Maintenance log

| Date | Version/Update Name | Key Changes Implemented | Affected Files/Folders |
| :--- | :--- | :--- | :--- |
| 10-Oct-2026 | **Architecture Setup** | Documented clean code structure and initialised global data architecture mapping. | `README.md` |
| 12-Oct-2026 | **README v2** | Routing, home cards, config layer, auth, styling, legacy, file-to-task map. | `README.md` |
| 12-Oct-2026 | **README v3** | LoginPage deep dive, all `src/config/*` stores, localStorage inventory, bugs B1–B25. | `README.md` |
| 12-Oct-2026 | **README v4 — Project Kundli** | All 14 sections profiled; corrections to v3; bug register B1–B55; manifest.json plan. | `README.md` |
| 12-Oct-2026 | **README v4.1** | ArtCraft re-check; same-origin finding; B56–B59. | `README.md` |
| 12-Oct-2026 | **README v4.2** | Build/config audit (vite, tsconfig, package, index.html, AGENTS, lockfiles, LFS); SimulationsPage confirmed dead; B60–B65. | `README.md` |
| 12-Oct-2026 | **README v4.3** | deploy.yml verified (npm, Node 20, no LFS); B64 updated; B66–B67; `src/imports` leftovers. | `README.md` |
| 12-Oct-2026 | **README v5.0 — Master Merge** | Merged v4 + patches into one document; added symptom router (§2), isolation/blast-radius analysis (§3.1), performance findings (§9.5), SECTIONS/ErrorBoundary/createStore design (§11.3), open decisions (§0.5), prompt templates, proposed AGENTS.md/deploy.yml/vite.config.ts. | `README.md` |
| 12-Oct-2026 | **README v5.1 — decisions** | Owner answered D2 (C = system, D = content); D1 → npm, D3 → remove Tailwind (delegated); added §3.2 C/D layer map and violations list. | `README.md` |
| *YYYY-MM-DD* | *Update Tag* | *e.g., Fixed B26 custom-quiz off-by-one.* | *e.g., `sections/GovtExamSection.tsx`* |
