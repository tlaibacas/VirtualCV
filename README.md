# VirtualCV

**A modern, full-stack personal portfolio platform.**

VirtualCV is a personal portfolio website designed to showcase professional experience, technical skills, projects and personal information through a modern, responsive and accessible interface.

Built with Next.js, Fastify and PostgreSQL, the project follows a modular monorepo architecture, combining established technologies and mature libraries to deliver a reliable and maintainable application.

---

## Project Structure

```text
VirtualCV/
├── frontend/               # Next.js application
├── backend/                # Fastify REST API
├── docker/                 # Docker configuration
├── docker-compose.yml      # Development environment
├── pnpm-workspace.yaml     # Monorepo configuration
├── package.json            # Root scripts and configuration
├── .env.example            # Environment variables template
├── .gitignore
└── README.md
```

## Technology Stack

### Frontend

<p align="left">
  <a href="https://nextjs.org/" title="Next.js">
    <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/nextjs.svg" width="40" height="40" alt="Next.js" />
  </a>
  <a href="https://react.dev/" title="React">
    <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/reactjs.svg" width="40" height="40" alt="React" />
  </a>
  <a href="https://www.typescriptlang.org/" title="TypeScript">
    <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/svg/typescript.svg" width="40" height="40" alt="TypeScript" />
  </a>
  <a href="https://mui.com/" title="Material UI">
    <img src="https://cdn.simpleicons.org/mui/007FFF" width="40" height="40" alt="Material UI" />
  </a>
  <a href="https://tailwindcss.com/" title="Tailwind CSS">
    <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" width="40" height="40" alt="Tailwind CSS" />
  </a>
  <a href="https://emotion.sh/" title="Emotion">
    <img src="https://raw.githubusercontent.com/emotion-js/emotion/main/emotion.png" width="40" height="40" alt="Emotion" />
  </a>
  <a href="https://axios-http.com/" title="Axios">
    <img src="https://cdn.simpleicons.org/axios/5A29E4" width="40" height="40" alt="Axios" />
  </a>
  <a href="https://next-intl.dev/" title="next-intl">
    <img src="https://cdn.simpleicons.org/i18next/26A69A" width="40" height="40" alt="Internationalization" />
  </a>
</p>

| Technology                                    | Purpose                                    |
| --------------------------------------------- | ------------------------------------------ |
| [Next.js](https://nextjs.org/)                | React framework with App Router            |
| [React](https://react.dev/)                   | UI library                                 |
| [TypeScript](https://www.typescriptlang.org/) | Static type checking                       |
| [Material UI](https://mui.com/)               | React component library                    |
| [Tailwind CSS](https://tailwindcss.com/)      | Utility-first CSS framework                |
| [Emotion](https://emotion.sh/)                | CSS-in-JS styling engine for MUI           |
| [Axios](https://axios-http.com/)              | HTTP client                                |
| [next-intl](https://next-intl.dev/)           | Internationalization and localized routing |

### Backend

<p align="left">
  <a href="https://nodejs.org/" title="Node.js">
    <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/svg/node-js.svg" width="40" height="40" alt="Node.js" />
  </a>
  <a href="https://fastify.dev/" title="Fastify">
    <img src="https://cdn.simpleicons.org/fastify/FFFFFF" width="40" height="40" alt="Fastify" />
  </a>
  <a href="https://www.postgresql.org/" title="PostgreSQL">
    <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/postgresql.svg" width="40" height="40" alt="PostgreSQL" />
  </a>
</p>

| Technology                                       | Purpose                    |
| ------------------------------------------------ | -------------------------- |
| [Node.js](https://nodejs.org/)                   | JavaScript runtime         |
| [Fastify](https://fastify.dev/)                  | Web framework and REST API |
| [TypeScript](https://www.typescriptlang.org/)    | Static type checking       |
| [PostgreSQL](https://www.postgresql.org/)        | Relational database        |
| [node-postgres (pg)](https://node-postgres.com/) | PostgreSQL client          |

### Infrastructure

<p align="left">
  <a href="https://www.docker.com/" title="Docker">
    <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/svg/docker.svg" width="40" height="40" alt="Docker" />
  </a>
  <a href="https://pnpm.io/" title="pnpm">
    <img src="https://cdn.simpleicons.org/pnpm/F69220" width="40" height="40" alt="pnpm" />
  </a>
</p>

| Technology                                         | Purpose                                 |
| -------------------------------------------------- | --------------------------------------- |
| [Docker](https://www.docker.com/)                  | Application containerization            |
| [Docker Compose](https://docs.docker.com/compose/) | Multi-container orchestration           |
| [pnpm](https://pnpm.io/)                           | Package manager and monorepo workspaces |

### Development Tools

<p align="left">
  <a href="https://eslint.org/" title="ESLint">
    <img src="https://cdn.simpleicons.org/eslint/4B32C3" width="40" height="40" alt="ESLint" />
  </a>
  <a href="https://prettier.io/" title="Prettier">
    <img src="https://cdn.simpleicons.org/prettier/F7B93E" width="40" height="40" alt="Prettier" />
  </a>
  <a href="https://playwright.dev/" title="Playwright">
    <img src="https://devicons.io/devicons/icons/playwright.svg" width="40" height="40" alt="Playwright" />
  </a>
</p>

| Technology                            | Purpose            |
| ------------------------------------- | ------------------ |
| [ESLint](https://eslint.org/)         | Code linting       |
| [Prettier](https://prettier.io/)      | Code formatting    |
| [Playwright](https://playwright.dev/) | End-to-end testing |

---

## Architecture

VirtualCV follows a separated frontend/backend architecture.

```text
                    ┌─────────────────┐
                    │     Browser     │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Frontend     │
                    │     Next.js     │
                    └────────┬────────┘
                             │
                          REST API
                             │
                             ▼
                    ┌─────────────────┐
                    │     Backend     │
                    │     Fastify     │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   PostgreSQL    │
                    └─────────────────┘
```

Each application has its own responsibilities:

- **Frontend:** rendering, navigation, user interface and internationalization.
- **Backend:** API endpoints, business logic, validation and database access.
- **Database:** persistent relational data storage.
- **Infrastructure:** containerization and environment orchestration.

## Monorepo

The repository uses pnpm Workspaces to manage multiple applications in a single codebase.

Frontend and backend remain independent applications, with their own dependencies, scripts and configurations.

Shared configurations and packages can be introduced when genuinely necessary.

## Internationalization

The portfolio is planned to support the following languages:

| Language   | Locale |
| ---------- | ------ |
| Portuguese | `pt`   |
| English    | `en`   |
| Spanish    | `es`   |
| French     | `fr`   |

Translations and localized routing will be managed through `next-intl`.

## Docker & Deployment

Docker provides reproducible environments for development, testing and deployment.

The project will include:

- Individual Dockerfiles for frontend and backend.
- Docker Compose for orchestrating application services.
- PostgreSQL container with persistent storage.
- Environment-based configuration.
- Independent service management.

The goal is to make the application straightforward to run locally and deploy on other machines.

## Requirements

- Node.js (LTS)
- pnpm
- Docker Engine
- Docker Compose

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd VirtualCV
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Copy the provided environment templates and configure the required values.

```bash
cp .env.example .env
```

### 4. Start the development environment

```bash
pnpm dev
```

### 5. Open the application

Frontend:

http://localhost:3000

Backend API:

http://localhost:3001

_Development commands and service configuration will be finalized as the project evolves._

## Architecture Principles

VirtualCV follows these principles:

- Prefer native browser and platform APIs when sufficient.
- Reuse mature and well-maintained libraries.
- Avoid unnecessary dependencies and abstractions.
- Keep frontend and backend responsibilities independent.
- Prefer Server Components whenever client-side interactivity is unnecessary.
- Use Client Components only when required.
- Use parameterized SQL queries for database access.
- Prioritize security, accessibility and performance.
- Keep the codebase modular and easy to maintain.
- Avoid premature optimization.
- Use Docker to ensure consistent environments.

## License

All rights reserved unless otherwise specified.
