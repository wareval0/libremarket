# Stage 1: build
FROM node:22-alpine AS builder
WORKDIR /app

# URLs de los remoteEntry.js vistas desde el navegador.
# Por defecto apuntan al gateway nginx (mismo origen, http://localhost:8080),
# que es lo único alcanzable dentro de Docker. Se pueden sobreescribir con:
#   docker build --build-arg VITE_PRODUCTS_REMOTE_URL=...
ARG VITE_PRODUCTS_REMOTE_URL=/products-remote/assets/remoteEntry.js
ENV VITE_PRODUCTS_REMOTE_URL=$VITE_PRODUCTS_REMOTE_URL

# Pre-cableado para el ejercicio final: cuando se descomente la integración del
# analytics-remote en vite.config.ts / router.tsx, la URL del gateway ya está lista.
# (Inofensivo mientras analytics siga comentado: la variable simplemente no se usa.)
ARG VITE_ANALYTICS_REMOTE_URL=/analytics-remote/assets/remoteEntry.js
ENV VITE_ANALYTICS_REMOTE_URL=$VITE_ANALYTICS_REMOTE_URL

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
