FROM oven/bun:1
WORKDIR /app

COPY . .
RUN bun install

WORKDIR /app/apps/web
EXPOSE 5173
CMD ["bun", "run", "dev"]
