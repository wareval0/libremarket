// Declaraciones de tipos para módulos federados.
// Necesarias para que TypeScript no arroje error en imports como:
//   import ProductList from 'products-remote/ProductList'

declare module 'products-remote/ProductList' {
  import { FC } from 'react'
  const ProductList: FC
  export default ProductList
}

declare module 'products-remote/ProductCard' {
  import { FC } from 'react'
  interface ProductCardProps {
    id: number
    name: string
    price: number
    category: string
    seller: string
    stock: number
  }
  const ProductCard: FC<ProductCardProps>
  export default ProductCard
}

declare module 'analytics-remote/AnalyticsDashboard' {
  import { FC } from 'react'
  const AnalyticsDashboard: FC
  export default AnalyticsDashboard
}
