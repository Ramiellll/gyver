# Use official Node image (LTS)
FROM node:18-alpine AS build

WORKDIR /app

# Install build deps
COPY package.json package-lock.json* ./
RUN apk add --no-cache python3 make g++ || true
RUN npm ci --silent || npm install --silent

# Copy source and build
COPY . .
RUN npm run build

# Production image
FROM node:18-alpine
WORKDIR /app

ENV NODE_ENV=production

# Copy built files and package.json
COPY --from=build /app/dist ./dist
COPY package.json ./package.json

# Install only production deps
RUN npm ci --only=production --silent || npm install --production --silent

EXPOSE 3000

CMD ["node", "dist/main.js"]
