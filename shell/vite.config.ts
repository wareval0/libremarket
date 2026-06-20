import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// URL del remoteEntry.js de products-remote (se decide en build-time):
//  - Dev / preview local (`npm run dev`): puerto directo del remote → http://localhost:3001
//  - Docker: el Dockerfile inyecta VITE_PRODUCTS_REMOTE_URL apuntando al gateway nginx
//    (/products-remote/assets/remoteEntry.js), que SÍ es alcanzable desde el navegador
//    en http://localhost:8080. El navegador nunca puede ver el puerto 3001 dentro de Docker.
const productsRemoteUrl =
  process.env.VITE_PRODUCTS_REMOTE_URL ?? 'http://localhost:3001/assets/remoteEntry.js'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      remotes: {
        'products-remote': productsRemoteUrl,
        // 'analytics-remote': process.env.VITE_ANALYTICS_REMOTE_URL ?? 'http://localhost:3002/assets/remoteEntry.js',
        // ↑ COMENTADO INTENCIONALMENTE — el estudiante lo activa en el ejercicio final
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
        'react-router-dom': { singleton: true, requiredVersion: '^7.0.0' },
      },
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
  },
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
