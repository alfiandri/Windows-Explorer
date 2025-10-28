FROM oven/bun:1
WORKDIR /app

COPY . .

# install deps
RUN bun install

WORKDIR /app/apps/api
RUN bunx prisma generate
RUN bunx prisma migrate deploy || true
RUN bun run prisma/seed.ts || true

EXPOSE 3001
CMD ["bun", "run", "src/app.ts"]
