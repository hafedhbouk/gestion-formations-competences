# syntax=docker/dockerfile:1
# À construire depuis la racine : docker build -f api/Dockerfile .
FROM node:26-slim AS base
WORKDIR /app
COPY package.json package-lock.json ./
COPY contrats/package.json contrats/
COPY api/package.json api/

# 1. Compiler, avec tous les outils de développement.
FROM base AS construction
RUN npm ci -w api -w contrats
COPY contrats contrats
COPY api api
RUN npm run build -w api

# 2. Image de préparation : migrations et données de démonstration.
FROM construction AS migration
ENV PRISMA_DISABLE_TELEMETRY=1
WORKDIR /app/api
USER node
CMD ["npx", "prisma", "db", "migrate", "--no-advance-ref"]

# 3. Installer seulement ce qui sert à l'exécution.
FROM base AS dependances
RUN npm ci -w api -w contrats --omit=dev

# 4. Image livrée.
FROM node:26-slim AS production
ENV NODE_ENV=production
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
WORKDIR /app
COPY --from=dependances /app ./
COPY contrats/src contrats/src
COPY --from=construction /app/api/dist api/dist
WORKDIR /app/api
ARG VERSION=locale
ENV VERSION=$VERSION
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
