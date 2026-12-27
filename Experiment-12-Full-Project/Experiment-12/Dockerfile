FROM node:20-alpine AS frontend-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

FROM node:20-alpine AS backend-deps
WORKDIR /app/server
COPY server/package*.json ./
RUN npm install --omit=dev

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=backend-deps /app/server/node_modules ./server/node_modules
COPY server/ ./server/
COPY --from=frontend-build /app/client/dist ./client/dist
ENV PORT=5000
EXPOSE 5000
CMD ["node", "server/server.js"]
