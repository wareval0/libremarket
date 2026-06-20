import type { FC } from 'react'
import ProductCard, { type ProductCardProps } from '../components/ProductCard'

// Componente EXPUESTO via Module Federation: './ProductList'
// Datos mockeados (hardcodeados, sin backend real).

const PRODUCTS: ProductCardProps[] = [
  { id: 1, name: 'Mochila wayuu', price: 280000, category: 'Artesanías', seller: 'Artesanas de La Guajira', stock: 12 },
  { id: 2, name: 'Café de origen Huila', price: 45000, category: 'Alimentos', seller: 'Finca La Esperanza', stock: 50 },
  { id: 3, name: 'Sombrero vueltiao', price: 185000, category: 'Artesanías', seller: 'Maestros del Zenú', stock: 8 },
  { id: 4, name: 'Chocolate de mesa', price: 22000, category: 'Alimentos', seller: 'Chocolates Cali', stock: 100 },
  { id: 5, name: 'Hamaca de algodón', price: 320000, category: 'Hogar', seller: 'Tejidos del Atlántico', stock: 5 },
  { id: 6, name: 'Esmeralda tallada', price: 950000, category: 'Joyería', seller: 'Minas de Boyacá', stock: 3 },
]

// Color de marca configurable en build-time (demo de deploy independiente, Paso 6).
// Por defecto usa el azul de los Andes; el Dockerfile/compose puede sobreescribirlo
// con la build-arg VITE_BRAND_COLOR sin tocar el código.
const BRAND_COLOR = import.meta.env.VITE_BRAND_COLOR ?? '#1B4F72'

const ProductList: FC = () => {
  return (
    <section>
      <header style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.25rem', color: BRAND_COLOR }}>Catálogo de productos</h2>
        <p style={{ margin: 0, color: '#7F8C8D' }}>
          {PRODUCTS.length} productos artesanales de vendedores colombianos.
        </p>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  )
}

export default ProductList
