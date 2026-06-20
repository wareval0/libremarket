import type { FC } from 'react'

const Footer: FC = () => {
  return (
    <footer
      style={{
        marginTop: 'auto',
        background: '#1B4F72',
        color: '#FFFFFF',
        padding: '1.25rem 1.5rem',
        fontSize: '0.85rem',
        textAlign: 'center',
      }}
    >
      <p style={{ margin: 0 }}>
        LibreMarket · Marketplace de productos artesanales colombianos
      </p>
      <p style={{ margin: '0.25rem 0 0', color: '#F39C12' }}>
        Tutorial Cloud MISW4104 — Universidad de los Andes
      </p>
    </footer>
  )
}

export default Footer
