# The build context is the repository root:
#   docker build -f infra/web/Dockerfile .

FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
COPY web/package.json web/package.json
RUN npm ci

COPY web web
RUN npm run build --workspace web

FROM caddy:2-alpine
COPY infra/web/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/web/dist /srv

EXPOSE 80
