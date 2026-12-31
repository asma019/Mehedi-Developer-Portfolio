# ──────────────────────────────────────────────────────────────
# Multi-arch build: works on x86-64 (AMD64), ARM64 (Raspberry Pi 4/5,
# Apple silicon servers) and ARMv7. Docker picks the matching variant of
# node:22-bookworm-slim for the host CPU automatically.
# ──────────────────────────────────────────────────────────────

# ---- stage 1: build the static site --------------------------
FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- stage 2: slim runtime ----------------------------------
FROM node:22-bookworm-slim AS runtime

ENV NODE_ENV=production
WORKDIR /app

# Only production dependencies at runtime (nodemailer for /api/contact)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Prebuilt site + the Node server (static serving + contact API)
COPY --from=build /app/dist ./dist
COPY server.mjs ./
COPY server ./server

# Deploys / Docker set PORT per environment; server.mjs reads it
EXPOSE 3000
CMD ["node", "server.mjs"]
