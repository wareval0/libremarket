import type { FC } from 'react'
import AnalyticsDashboard from './components/AnalyticsDashboard'

// App standalone: permite desarrollar y probar el microfrontend de analytics de
// forma aislada (`npm run dev` en el puerto 3002) sin levantar la shell.

const App: FC = () => {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', color: '#222' }}>
      <header
        style={{
          background: '#1B4F72',
          color: '#FFFFFF',
          padding: '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <strong style={{ fontSize: '1.1rem' }}>analytics-remote</strong>
        <span style={{ color: '#F39C12', fontSize: '0.85rem' }}>· modo standalone</span>
      </header>
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <AnalyticsDashboard />
      </main>
    </div>
  )
}

export default App
