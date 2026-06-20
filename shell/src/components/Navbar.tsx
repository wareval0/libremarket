import type { FC } from 'react'
import { NavLink } from 'react-router-dom'

// Navegacion principal de la shell.
// El link a "Analytics" NO aparece todavia: se agrega en el ejercicio final del
// tutorial, cuando el estudiante integra el analytics-remote.

const linkStyle = ({ isActive }: { isActive: boolean }): React.CSSProperties => ({
  color: '#FFFFFF',
  padding: '0.35rem 0.75rem',
  borderRadius: '6px',
  fontWeight: 500,
  background: isActive ? 'rgba(243, 156, 18, 0.85)' : 'transparent',
})

const Navbar: FC = () => {
  return (
    <nav
      style={{
        background: '#1B4F72',
        color: '#FFFFFF',
        padding: '0.85rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
      }}
    >
      <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span
          aria-hidden="true"
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            background: '#F39C12',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1B4F72',
            fontWeight: 800,
          }}
        >
          L
        </span>
        <strong style={{ fontSize: '1.15rem' }}>LibreMarket</strong>
      </NavLink>

      <div style={{ display: 'flex', gap: '0.5rem', marginLeft: 'auto' }}>
        <NavLink to="/" end style={linkStyle}>
          Inicio
        </NavLink>
        <NavLink to="/products" style={linkStyle}>
          Productos
        </NavLink>
        {/* El link a Analytics se agrega en el ejercicio final:
        <NavLink to="/analytics" style={linkStyle}>
          Analytics
        </NavLink> */}
      </div>
    </nav>
  )
}

export default Navbar
