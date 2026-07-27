# ReAwakn — Gamified System Dashboard

ReAwakn is a high-fidelity, futuristic sci-fi player dashboard built using **Vue 3 (Composition API)**, **TypeScript**, and **Tailwind CSS v3**. It fulfills all core requirements and bonus guidelines for the **CS3404: GUI Programming - Mini Project** coursework.

## Features & Implementation

### 1. DummyJSON API Integration (Shop Section)
The application includes a fully responsive **System Store (Shop)** page connected to the public DummyJSON.com API:
- **Authentication Simulation**: Log in using any valid DummyJSON account (e.g., username `emilys`, password `emilyspass`). It sends a real auth request to `/auth/login`, obtains a JWT, stores it in `localStorage`, and locks the secure link. Clicking **Log Out** clears it.
- **Product Catalog Grid**: Fetches products in real-time from `/products` or selected categories.
- **Category Filter Sidebar**: Dynamically filters upgrades across several categories.
- **Search Functionality**: Enter keywords in the input field and press enter to search items instantly.
- **Specifications Details Modal**: Click any item card to open a custom HUD-themed modal displaying rating, stock, warranty, and real review logs.

### 2. Gamified Core Panels
- **Status Dashboard**: Live health, mind, productivity, and social widgets with interactive metrics.
- **Quest Log**: Check off daily and weekly tasks with dynamic XP points counter updates.
- **Gate Registry**: Interactive rank-based challenges (E-Rank to S-Rank) with complete requirement details modpopup overlay windows.
- **Skill Tree**: Visualize personal skills using custom styled SVG-based radar charts.
- **System Control Panel**: View active timelines, progress timelines, system logs, and notifications.

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation
1. Install project dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Build the production application bundle:
   ```bash
   npm run build
   ```

---

## AI Usage & Deliverables
- Prompts log resides inside [prompts.txt](prompts.txt) following the coursework format requirements.
- Full architectural design details reside inside [report.md](report.md).
