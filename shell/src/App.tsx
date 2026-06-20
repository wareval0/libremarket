import type { FC } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Layout principal de la shell (app anfitriona). Renderiza la navegacion, el
// contenido de la ruta activa (Outlet) y el footer.
const App: FC = () => {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1, width: '100%', maxWidth: '1080px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default App
