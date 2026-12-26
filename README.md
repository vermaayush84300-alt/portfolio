<div align="center">

# Ayush Kumar · Portfolio

### AI/ML & Software Development

An interactive portfolio covering AI, geospatial analysis, and web development. The site uses a dark graphite palette with champagne gold and emerald accents.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=111827)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Portfolio](https://img.shields.io/badge/Type-Personal%20Portfolio-603C83)](https://github.com/vermaayush84300-alt/portfolio)

[Explore projects](#featured-projects) · [Run locally](#run-locally) · [Contact](#contact)

</div>

---

## ✨ What’s inside

- **Interactive hero and profile** with academic metrics, animated visual meters, and resume access.
- **About, skills, and education** sections covering the technologies, coursework, and academic results in the resume.
- **Selectable project architecture previews** that reveal module details, with full project detail dialogs.
- **Achievements and credentials** covering programming, hackathons, campus leadership, and certificate previews.
- **Contact panel** with email copy, social links, and a built-in portfolio Q&A assistant.
- **Responsive navigation**, scroll progress, section tracking, and reduced-motion support.

## 🧭 Portfolio map

```mermaid
flowchart LR
    H[Hero & profile] --> A[About]
    A --> S[Skills]
    S --> P[Featured projects]
    P --> R[Achievements & certificates]
    R --> E[Education]
    E --> C[Contact & assistant]
```

## 🚀 Featured projects

### AgriSentinel

A satellite crop monitoring platform using Sentinel-2 imagery and Google Earth Engine to assess crop health.

```mermaid
flowchart LR
    S2[Sentinel-2 imagery] --> GEE[Google Earth Engine]
    GEE --> API[Python and FastAPI]
    API --> MAP[React map and dashboard]
```

**Stack:** React · Python · FastAPI · Sentinel-2 · Google Earth Engine

[Live demo](https://agri-sentinel-peach.vercel.app/) · [Source code](https://github.com/vermaayush84300-alt/AgriSentinel)

### StartupPilot AI

Turn startup ideas into structured plans through specialized market, competitor, financial, and risk workflows.

```mermaid
flowchart LR
    I[Startup idea] --> M[Market and competitor agents]
    I --> F[Financial and risk agents]
    M --> O[Pitch & execution roadmap]
    F --> O
    O --> UI[Next.js dashboard]
    O --> API[Python and FastAPI]
    API <--> UI
```

**Stack:** Python · FastAPI · Next.js · Multi-Agent AI

[Live demo](https://backend-ashen-one-tavu743kdx.vercel.app/) · [Source code](https://github.com/vermaayush84300-alt/venturepilotAi)

### OpenCrewBot 2.0

A multi-agent AI workforce platform with eight specialized agents, task dependencies, human approvals, and conversation history.

```mermaid
flowchart LR
    UI[Next.js and TypeScript] <--> API[FastAPI REST API]
    API <--> O[Agent orchestration]
    O <--> R[OpenRouter]
    API <--> DB[SQLite]
```

**Stack:** Python · FastAPI · Next.js · React · TypeScript · Tailwind CSS · SQLite · OpenRouter

[Live demo](https://chatbot-project-jet.vercel.app/) · [Source code](https://github.com/vermaayush84300-alt/chatbot_project)

## 🛠️ Built with

| Area | Technology |
| --- | --- |
| UI | React 18, JavaScript |
| Development and build | Vite 5 |
| Icons | Lucide React |
| Styling | Responsive CSS, custom properties, CSS Grid, Flexbox, motion effects |
| Typography | Inter, Space Grotesk, JetBrains Mono |

## 💻 Run locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/vermaayush84300-alt/portfolio.git
cd portfolio
npm install
npm run dev
```

Vite serves the site at [http://localhost:5173](http://localhost:5173). No environment variables are required.

### Production build

```bash
npm run build
npm run preview
```

The deployable site is written to `dist/`. Deploy that folder with a static host such as Vercel or Netlify.

### Deploy to Vercel

Import this repository into Vercel with the repository root as the project root. The included
`vercel.json` selects Vite, builds with `npm run build`, and serves `dist/` with a fallback to
`index.html`. Deploy the project to publish the portfolio and its downloadable resume together.
The portfolio currently runs entirely in the browser and has no separate API service.

### Resume

The current resume is served from `public/resume.pdf`. Replace that file to update the download.
The older generator in `scripts/` contains previous resume content and will overwrite the current PDF if run with its default output.

## 🗂️ Project structure

```text
src/
├── components/       # Page sections and reusable UI
├── data/             # Portfolio content and certificate assets
├── styles/           # Responsive portfolio styles
├── App.jsx           # Page composition and scroll interactions
└── main.jsx          # React entry point
public/
├── certificates/     # Certificate images
├── graphite-bg.webp  # Background texture
└── resume.pdf        # Downloadable resume
scripts/
├── generate_resume.py     # Previous resume generator
└── requirements-resume.txt  # PDF generation dependency
```

## 📬 Contact

- **Email:** [vermaayush84300@gmail.com](mailto:vermaayush84300@gmail.com)
- **GitHub:** [vermaayush84300-alt](https://github.com/vermaayush84300-alt)
- **LinkedIn:** [Ayush Kumar](https://www.linkedin.com/in/ayush-kumar-15a04a401/)

## Content use

This repository is a personal portfolio. Contact the author before reusing its personal content, resume, or certificate images.
