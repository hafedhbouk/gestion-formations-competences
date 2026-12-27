# syntax=docker/dockerfile:1
# À construire depuis la racine : docker build -f interface/Dockerfile .
FROM node:26-slim AS construction
WORKDIR /app
COPY package.json package-lock.json ./
COPY contrats/package.json contrats/
COPY interface/package.json interface/
RUN npm ci -w interface -w contrats
COPY contrats contrats
COPY interface interface
RUN npm run build -w interface

FROM caddy:2.11-alpine AS production
# Le port 8080 ne demande aucun droit particulier.
RUN setcap -r /usr/bin/caddy
COPY interface/Caddyfile /etc/caddy/Caddyfile
COPY --from=construction /app/interface/dist /srv
RUN mkdir -p /data /config && chown 1000 /data /config
USER 1000
EXPOSE 8080 8443
