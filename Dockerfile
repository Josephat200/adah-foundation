# Multi-stage build for Adah Foundation Software
# Stage 1: Dependencies
FROM node:24-alpine AS deps
WORKDIR /app
RUN npm install -g pnpm
COPY . .
RUN pnpm install --frozen-lockfile

# Stage 2: Build
FROM node:24-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY . .

# Build everything
RUN pnpm run build

# Stage 3: Frontend build
FROM node:24-alpine AS frontend-builder
WORKDIR /app
RUN npm install -g pnpm

COPY --from=deps /app/node_modules ./node_modules
COPY . .

WORKDIR /app/artifacts/adah-foundation
RUN PORT=3000 BASE_PATH=/ pnpm run build

# Stage 4: Production runtime
FROM node:24-alpine
WORKDIR /app

RUN npm install -g pnpm && \
    apk add --no-cache dumb-init

# Copy package files
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy built artifacts
COPY --from=builder /app/lib ./lib
COPY --from=builder /app/artifacts/api-server ./artifacts/api-server
COPY --from=frontend-builder /app/artifacts/adah-foundation/dist ./artifacts/adah-foundation/dist

# Install production dependencies only
RUN pnpm install --prod --frozen-lockfile

# Expose port
EXPOSE 8080

# Set environment
ENV NODE_ENV=production

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start the API server
CMD ["node", "--enable-source-maps", "./artifacts/api-server/dist/index.mjs"]
