import type { FC } from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage: FC = () => {
  return (
    <section style={{ textAlign: 'center', padding: '3rem 1rem' }}>
      <p style={{ fontSize: '3rem', margin: 0, color: '#F39C12', fontWeight: 800 }}>404</p>
      <h2 style={{ color: '#1B4F72', marginTop: '0.5rem' }}>Página no encontrada</h2>
      <p style={{ color: '#7F8C8D' }}>La ruta que buscas no existe en LibreMarket.</p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '1rem',
          color: '#1B4F72',
          fontWeight: 600,
          borderBottom: '2px solid #F39C12',
        }}
      >
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage
