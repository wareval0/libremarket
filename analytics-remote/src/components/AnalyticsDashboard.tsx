import type { FC } from 'react'

// Componente EXPUESTO via Module Federation: './AnalyticsDashboard'
// Se integra en la shell SOLO en el ejercicio final del tutorial.
// Datos mockeados (hardcodeados, sin backend real).

const ANALYTICS = {
  totalSales: 1847,
  revenue: 48750000,
  activeUsers: 342,
  conversionRate: 3.8,
  topCategory: 'Artesanías',
  monthlySales: [
    { month: 'Ene', sales: 120 },
    { month: 'Feb', sales: 145 },
    { month: 'Mar', sales: 162 },
    { month: 'Abr', sales: 198 },
    { month: 'May', sales: 210 },
    { month: 'Jun', sales: 187 },
  ],
}

const COP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

interface Metric {
  label: string
  value: string
}

const METRICS: Metric[] = [
  { label: 'Ventas totales', value: ANALYTICS.totalSales.toLocaleString('es-CO') },
  { label: 'Ingresos', value: COP.format(ANALYTICS.revenue) },
  { label: 'Usuarios activos', value: ANALYTICS.activeUsers.toLocaleString('es-CO') },
  { label: 'Conversión', value: `${ANALYTICS.conversionRate}%` },
  { label: 'Categoría top', value: ANALYTICS.topCategory },
]

const AnalyticsDashboard: FC = () => {
  const maxSales = Math.max(...ANALYTICS.monthlySales.map((m) => m.sales))

  return (
    <section>
      <header style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ margin: '0 0 0.25rem', color: '#1B4F72' }}>Panel de analytics</h2>
        <p style={{ margin: 0, color: '#7F8C8D' }}>
          Métricas de desempeño del marketplace (datos de demostración).
        </p>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        {METRICS.map((metric) => (
          <article
            key={metric.label}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E5E5E5',
              borderRadius: '10px',
              padding: '1.1rem',
            }}
          >
            <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', color: '#7F8C8D' }}>
              {metric.label}
            </p>
            <p style={{ margin: '0.35rem 0 0', fontSize: '1.5rem', fontWeight: 700, color: '#1B4F72' }}>
              {metric.value}
            </p>
          </article>
        ))}
      </div>

      <article
        style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', borderRadius: '10px', padding: '1.5rem' }}
      >
        <h3 style={{ margin: '0 0 1.25rem', color: '#1B4F72' }}>Ventas mensuales</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: '200px' }}>
          {ANALYTICS.monthlySales.map((m) => (
            <div
              key={m.month}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
            >
              <span style={{ fontSize: '0.8rem', color: '#7F8C8D' }}>{m.sales}</span>
              <div
                title={`${m.month}: ${m.sales} ventas`}
                style={{
                  width: '100%',
                  height: `${(m.sales / maxSales) * 100}%`,
                  background: 'linear-gradient(180deg, #F39C12 0%, #E67E22 100%)',
                  borderRadius: '6px 6px 0 0',
                  minHeight: '4px',
                }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1B4F72' }}>{m.month}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}

export default AnalyticsDashboard
