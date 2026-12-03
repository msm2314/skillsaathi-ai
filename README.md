<div align="center">

# SkillSaathi AI

**Build skills. Show your work.**

A career-readiness workspace that helps students discover technology career paths, assess skill gaps, build practical projects, plan their learning, and create evidence-based portfolios.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?logo=vercel)](https://skillsaathi-ai.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Version](https://img.shields.io/badge/version-0.1.0-blue)](./package.json)

[**Explore the live application**](https://skillsaathi-ai.vercel.app/) · [Report an issue](https://github.com/msm2314/skillsaathi-ai/issues) · [Releases](https://github.com/msm2314/skillsaathi-ai/releases)

</div>

## Overview

Students often know which technology they want to learn but struggle to translate that interest into a structured plan and demonstrable work. SkillSaathi AI brings career discovery, skill assessment, project execution, learning roadmaps, and portfolio creation into one browser-based workspace.

The current MVP uses curated career-track data and deterministic recommendations based on user self-assessments. Despite the product name, it does not currently call an LLM or external AI API.

## Features

| Module | What it does |
| --- | --- |
| Career discovery | Choose a career track and beginner or practicing experience level. |
| Skill gap analysis | Rate four skills per track, calculate readiness, and identify the lowest-rated skill. |
| Project Lab | Save track-specific project briefs, check off milestones, attach evidence URLs, and remove projects. |
| Roadmap builder | Generate 4-, 8-, or 12-week plans and track weekly completion independently for each track and duration. |
| Portfolio | Automatically display completed projects and skills marked ready to apply; download a Markdown portfolio. |
| Workspace | View readiness, roadmap length and saved project counts; switch between light and dark themes. |
| Local persistence | Retain progress and preferences in the browser, including synchronization across tabs. |

## Supported career tracks

| Track | Core skills | Suggested projects |
| --- | --- | --- |
| Java Backend | Java collections, SQL, Spring Boot REST, testing | Job Application Tracker; Inventory Service |
| Android with Kotlin | Kotlin, Jetpack Compose, Room, testing | Habit Tracker; Expense Log |
| Python Data | Python, pandas, SQL, visualization, reporting | Mobility Demand Dashboard; Sales Data Quality Report |
| React Frontend | HTML/CSS, accessibility, JavaScript/TypeScript, React | Study Planner; Open Library Explorer |

The eight projects above are learning assignments provided by the application, not separate applications bundled in this repository.

## How it works

1. Select a career track and experience level.
2. Assess each skill as **New to it**, **Practicing**, or **Can apply it**.
3. Review readiness and prioritize the weakest skill.
4. Add a project, complete its milestones, and optionally attach an HTTP(S) evidence link.
5. Choose a learning duration and track weekly progress.
6. Download a portfolio containing completed projects and applicable skills.

Readiness is calculated as the sum of skill ratings (0, 1, or 2) divided by the maximum possible score, multiplied by 100 and rounded. It is a self-assessment indicator, not an independently validated employability score.

## Technology stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.4.6, App Router |
| UI | React 19.3.0 |
| Language | TypeScript 5 |
| Styling | CSS, Tailwind CSS 4 dependency |
| State | React hooks, useSyncExternalStore |
| Persistence | Browser localStorage, in-memory fallback |
| Quality | ESLint, TypeScript, Next.js production build |
| Hosting | Vercel |

## Architecture

```mermaid
flowchart TD
    U[User] --> W[React workspace]
    T[Curated career track data] --> W
    W --> S[Skill assessment and readiness]
    W --> P[Project milestones]
    W --> R[Roadmap generation]
    W <--> L[Browser localStorage]
    S --> F[Portfolio]
    P --> F
    F --> M[Markdown download]
```

The Next.js home page renders a client-side workspace. Career data and roadmap phases are defined separately from UI logic. Browser storage persists user state; no server database or authentication is required for the current MVP.

## Project structure

```text
skillsaathi-ai/
├── src/
│   └── app/
│       ├── page.tsx          # Home page
│       ├── layout.tsx        # Root layout
│       ├── workspace.tsx     # Interactive workspace and persistence
│       ├── tracks.ts         # Career tracks, projects and roadmap phases
│       ├── globals.css       # Application styles
│       └── icon.svg          # Application icon
├── package.json              # Dependencies and scripts
├── package-lock.json         # Locked dependency versions
├── next.config.ts            # Next.js configuration
├── tsconfig.json             # TypeScript configuration
├── eslint.config.mjs         # Lint configuration
└── README.md
```

## Getting started

### Prerequisites

- Node.js 22 or later
- npm
- Git

### Installation

```bash
git clone https://github.com/msm2314/skillsaathi-ai.git
cd skillsaathi-ai
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables or API keys are required for the current MVP.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Build for production |
| `npm start` | Serve the production build after building |

## Deployment

**Production URL:** [skillsaathi-ai.vercel.app](https://skillsaathi-ai.vercel.app/)

Import the repository into Vercel, select the Next.js preset, keep the root directory at `./`, and use the default Next.js build and output settings. No environment variables are needed. Alternatively, from the project root:

```bash
npx vercel
npx vercel --prod
```

## Releases and packages

- Application version: **0.1.0** (from package.json).
- [GitHub Releases](https://github.com/msm2314/skillsaathi-ai/releases) is the location for tagged release notes and source archives when published.
- The [live Vercel deployment](https://skillsaathi-ai.vercel.app/) is the intended way to use the application without installing it.
- This is a private npm application package (`"private": true`), not a published npm library. Dependencies are installed using the committed lockfile; no registry publication is required.

## Privacy and limitations

Progress, display name, project links and theme are stored locally in the browser under `skillsaathi.workspace.v1`. Clearing site data resets the workspace. There is no account-based synchronization across devices. If persistent storage is unavailable, an in-memory fallback retains state only for the current session. Recommendations are curated, and skill ratings and project completion are self-reported.

## Validation

Before submitting a change, run `npm run lint` and `npm run build`. Manually check track selection, skill ratings, project milestone completion, roadmap duration switching, persistence after refresh, theme switching, and portfolio download. Automated test scripts are not currently configured.

## Future roadmap

Potential enhancements (not yet implemented):

- Optional account-based progress synchronization.
- AI-assisted recommendations with transparent sources and user controls.
- Additional career tracks and project templates.
- Automated unit and end-to-end tests.
- Enhanced portfolio export and sharing options.

## Contributing

Open an issue to discuss substantial changes. For smaller improvements, create a branch, make focused changes, run lint and build checks, and submit a pull request describing the change and verification steps.

## Author

Maintained by [Shreyas Mahajan](https://github.com/msm2314).

## License

No license has been specified. Do not assume permission to redistribute or reuse the code beyond applicable rights.
