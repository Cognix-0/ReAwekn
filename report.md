# CS3404: GUI Programming - Coursework Report

**Project Title**: ReAwakn Gamified SPA Dashboard  
**Date**: January 31, 2026

---

## 1. List of Features Implemented

### Technical Core Requirements
- **Framework & Language**: Vue 3 (Composition API) + TypeScript + Vite.
- **Utility Styling**: 100% Tailwind CSS responsive styling with dark sci-fi design elements.
- **Asynchronous API Integration**: Consumes `/products`, `/products/category/`, `/products/search`, and `/auth/login` from **DummyJSON.com**.
- **Search & Filtering**: Live search bar input and category filters.
- **Specifications Details Modal**: Detailed modal overlay showing metadata, ratings, and customer reviews.
- **Strict Types**: Zero `any` types. Strongly typed API response structures, metrics, and payload interfaces inside `src/types/index.ts`.

### Distinction Bonus Features
- **Authentication Simulation**: Submits credentials to `https://dummyjson.com/auth/login`, stores JWT token in `localStorage`, and handles conditional login/logout headers.
- **Interactive UI Components**: Fully operational SVG radar chart representing player skill tree attributes. Interactive quests checklists that compute available rewards dynamically.

---

## 2. Component Architecture

```mermaid
graph TD
    App[App.vue] --> HeaderNav[HeaderNav.vue]
    App --> StatusPage[StatusPage.vue]
    App --> QuestsPage[QuestsPage.vue]
    App --> SkillsPage[SkillsPage.vue]
    App --> GatesPage[GatesPage.vue]
    App --> SystemPage[SystemPage.vue]
    App --> ShopPage[ShopPage.vue]
    App --> FooterSection[FooterSection.vue]
    
    StatusPage --> DashboardPreview[DashboardPreview.vue]
    StatusPage --> ModulesSection[ModulesSection.vue]
    
    GatesPage --> GateDetailsModal[Gate Details Overlay Modal]
    ShopPage --> ProductDetailsModal[Product Details Modal]
```

### Component Hierarchy Description
- **[App.vue](src/App.vue)**: Main central shell handling state variables, navigation triggers, and view rendering.
- **[HeaderNav.vue](src/components/HeaderNav.vue)**: Cyberpunk layout navigation bar with smooth active link underline indicators and CTA buttons.
- **[StatusPage.vue](src/components/StatusPage.vue)**: Core metrics widget panel.
- **[QuestsPage.vue](src/components/QuestsPage.vue)**: Three-column mission log board.
- **[SkillsPage.vue](src/components/SkillsPage.vue)**: Skill Tree component featuring custom responsive SVG radar coordinate vertices.
- **[GatesPage.vue](src/components/GatesPage.vue)**: Registry of rank-based challenge cards showing the interactive Gate Details overlay card.
- **[SystemPage.vue](src/components/SystemPage.vue)**: Control hub displaying server log terminal outputs and notification logs.
- **[ShopPage.vue](src/components/ShopPage.vue)**: Real-time product store connected to DummyJSON API.
- **[FooterSection.vue](src/components/FooterSection.vue)**: Page footer component.

---

## 3. GenAI Prompt Engineering Strategies

AI was used iteratively throughout development to design CSS borders, refine TS type interfaces, and construct the hexagonal SVG radar chart nodes.
- **CSS Styles**: Used Gemini to design futuristic glowing HUD borders (`.hud-bracket`) and card shadows.
- **State Control**: Utilized prompts to configure dynamic XP sum accumulation upon checkmarks toggles.
- **API Mapping**: Prompted schemas to draft complete types declarations, guaranteeing 100% type safety.
