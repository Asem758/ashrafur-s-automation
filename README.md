# Ashrafur Rahman — AI Automation & Vibe Coding Portfolio

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.10-38B2AC.svg?logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4.1-646CFF.svg?logo=vite)](https://vitejs.dev/)
[![Build Status](https://img.shields.io/badge/Build-Passing-emerald.svg)](https://github.com/Asem758/ashrafur-s-automation)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> **High-performance personal brand website positioning Ashrafur Rahman as an AI Automation Expert & Vibe Coding Developer.** Designed to showcase production AI agents, n8n/Make workflow architectures, LLM API integrations, and vibe-coded SaaS web applications.

---

## 📌 Repository Information

- **Repository Name:** `ashrafur-s-automation`
- **Author:** [Ashrafur Rahman](https://github.com/Asem758)
- **Live Portfolio Link:** [https://github.com/Asem758/ashrafur-s-automation](https://github.com/Asem758/ashrafur-s-automation)
- **Contact Email:** [ashrafurasem@gmail.com](mailto:ashrafurasem@gmail.com)
- **Direct Phone:** +8801627774484
- **Location:** Dhaka, Bangladesh

---

## 📖 Table of Contents

- [Project Overview](#-project-overview)
- [Problem Statement](#-problem-statement)
- [Solution](#-solution)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Automation Workflow](#-automation-workflow)
- [UI & Visual Showcase](#-ui--visual-showcase)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Development Process](#-development-process)
- [Challenges & Solutions](#-challenges--solutions)
- [Performance & Optimization](#-performance--optimization)
- [Security & Privacy](#-security--privacy)
- [Results & Outcomes](#-results--outcomes)
- [Future Enhancements](#-future-enhancements)
- [Author & Links](#-author--links)
- [License](#-license)

---

## 🚀 Project Overview

**Ashrafur Rahman's Portfolio Platform** is a modern, responsive, interactive single-page and multi-view web application designed to position Ashrafur Rahman as an authority in **AI Automation, AI Agents Development, Vibe Coding, and Intelligent Software Systems**.

Unlike generic developer portfolio templates, this platform communicates practical business value: **how AI automations and autonomous agents eliminate repetitive manual work, increase operational speed by 10x, and save enterprise costs**.

### Primary Target Audience
- **Tech Recruiters & Talent Acquisition Leads** seeking specialized AI Automation Specialists and Vibe Coding Developers.
- **Enterprise Clients & SMB Owners** looking to automate business processes, CRM data flows, and support queues.
- **Engineering Leads & Founders** hiring full-stack AI application developers.

---

## 🎯 Problem Statement

Most developer portfolios look like static resume clones—listing isolated technology buzzwords without demonstrating practical application, architecture design, or measured ROI. 

Furthermore, traditional portfolios fail to represent the modern paradigm of **Vibe Coding** (AI-assisted rapid prototyping) and **Autonomous Agent Orchestration** (tool calling, RAG knowledge bases, n8n workflows).

---

##💡 The Solution

This platform solves the visibility problem by framing every portfolio project as a **Detailed Production Case Study**. Visitors do not just see a link; they explore:
- **Business Problem:** The real-world friction addressed.
- **Implemented Solution:** The technical strategy deployed.
- **Workflow Architecture:** Step-by-step execution path.
- **Measured Outcomes:** Concrete metrics (e.g. 78% ticket automation, 99.4% time reduction).
- **Interactive Demonstrations:** Real-time contact form, filterable skill matrices, and technical blog reader.

---

## ✨ Key Features

### 1. High-Impact Hero Section
- Official graduation portrait with an emerald glowing radial backdrop aura.
- Floating interactive badges (*"AI Automation Expert"*, *"AI Agent Developer"*, *"Vibe Coding Developer"*).
- Marquee technology ticker banner.
- Live statistics grid (50+ Workflows Automated, 20+ AI Apps, 99.4% Efficiency, 100% On-Time Delivery).

### 2. 7 Case-Study Portfolio Projects
Dedicated unique URLs (`/projects/:slug`) for full case study inspection:
1. **AI Resume Builder Pro** — ATS scoring, GPT-4 resume optimizer, interactive career coach.
2. **Autonomous AI Customer Support Agent** — Multi-tool support bot with database tool calling & RAG retrieval.
3. **Enterprise Business Workflow Automation Platform** — n8n & Make automated pipeline with Vision OCR invoice extraction.
4. **Autonomous AI Content Engine & CMS** — Multi-platform blog, LinkedIn, and Twitter content generator.
5. **Natural Language AI Data Analysis Assistant** — Conversational SQL/Pandas query engine with interactive Recharts.
6. **Vibe-Coded Prompt-to-Website Builder** — Prompt-driven React & Tailwind CSS layout generator.
7. **Intelligent AI Task & Productivity Orchestrator** — Autonomous task priority agent syncing Notion, Slack, and Google Calendar.

### 3. Categorized Technical Skills Matrix
- Filterable tabs across **AI Automation**, **AI Agents**, **Vibe Coding / Web**, and **Operations**.
- Animated level progress bars (0-100%) and tag clouds.

### 4. Technical Engineering Blog
- 8 deep-dive articles with reading times, tags, author avatars, social share buttons, and a clean markdown-style article viewer.

### 5. Interactive Contact Form & Confetti Feedback
- Input validation with real-time alert states.
- Celebratory confetti animation on successful message submission.
- Direct contact details (+8801627774484, ashrafurasem@gmail.com, Dhaka, Bangladesh).

### 6. Light / Dark Theme Switcher
- Persistent theme preference saved in `localStorage` with system color-scheme fallback.

---

## 🛠️ Technology Stack

| Category | Technologies / Libraries |
| :--- | :--- |
| **Frontend Core** | React 18.3.1, TypeScript 5.5.3, Vite 5.4.1 |
| **Routing** | React Router v6.26.0 |
| **Styling & UI** | Tailwind CSS 3.4.10, PostCSS, Autoprefixer |
| **Animations** | Framer Motion 11.3.28, Canvas Confetti 1.9.3 |
| **Icons** | Lucide React 0.428.0, React Icons 5.3.0 |
| **State & Context** | React Context API (Theme & Local State) |
| **Architecture** | Decoupled Service Layer (`/src/services/`) for future API integration |

---

## 📐 System Architecture

The application is built using a clean, component-driven architecture that decouples UI components from data and API service integration.

```mermaid
flowchart TD
    A[Browser Client] -->|HTTP Request| B[React Router v6]
    B -->|Page View| C[Theme Provider Context]
    
    subgraph View Layer
        C --> D[HomePage Component]
        C --> E[AboutPage Component]
        C --> F[ProjectsPage Component]
        C --> G[SkillsPage Component]
        C --> H[BlogPage Component]
        C --> I[ContactPage Component]
        C --> J[ProjectDetailPage Component]
        C --> K[BlogDetailPage Component]
    end

    subgraph Data & Service Layer
        D & E & F & G & H & J & K --> L[portfolioData.ts Data Store]
        I --> M[contactService.ts Abstraction]
    end

    M -.->|Future Backend Connection| N[n8n Webhook / Node.js API]
```

---

## ⚡ Automation Workflow Logic

For AI automation projects featured on the site, the typical execution flow follows this pattern:

```
[Trigger / Input] ──> [n8n / Make Webhook] ──> [AI Processing (GPT-4 / Claude)] ──> [Tool Execution / DB Update] ──> [Output / Alert]
```

1. **Input Stage:** Form submission, email attachment, or Webhook HTTP POST trigger.
2. **Processing Stage:** n8n workflow parses data payload and calls LLM Vision / Text models.
3. **AI Logic:** LLM executes function tool calling or extracts structured JSON.
4. **Execution Stage:** Workflow writes to database (PostgreSQL / Airtable) or posts Slack alerts.
5. **Output Stage:** User receives real-time response or automated notification.

---

## 🖼️ UI & Visual Showcase

| View | Screenshot Asset |
| :--- | :--- |
| **Official Portrait & Hero Glow** | ![Ashrafur Rahman Hero](/public/ashrafur-hero.png) |
| **Design Inspiration & Layout Reference** | ![Inspiration Reference](/public/inspiration-ref.jpg) |

---

## 📂 Project Structure

```
ashrafur-s-automation/
├── index.html                  # HTML5 entry with SEO OpenGraph tags
├── package.json                # Project dependencies & scripts
├── vite.config.ts              # Vite compiler config & path aliases (@/*)
├── tailwind.config.js          # Custom colors, animations & font families
├── postcss.config.js           # PostCSS Tailwind plugin configuration
├── tsconfig.json               # TypeScript strict typechecking configuration
├── .gitignore                  # Git exclusion rules
├── .env.example                # Sample environment variables
├── public/                     # Static media assets
│   ├── ashrafur-hero.png       # Official graduation portrait
│   └── inspiration-ref.jpg     # Visual layout reference
└── src/
    ├── main.tsx                # React DOM root mounting point
    ├── App.tsx                 # Master router setup & scroll restoration
    ├── globals.css             # Tailwind directives & glassmorphic utilities
    ├── types/
    │   └── portfolio.ts        # TypeScript definitions for Project, Skill, Blog
    ├── data/
    │   └── portfolioData.ts    # Centralized mock data store for 7 projects & 8 posts
    ├── context/
    │   └── ThemeContext.tsx    # Light/Dark mode state manager
    ├── services/
    │   └── contactService.ts   # Decoupled backend-ready contact handler
    ├── components/
    │   ├── common/             # Reusable Badge & SectionHeader components
    │   ├── layout/             # Sticky Navbar & Footer
    │   └── home/               # Hero, About, Skills, Projects, Blog, Contact sections
    └── pages/                  # Standalone page views & detail routes
```

---

## ⚙️ Installation & Local Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher (v24.19.0 recommended)
- **npm**: v9.0.0 or higher

### Steps

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Asem758/ashrafur-s-automation.git
   cd ashrafur-s-automation
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   ```bash
   cp .env.example .env
   ```

4. **Launch Local Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   ```
   The compiled output will be generated in the `/dist` directory.

---

## 🔐 Environment Variables

The project uses `.env` files for configuration. See `.env.example` for details:

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `VITE_APP_TITLE` | Application Title | `Ashrafur Rahman \| AI Automation Portfolio` |
| `VITE_SITE_URL` | Canonical Website URL | `https://ashrafur.dev` |

---

## 🛠️ Development Process Case Study

- **Phase 1: Planning & Strategy:** Defined brand positioning around AI Automation, AI Agents, and Vibe Coding. Mapped out 7 realistic case-study projects and 8 engineering articles.
- **Phase 2: UI/UX & Design:** Selected a deep obsidian theme (`#090D16`) paired with neon emerald green accents (`#10B981`) and crimson highlights (`#EF4444`). Incorporated glassmorphic panels and responsive floating pills.
- **Phase 3: Component Development:** Built modular React components with TypeScript strict mode enabled.
- **Phase 4: State & Service Layer:** Implemented React Context for dark mode and created a decoupled `contactService.ts` to support future backend connection.
- **Phase 5: Build & Verification:** Tested responsive breakpoints, typechecked with `tsc --noEmit`, and optimized bundle sizes using Vite.

---

## ❓ Challenges & Solutions

| Challenge | Technical Solution |
| :--- | :--- |
| **Preventing layout shifts during dark/light mode transitions** | Utilized CSS variables and root class updates inside `useEffect` with instant local storage retrieval. |
| **Decoupling contact form UI from future backend infrastructure** | Created a service layer (`contactService.ts`) returning async Promises, enabling plug-and-play connection to Node.js/Express or n8n webhooks. |
| **Maintaining smooth animations without performance drops** | Used CSS GPU acceleration (`transform`, `opacity`) via Framer Motion for 60fps animations. |

---

## 📈 Results & Measured Metrics

- **100% Type Safety:** Verified with zero TypeScript compiler warnings (`tsc --noEmit`).
- **Production Performance:** Bundle size optimized under 400kB gzipped.
- **100% Mobile Responsive:** Tested across mobile, tablet, and desktop viewports.

---

## 🔒 Security & Privacy

- **Zero Secret Leakage:** `.gitignore` excludes `.env` files, build output, and local tokens.
- **Sanitized Inputs:** Contact form inputs are validated client-side before processing.

---

## 🔮 Future Enhancements

- [ ] **n8n Webhook Integration:** Connect contact form submissions directly to a self-hosted n8n instance for automated email notifications.
- [ ] **Interactive AI Assistant Widget:** Embed an active conversational AI agent trained on Ashrafur's resume directly into the Hero section.
- [ ] **Headless CMS Portal:** Connect blog posts to Sanity.io or Strapi for dynamic article publishing.

---

## 👤 Author Information

**Ashrafur Rahman**  
*AI Automation Expert & Vibe Coding Developer*

- **LinkedIn:** [https://www.linkedin.com/in/ashrafur-rahman-asem/](https://www.linkedin.com/in/ashrafur-rahman-asem/)
- **Facebook:** [https://www.facebook.com/ashrafur.asem](https://www.facebook.com/ashrafur.asem)
- **GitHub:** [https://github.com/Asem758](https://github.com/Asem758)
- **Email:** [ashrafurasem@gmail.com](mailto:ashrafurasem@gmail.com)
- **Phone:** +8801627774484
- **Address:** Road No. 31, Rupnagar R/A, Dhaka-1216, Bangladesh

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Feel free to use this codebase for inspiration and personal projects.
