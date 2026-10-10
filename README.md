https://2025akshat-lang.github.io/Dashboard-project-main/
# 📊 Custom Admin Dashboard Application

A modern, production-ready Admin Dashboard application built from scratch using **Vite, React, and TypeScript**. This project utilizes a highly modular structure and centralized state management to deliver a fast, scalable, and developer-friendly dashboard experience.

---

## 🏗️ 1. Project Architecture & Directory Structure

The repository is structured logically to separate global logic, static assets, and visual components:

### 📁 Root Directory Overview
*   **`src/`**: Contains the entire source code, including state configuration, assets, and UI components.
*   **`node_modules/`**: Stores project dependencies and packages managed via the package manager.
*   **`.github/workflows/deploy.yml`**: CI/CD automation script for GitHub Actions to handle seamless production deployment.

### 📁 Inside the Source (`src/`) Directory

#### 1️⃣ `src/config/` (State Management & Core Logic)
This folder serves as the central brain of the application. It manages the global state, application data, and logic using TypeScript (`.ts`) files:
*   **`analyticsStore.ts`**: Manages state, metrics, data pipelines, and graph configurations for the analytics dashboard.
*   **Feature-Specific Stores (`chemStore.ts`, `govtExamStore.ts`, `mockTestStore.ts`, etc.)**: Centralized data management files that store domain-specific datasets (e.g., test question banks, dynamic tools data).
*   **`users.ts`**: Handles authentication states, user profiles, and admin authorization levels.
*   **`content.ts`**: Controls all localized or global static text copy displayed across the dashboard interfaces.

#### 2️⃣ `src/imports/` (Assets & Document Utilities)
Houses all physical files, static media assets, and utility documents loaded dynamically into the panels:
*   **Images (`62052.jpg`, `62054.jpg`, `Screenshot__17_.png`)**: Visual assets and UI images used within modules.
*   **HTML Utilities (`axat_mock.html`, `Gallery.html`)**: Independent standalone modules embedded or linked securely inside the dashboard platform.

#### 3️⃣ `src/sections/` (UI Panels & Modular Components)
Contains atomic, reusable React components (`.tsx`) that handle the rendering of individual visual panels:
*   **`AdminPanel.tsx`**: Core administrative controls, preferences, and system settings interface.
*   **`AnalyticsSection.tsx`**: Renders structural data visualizations, charts, and key performance indicators.
*   **Module Sections**: Purpose-built education and utility tools including `ChemToolkitSection.tsx`, `GovtExamSection.tsx`, `MockTestSection.tsx`, `PdfReaderSection.tsx`, etc.

---

## 🚀 2. Developer Guide: Modifying & Scaling the Project

Follow these steps to seamlessly maintain the codebase and add features:

### 🔹 Scenario A: Adding or Editing Content within an Existing Module
1. Avoid modifying UI component files. Navigate directly to the **`src/config/`** folder.
2. Open the relevant store data file (e.g., `mockTestStore.ts` for adding new quiz parameters).
3. Update the data array or state object with your new entries. The UI will reflect the changes automatically.

### 🔹 Scenario B: Injecting a Brand New Dashboard Module/Panel
1. Create a new component file inside **`src/sections/`** (e.g., `NewFeatureSection.tsx`) and implement your custom layout logic.
2. If the feature requires independent global state management, set up a dedicated state store file inside **`src/config/`** (e.g., `newFeatureStore.ts`).
3. Import your component inside **`src/DashboardPage.tsx`** or **`src/DashboardHome.tsx`** and map it to a new route/navigation item within the main sidebar.

---

## 📝 3. Maintenance Logs & Changelog

*Document all system upgrades, major refactors, or feature extensions below with the corresponding timestamp to maintain strict development tracking:*

| Date | Version/Update Name | Key Changes Implemented | Affected Files/Folders |
| :--- | :--- | :--- | :--- |
| 10-Oct-2026 | **Architecture Setup** | Documented custom clean code structure and initialized global data architecture mapping. | `README.md` |
| *YYYY-MM-DD* | *Update Tag* | *e.g., Added 5 new simulation parameters to chemistry datasets.* | *e.g., `src/config/chemStore.ts`* |
.
