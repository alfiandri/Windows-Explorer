FROM oven/bun:1
WORKDIR /app

RUN apt-get update && apt-get install -y postgresql-client && rm -rf /var/lib/apt/lists/*

COPY . .
COPY .env /app/apps/api/.env
RUN bun install

WORKDIR /app/apps/api
RUN bunx prisma generate
RUN bunx prisma migrate deploy || true
RUN bun run prisma/seed.ts || true

WORKDIR /app
COPY wait-for-db.sh /app/wait-for-db.sh
RUN chmod +x /app/wait-for-db.sh

WORKDIR /app/apps/api
EXPOSE 3001
CMD ["/app/wait-for-db.sh", "db", "bun", "run", "src/app.ts"]
