import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Patron "bootstrap" requerido por Module Federation: el arranque real de React
// vive aqui y main.tsx lo carga via import dinamico. Esto garantiza que los
// modulos compartidos (react, react-dom) se inicialicen antes de montar la app.

const container = document.getElementById('root')
if (!container) throw new Error('No se encontró el elemento #root')

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
