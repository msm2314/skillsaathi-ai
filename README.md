# SkillSaathi AI

**Discover → Learn → Build → Prove**

SkillSaathi AI is a career-readiness platform concept for students, freshers, and beginners. It is designed to help learners explore career paths, understand the skills required for a role, follow structured learning roadmaps, build practical projects, and present their work through a portfolio.

> **Project status:** Early-stage frontend scaffold. The repository currently contains the default Next.js starter page. The product capabilities described below represent the intended direction, not features that are already implemented.

## Vision

Many learners know they want to work in technology but are unsure what to learn, how to practise, or how to demonstrate their abilities. SkillSaathi aims to connect those steps in one guided experience:

1. **Discover** career paths that match a learner's interests.
2. **Learn** the skills and concepts required for a selected path.
3. **Build** practical projects to apply those skills.
4. **Prove** progress through a portfolio of demonstrable work.

## Planned experience

The initial product direction includes:

- Career and role exploration for technology learners.
- Skill-gap awareness to help learners understand what to learn next.
- Structured, role-oriented learning roadmaps.
- Project ideas that turn learning into practical experience.
- A portfolio-oriented way to showcase completed work and progress.

These are planned product areas; availability should not be assumed until the corresponding functionality is implemented in the repository.

## Current implementation

The current main branch is a minimal Next.js application scaffold. It does not yet include the product flows listed above.

| Area | Current status |
|---|---|
| Next.js application scaffold | Present |
| TypeScript configuration | Present |
| Tailwind CSS setup | Present |
| Career discovery and recommendations | Not implemented |
| Skill-gap analysis and roadmaps | Not implemented |
| Project tracking and portfolio | Not implemented |
| Backend, database, and authentication | Not implemented |
| Live AI or external API integration | Not implemented |

The first development phase is intended to be frontend-focused and may use mock data while the user experience is being built.

## Tech stack

The repository is currently configured with:

- **Next.js** — React framework and application routing
- **React** — UI components
- **TypeScript** — type-safe application code
- **Tailwind CSS** — utility-first styling

The exact installed versions and scripts are maintained in [package.json](./package.json).

## Getting started

### Prerequisites

- Node.js (use a current supported LTS release)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/msm2314/skillsaathi-ai.git
cd skillsaathi-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The development server supports hot reloading as you edit files.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server after building |
| `npm run lint` | Run ESLint |

## Project structure

```text
skillsaathi-ai/
├── public/                 # Static assets
├── src/
│   └── app/
│       ├── favicon.ico
│       ├── globals.css     # Global styles
│       ├── layout.tsx      # Root application layout
│       └── page.tsx        # Home page
├── .gitignore
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Configuration

No environment variables are required to run the current scaffold.

When external services are introduced, document their required environment variable names in an .env.example file. Do not commit API keys, passwords, or other secrets to the repository.

## Deployment

The application is designed to be deployable on [Vercel](https://vercel.com/).

1. Import msm2314/skillsaathi-ai into Vercel.
2. Select **Next.js** as the framework (normally detected automatically).
3. Set the root directory to ./.
4. Use npm run build as the build command.
5. Deploy the main branch.

A public production URL will be added here after a successful deployment.

## Screenshots

Screenshots will be added as the application interface and core user journeys are implemented. No product screenshots are included yet because the current repository still contains the starter page.

## Known limitations

- The repository is currently a starter scaffold rather than a complete SkillSaathi product.
- There is no backend, database, or user authentication.
- Career recommendations, skill-gap analysis, learning roadmaps, and portfolio workflows are not implemented.
- There is no live AI model or third-party API integration.
- No production deployment URL is available yet.

## Roadmap

- [ ] Build the SkillSaathi landing page and navigation.
- [ ] Add career and role exploration.
- [ ] Create skill-gap and learning-roadmap views.
- [ ] Add practical project discovery and progress tracking.
- [ ] Build a learner portfolio experience.
- [ ] Evaluate backend, authentication, and persistence requirements.
- [ ] Add and document AI-powered features where appropriate.
- [ ] Add screenshots, tests, and a verified deployment URL.

## Contributing

Contributions and suggestions are welcome. For substantial changes, open an issue first to discuss the proposed improvement.

## License

No license has been specified yet. Until a license is added, the repository should be treated as having no explicit open-source reuse permission.

---

**Built as an evolving project to make technology learning more structured, practical, and demonstrable.**
