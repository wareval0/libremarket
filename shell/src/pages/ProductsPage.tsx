import { lazy } from 'react'
import { RemoteWrapper } from '../components/RemoteWrapper'

// Carga diferida del componente ProductList expuesto por el products-remote via
// Module Federation. Si el remote no esta disponible, RemoteWrapper muestra un
// mensaje de error amigable en lugar de romper la shell.
const ProductList = lazy(() => import('products-remote/ProductList'))

export function ProductsPage() {
  return (
    <RemoteWrapper remoteName="products-remote">
      <ProductList />
    </RemoteWrapper>
  )
}
