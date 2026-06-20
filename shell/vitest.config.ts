import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Config de Vitest separada de vite.config.ts: el plugin de Module Federation
// no debe intervenir durante la ejecucion de los tests unitarios.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
})
