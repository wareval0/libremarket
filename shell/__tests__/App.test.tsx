import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import App from '../src/App'
import HomePage from '../src/pages/HomePage'
import NotFoundPage from '../src/pages/NotFoundPage'

// Construimos un router en memoria con el mismo layout que la app real.
// No importamos router.tsx para no arrastrar el import federado de products-remote,
// que no se resuelve bajo la config de test (sin el plugin de federation).
function renderApp(initialEntry: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <App />,
        children: [
          { index: true, element: <HomePage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  )
  return render(<RouterProvider router={router} />)
}

describe('App', () => {
  it('renderiza el layout sin crashear y muestra la home en la ruta raíz', () => {
    renderApp('/')
    // El nombre aparece en navbar, footer y el hero de la home.
    expect(screen.getAllByText('LibreMarket').length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { level: 1, name: 'LibreMarket' })).toBeInTheDocument()
  })

  it('enruta rutas desconocidas a la página 404', () => {
    renderApp('/ruta-inexistente')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
  })
})
