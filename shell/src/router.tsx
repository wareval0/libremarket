import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import HomePage from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import NotFoundPage from './pages/NotFoundPage'

// El import de analytics se agrega en el ejercicio final:
// import { lazy } from 'react'
// const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductsPage /> },
      // { path: 'analytics', element: <AnalyticsPage /> }, // ejercicio final
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
