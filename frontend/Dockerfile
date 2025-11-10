# Frontend Dockerfile (Next.js production build)
FROM node:18-alpine AS deps
WORKDIR /app

# Install deps
COPY package.json package-lock.json* ./
RUN npm ci --silent || npm install --silent

# Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Runner image
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy build output and package.json
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

# Install production deps
RUN npm install --production --silent

EXPOSE 3000
CMD ["npm", "start"]
