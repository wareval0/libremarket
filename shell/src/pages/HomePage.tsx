import type { FC } from 'react'
import { Link } from 'react-router-dom'

const HomePage: FC = () => {
  return (
    <section>
      <div
        style={{
          background: 'linear-gradient(135deg, #1B4F72 0%, #2E6DA4 100%)',
          color: '#FFFFFF',
          borderRadius: '12px',
          padding: '3rem 2rem',
          textAlign: 'center',
        }}
      >
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '2.5rem' }}>LibreMarket</h1>
        <p style={{ margin: '0 auto 1.5rem', maxWidth: '560px', fontSize: '1.1rem', color: '#EAF2F8' }}>
          El marketplace de productos artesanales colombianos. Descubre tejidos, café de
          origen, joyería y más, directo de sus creadores.
        </p>
        <Link
          to="/products"
          style={{
            display: 'inline-block',
            background: '#F39C12',
            color: '#1B4F72',
            fontWeight: 700,
            padding: '0.75rem 1.75rem',
            borderRadius: '8px',
          }}
        >
          Ver productos
        </Link>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginTop: '2rem',
        }}
      >
        {[
          { title: 'Artesanías auténticas', text: 'Productos hechos a mano por comunidades de todo el país.' },
          { title: 'Vendedores verificados', text: 'Apoya directamente a fincas, cooperativas y maestros artesanos.' },
          { title: 'Arquitectura microfrontend', text: 'Catálogo y analytics como módulos federados independientes.' },
        ].map((card) => (
          <article
            key={card.title}
            style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '10px', padding: '1.25rem' }}
          >
            <h3 style={{ margin: '0 0 0.5rem', color: '#1B4F72' }}>{card.title}</h3>
            <p style={{ margin: 0, color: '#7F8C8D' }}>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default HomePage
