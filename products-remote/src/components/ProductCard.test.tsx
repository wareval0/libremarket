import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ProductCard from './ProductCard'

describe('ProductCard', () => {
  const baseProps = {
    id: 1,
    name: 'Mochila wayuu',
    price: 280000,
    category: 'Artesanías',
    seller: 'Artesanas de La Guajira',
    stock: 12,
  }

  it('renderiza nombre, categoría y vendedor', () => {
    render(<ProductCard {...baseProps} />)
    expect(screen.getByRole('heading', { name: 'Mochila wayuu' })).toBeInTheDocument()
    expect(screen.getByText('Artesanías')).toBeInTheDocument()
    expect(screen.getByText('Artesanas de La Guajira')).toBeInTheDocument()
  })

  it('formatea el precio en pesos colombianos', () => {
    render(<ProductCard {...baseProps} />)
    // Intl produce un espacio no separable entre el simbolo y el numero.
    expect(screen.getByText(/280\.000/)).toBeInTheDocument()
  })

  it('marca stock bajo cuando hay 5 o menos unidades', () => {
    render(<ProductCard {...baseProps} stock={3} />)
    expect(screen.getByText('¡Solo 3!')).toBeInTheDocument()
  })

  it('muestra disponibilidad normal cuando hay stock suficiente', () => {
    render(<ProductCard {...baseProps} stock={12} />)
    expect(screen.getByText('12 disponibles')).toBeInTheDocument()
  })
})
