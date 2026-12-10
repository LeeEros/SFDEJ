# SFDEJ

SFDEJ is a web application for managing an entrepreneurship junior (Empresa
Júnior) organization. It includes a React dashboard and an Express API backed
by PostgreSQL and Prisma.

## Features

- Manage users, clients, directorates, junior enterprises, institutions,
  federations, addresses, projects, and project categories.
- Create and manage feedback sessions, categories, questions, evaluations, and
  responses.
- Use authenticated dashboard pages and public feedback forms.

## Project structure

```text
backend/    Express API, Prisma schema, and PostgreSQL configuration
frontend/   React, TypeScript, and Vite application
```

The API listens on `http://localhost:3333`. The frontend runs on Vite's default
development URL, `http://localhost:5173`, and sends API requests to the local
backend.

## Requirements

- Node.js and npm
- Docker with Docker Compose, or a separately managed PostgreSQL database

## Setup

### 1. Configure the database

In a terminal, change to the backend directory and create a local environment
file:

```sh
cd backend
cp .env-example.txt .env
```

Edit `.env` and set your PostgreSQL credentials, JWT secret, and administrator
credentials. For the included Docker Compose service, the database is exposed on
host port `5433`; use a connection string like:

```dotenv
DATABASE_URL="postgresql://usuario:senha@localhost:5433/nomebanco?schema=public"
```

Keep `.env` local; it is ignored by Git.

Start PostgreSQL from the `backend/` directory:

```sh
docker compose -f docker.compose.yaml up -d
```

Alternatively, use an existing PostgreSQL server and set `DATABASE_URL` to its
connection string.

### 2. Install dependencies and prepare Prisma

In `backend/`:

```sh
npm ci
npx prisma generate
npm run migrate
```

The migration command creates and applies a development migration. Prisma's
database connection is read from `DATABASE_URL` via `prisma.config.ts`.

### 3. Start the API

In `backend/`:

```sh
npm run dev
```

At startup, the API creates the administrator account configured by
`ADMIN_EMAIL` and `ADMIN_SENHA` if it does not already exist. Change the example
credentials before using the application beyond local development.

### 4. Start the frontend

In another terminal:

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Useful commands

Run these from their respective package directories:

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend/` | `npm run dev` | Start the API in watch mode |
| `backend/` | `npx prisma generate` | Generate the Prisma client |
| `backend/` | `npm run migrate` | Create and apply a development migration |
| `frontend/` | `npm run dev` | Start the Vite development server |
| `frontend/` | `npm run build` | Type-check and build the frontend |
| `frontend/` | `npm run lint` | Run ESLint |
| `frontend/` | `npm test` | Run the frontend tests |

## API areas

The API routes are grouped under `/login`, `/usuarios`, `/clientes`,
`/diretorias`, `/ejs`, `/enderecos`, `/instituicoes`, `/federacoes`, `/feedback`,
`/fb-categorias`, `/fb-avaliacao`, `/fb-questoes`, `/fb-respostas`, `/projetos`,
and `/projetos-categorias`.
