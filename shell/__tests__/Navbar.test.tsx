import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Navbar from '../src/components/Navbar'

describe('Navbar', () => {
  it('muestra los links de Inicio y Productos', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Productos' })).toBeInTheDocument()
  })

  it('NO muestra el link de Analytics (pendiente del ejercicio final)', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    )
    expect(screen.queryByRole('link', { name: 'Analytics' })).not.toBeInTheDocument()
  })
})
