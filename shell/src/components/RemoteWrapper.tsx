import { Suspense, Component, type ReactNode } from 'react'

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

class RemoteErrorBoundary extends Component<
  { children: ReactNode; remoteName: string },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; remoteName: string }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '2rem',
            border: '1px solid #e74c3c',
            borderRadius: '8px',
            background: '#fdf2f2',
            color: '#c0392b',
            textAlign: 'center',
          }}
        >
          <h3>⚠️ Módulo no disponible</h3>
          <p>
            El módulo <strong>{this.props.remoteName}</strong> no está disponible en este
            momento.
          </p>
          <small style={{ color: '#7f8c8d' }}>
            Verifica que el servicio esté corriendo correctamente.
          </small>
        </div>
      )
    }
    return this.props.children
  }
}

interface RemoteWrapperProps {
  children: ReactNode
  remoteName: string
  fallback?: ReactNode
}

// HOC que envuelve imports de remotes con lazy loading (Suspense) + un
// ErrorBoundary que muestra un mensaje amigable si el remote no esta disponible
// (util cuando el contenedor del remote no esta corriendo).
export function RemoteWrapper({ children, remoteName, fallback }: RemoteWrapperProps) {
  return (
    <RemoteErrorBoundary remoteName={remoteName}>
      <Suspense
        fallback={
          fallback ?? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#7f8c8d' }}>
              Cargando {remoteName}...
            </div>
          )
        }
      >
        {children}
      </Suspense>
    </RemoteErrorBoundary>
  )
}
