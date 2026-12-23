FROM node:22-alpine AS deps
RUN apk add --no-cache openssl
WORKDIR /app
COPY package*.json ./
COPY prisma/schema.prisma ./prisma/schema.prisma
RUN npm ci

FROM node:22-alpine AS builder
RUN apk add --no-cache openssl
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# CLI de Prisma aparte, solo para migrar al arrancar
FROM node:22-alpine AS migrador
RUN apk add --no-cache openssl
WORKDIR /migrador
RUN npm init -y >/dev/null && npm i --no-audit --no-fund prisma@6.19.3

FROM node:22-alpine AS runner
RUN apk add --no-cache openssl
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=migrador /migrador /migrador
EXPOSE 3000
CMD ["sh", "-c", "node /migrador/node_modules/prisma/build/index.js migrate deploy --schema prisma/schema.prisma && node prisma/seed.mjs && exec node server.js"]
