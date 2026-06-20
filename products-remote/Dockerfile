# Stage 1: build
FROM node:22-alpine AS builder
WORKDIR /app

# Color de marca del catálogo, configurable en build-time (demo de deploy
# independiente en el Paso 6 del tutorial).
ARG VITE_BRAND_COLOR=#1B4F72
ENV VITE_BRAND_COLOR=$VITE_BRAND_COLOR

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: serve
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx-spa.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
