import type { FC } from 'react'

// Componente EXPUESTO via Module Federation: './ProductCard'
// La shell lo consume como `import ProductCard from 'products-remote/ProductCard'`.

export interface ProductCardProps {
  id: number
  name: string
  price: number
  category: string
  seller: string
  stock: number
}

const COP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

const ProductCard: FC<ProductCardProps> = ({ name, price, category, seller, stock }) => {
  const lowStock = stock <= 5
  return (
    <article
      style={{
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid #E5E5E5',
        borderRadius: '10px',
        overflow: 'hidden',
        background: '#FFFFFF',
        boxShadow: '0 1px 3px rgba(27, 79, 114, 0.08)',
      }}
    >
      {/* Placeholder de imagen: solo color, no usamos imagenes reales */}
      <div
        aria-hidden="true"
        style={{
          height: '140px',
          background: 'linear-gradient(135deg, #1B4F72 0%, #2E6DA4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F39C12',
          fontSize: '2.5rem',
          fontWeight: 700,
        }}
      >
        {name.charAt(0)}
      </div>

      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
        <span
          style={{
            alignSelf: 'flex-start',
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#1B4F72',
            background: '#F5F5F5',
            padding: '0.15rem 0.5rem',
            borderRadius: '4px',
          }}
        >
          {category}
        </span>

        <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#222' }}>{name}</h3>
        <p style={{ margin: 0, fontSize: '0.8rem', color: '#7F8C8D' }}>{seller}</p>

        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            paddingTop: '0.6rem',
          }}
        >
          <strong style={{ fontSize: '1.15rem', color: '#1B4F72' }}>{COP.format(price)}</strong>
          <span style={{ fontSize: '0.75rem', color: lowStock ? '#C0392B' : '#27AE60' }}>
            {lowStock ? `¡Solo ${stock}!` : `${stock} disponibles`}
          </span>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
