# LibreMarket — Tutorial Cloud MISW4104

**Universidad de los Andes · Maestría en Ingeniería de Software**

LibreMarket es un **marketplace ficticio de productos artesanales colombianos** que sirve
de proyecto base para aprender a **containerizar y desplegar** una aplicación frontend
moderna basada en **microfrontends** (Module Federation).

Recibes el **código fuente ya construido**. Tu tarea a lo largo del tutorial es
containerizarlo, orquestarlo con Docker Compose, configurar el gateway Nginx y
automatizar el despliegue con GitHub Actions. **Construir las imágenes Docker es parte
del aprendizaje.**

---

## Arquitectura

```Mermaid
flowchart TD
    B["Navegador<br/>(http://localhost:8080)"]
    N["Nginx<br/>(gateway)"]

    subgraph Gateway
        N
    end

    S["shell (host)<br/>layout + router"]
    P["products-remote<br/>ProductCard / ProductList"]
    A["analytics-remote"]

    B --> N
    N -->|"reverse proxy<br/>8080 → 80"| S
    N -->|"/products-remote/"| P

    S <-->|MF| P

    A -.->|"ejercicio final"| S

    note1["Module Federation"]
    note1 -.-> P

    note2["Existe en el repo,<br/>AÚN no integrado"]
    note2 -.-> A
```

| Servicio           | Rol                                    | Puerto dev | Expuesto vía       |
| ------------------ | -------------------------------------- | ---------- | ------------------ |
| `shell`            | App anfitriona (host): layout + router | 3000       | nginx `/`          |
| `products-remote`  | Microfrontend de catálogo              | 3001       | nginx `/products-remote/` |
| `analytics-remote` | Microfrontend de analytics             | 3002       | nginx `/analytics-remote/` *(ejercicio final)* |
| `nginx`            | Gateway / reverse proxy                | —          | host `8080`        |

---

## Stack técnico

- **Node.js** 22.x LTS · **React** 19 · **TypeScript** 6 (estricto)
- **Vite** 8 + `@vitejs/plugin-react` + `@originjs/vite-plugin-federation`
- **react-router-dom** 7 · **Vitest** 4 + Testing Library
- **Nginx** (`nginx:alpine`) · **Docker Compose** v2

---

## Inicio rápido (Docker)

Requisitos: Docker con Docker Compose v2 (`docker compose`).

```bash
# 1. Clonar el repositorio
git clone https://github.com/wareval0/libremarket.git libremarket
cd libremarket

# 2. Construir las tres imágenes localmente (primera vez)
docker compose build

# 3. Levantar el stack (shell + products-remote + nginx)
docker compose up

# 4. Abrir en el navegador
#    → http://localhost:8080
```

Para detener el stack: `Ctrl+C` y luego `docker compose down`.

---

## Desarrollo local de cada app (standalone)

Cada microfrontend funciona de forma **aislada**, sin necesidad de levantar los demás.
Esto permite desarrollar cada uno por separado:

```bash
# Shell (host) — http://localhost:3000
cd shell && npm install && npm run dev

# Catálogo — http://localhost:3001
cd products-remote && npm install && npm run dev

# Analytics — http://localhost:3002
cd analytics-remote && npm install && npm run dev
```

> Para que la shell cargue el catálogo federado en modo dev, levanta **primero**
> `products-remote` (puerto 3001) y luego `shell` (puerto 3000). La shell espera el
> `remoteEntry.js` en `http://localhost:3001/assets/remoteEntry.js`.

Scripts disponibles en cada `package.json`:

| Script            | Acción                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Servidor de desarrollo (Vite)           |
| `npm run build`   | Typecheck (`tsc`) + build de producción |
| `npm run preview` | Sirve el build de producción            |
| `npm run test:ci` | Tests con Vitest (modo CI)              |

---

## Archivos `*.template.*` y `*.solution.*`

El proyecto separa lo que recibe el **estudiante** de la **solución** esperada:

| Archivo                                | Descripción                                                        |
| -------------------------------------- | ------------------------------------------------------------------ |
| `compose.yaml`                         | Stack base: `shell` + `products-remote` + `nginx` (sin analytics)  |
| `compose.solution.yaml`                | Stack completo con `analytics-remote` (solución del ejercicio final)|
| `nginx/nginx.template.conf`            | Ruteo básico funcional, con bloques `# COMPLETAR:` (secciones 3 y 4)|
| `nginx/nginx.conf`                     | Config completa: cache, gzip y headers de seguridad                |
| `.github/workflows/deploy.yml`         | Workflow de CI/CD con pasos `# COMPLETAR:`                          |
| `.github/workflows/deploy.solution.yml`| Workflow de CI/CD completo (test + build + push a `ghcr.io`)        |

El `nginx.template.conf` **es funcional en su estado inicial** (sirve la home en
`:8080`); el estudiante agrega progresivamente los headers de cache (sección 3),
los headers de seguridad y gzip (sección 4) y el ruteo del analytics-remote (ejercicio
final).

---

## El ejercicio final: integrar `analytics-remote`

El `analytics-remote` ya existe como código fuente pero **no está integrado** en el
stack base. La **infraestructura** (gateway Nginx + build-arg de la URL del remote) ya
está pre-cableada en los archivos `*.solution.*`, así que el ejercicio final se centra en
la **integración a nivel de app**. El estudiante:

1. Descomenta el remote en `shell/vite.config.ts` (la línea ya referencia
   `VITE_ANALYTICS_REMOTE_URL`) y la ruta `/analytics` en `shell/src/router.tsx`
   (creando `AnalyticsPage` con `RemoteWrapper`).
2. Agrega el link "Analytics" en `shell/src/components/Navbar.tsx`.
3. Despliega con `compose.solution.yaml` (que ya incluye el servicio `analytics-remote`).

Infra ya lista en la solución (no hay que tocarla):

- `shell/Dockerfile` → `ARG VITE_ANALYTICS_REMOTE_URL=/analytics-remote/assets/remoteEntry.js`
- `nginx/nginx.conf` → `upstream analytics_upstream` + `location ^~ /analytics-remote/`

Referencia completa: `compose.solution.yaml` y `nginx/nginx.conf`.

---

## Nota sobre el ruteo federado en Docker

El navegador **nunca** puede ver el puerto interno `3001` dentro de Docker: el
`products-remote` vive en la red de Compose, detrás del gateway Nginx. Por eso la URL del
`remoteEntry.js` se decide en **build-time**:

- **Dev / preview local** (`npm run dev`): la variable `VITE_PRODUCTS_REMOTE_URL` no está
  definida, así que `shell/vite.config.ts` usa el fallback `http://localhost:3001/assets/remoteEntry.js`.
- **Docker**: `shell/Dockerfile` inyecta `VITE_PRODUCTS_REMOTE_URL=/products-remote/assets/remoteEntry.js`
  (misma-origen, vía gateway en `:8080`). El `remoteEntry.js` carga sus chunks con rutas
  **relativas**, así que todo resuelve bajo `/products-remote/assets/…`, que Nginx proxea
  al contenedor correcto.

> En `nginx/nginx.conf`, las `location ^~ /products-remote/` y `^~ /analytics-remote/`
> usan el modificador `^~` para ganarle a la `location` regex de `/assets/`; sin él, los
> chunks federados se proxearían por error al contenedor de la shell.

El mismo patrón está **pre-cableado** para `analytics-remote`
(`VITE_ANALYTICS_REMOTE_URL` en el Dockerfile + `^~` en Nginx), de modo que el ejercicio
final solo requiere descomentar la integración a nivel de app (ver más arriba).
