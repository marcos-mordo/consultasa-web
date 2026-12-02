# Imagen de producción de la web (Next.js en modo autónomo).
# Construir desde web/:  docker build -t consultasa-web .
FROM node:24-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1
RUN corepack enable

# --- Dependencias y build ---------------------------------------------------------------
FROM base AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# Render pasa las variables del servicio como argumentos de build: las páginas estáticas
# se generan ya en modo propuesta o publicable.
ARG MODO_PROPUESTA=true
ARG SITE_URL=https://www.consultasa.es
ENV MODO_PROPUESTA=$MODO_PROPUESTA SITE_URL=$SITE_URL
RUN pnpm build

# --- Ejecución -----------------------------------------------------------------------------
FROM base AS run
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
# Migraciones de base de datos: se aplican solas al arrancar.
COPY --from=build /app/drizzle ./drizzle
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s CMD wget -qO- "http://127.0.0.1:${PORT}/api/health" || exit 1
CMD ["node", "server.js"]
