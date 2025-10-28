# 🪟 Windows Explorer — Monorepo  
A full-stack file explorer-like web application built with:

- 🟡 [Bun](https://bun.sh) (runtime)  
- 🌿 [Vue.js](https://vuejs.org/) + [Vite](https://vitejs.dev/) (frontend)  
- ⚡ [Elysia](https://elysiajs.com) (backend)  
- 🐘 [PostgreSQL](https://www.postgresql.org/) (database)  
- 🧭 [Prisma](https://www.prisma.io/) (ORM)  
- 🐳 Docker + Docker Compose (runtime environment)

---

## 📂 Project Structure

```
windows-explorer/
├─ apps/
│  ├─ api/                # Backend (Elysia + Prisma)
│  └─ web/                # Frontend (Vue 3 + Vite + Tailwind)
├─ docker-compose.yml     # Main stack
├─ package.json           # Bun workspaces
├─ wait-for-db.sh         # Wait for Postgres on startup
├─ .env.example           # Example environment variables
├─ .gitignore
└─ README.md
```

---

## ⚙️ Requirements

- [Docker](https://www.docker.com/) & Docker Compose installed
- Git
- (Optional) [Bun](https://bun.sh) installed locally for faster dev

---

## 🧪 Running the App (with Docker)

1. **Clone the repo**

```bash
git clone https://github.com/alfiandri/Windows-Explorer.git
cd Windows-Explorer
```

2. **Copy the environment file**

```bash
cp .env.example .env
```

Make sure `.env` contains:

```env
DATABASE_URL=postgres://pg:pg@db:5432/explorer
```

3. **Build the containers**

```bash
docker compose build
```

4. **Start everything**

```bash
docker compose up
```

✅ This runs:
- `explorer_db` → Postgres  
- `explorer_api` → Bun backend (Elysia)  
- `explorer_web` → Vue 3 frontend (Vite dev server)

---

## 🌐 Access the App

| Service     | URL                           | Description              |
|-------------|-------------------------------|--------------------------|
| Frontend    | http://localhost:5173         | Vite + Vue UI            |
| Backend     | http://localhost:3001         | Elysia API server        |
| Database    | localhost:5432 (Postgres)     | Dockerized Postgres DB   |

---

## 🛠️ Useful Commands

| Command                                 | Description                                         |
|------------------------------------------|-----------------------------------------------------|
| `docker compose up`                     | Start all services                                  |
| `docker compose down`                   | Stop all containers                                 |
| `docker compose build`                  | Rebuild all images                                  |
| `docker compose exec api sh`            | Shell into the API container                        |
| `docker compose exec api bunx prisma migrate dev` | Run Prisma migrations                       |
| `docker compose exec db psql -U pg explorer` | Access Postgres shell                         |

---

## 🕒 How It Starts

1. `db` container spins up Postgres  
2. `api` container waits for DB (via `wait-for-db.sh`), then starts the Bun backend  
3. `web` container runs Vite dev server

---

## 🧭 Environment Variables

| Variable          | Description                     | Default                             |
|--------------------|-----------------------------------|-------------------------------------|
| `DATABASE_URL`    | Connection string for Postgres   | `postgres://pg:pg@db:5432/explorer` |

*(Stored in `.env` — don’t commit this file to git)*

---

## 🐳 Stopping & Cleaning

```bash
# Stop all containers
docker compose down

# Stop and remove volumes (including database data)
docker compose down -v
```

---

## 📝 Tech Stack

| Layer        | Tech                                      |
|--------------|--------------------------------------------|
| Runtime      | Bun                                       |
| Frontend     | Vue 3, Vite, Tailwind CSS                 |
| Backend      | Elysia                                    |
| ORM          | Prisma                                    |
| Database     | PostgreSQL                                |
| Container    | Docker & Docker Compose                   |

---

## 🚀 Optional: Local Development without Docker

```bash
# install deps
bun install

# start database manually (e.g. with local Postgres)
# start API
bun run dev:api

# start frontend
bun run dev:web
```

---

## 🪄 Tips

- You can change the web port in `docker-compose.yml` by editing:
  ```yaml
  ports:
    - "5173:5173"
  ```
- Prisma migrations can be auto-run at container start via:
  ```dockerfile
  CMD bunx prisma migrate deploy && bun run src/app.ts
  ```
- Use `wait-for-db.sh` to guarantee DB readiness.

---

## 📜 License

MIT License © 2025 Alfiandri Putra Perdana, S.Kom., M.Kom.
