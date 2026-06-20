import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import HomePage from '../src/pages/HomePage'

describe('HomePage', () => {
  it('renderiza el título LibreMarket', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'LibreMarket' })).toBeInTheDocument()
  })

  it('muestra el CTA que enlaza hacia la página de productos', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )
    const cta = screen.getByRole('link', { name: 'Ver productos' })
    expect(cta).toBeInTheDocument()
    expect(cta).toHaveAttribute('href', '/products')
  })
})
