import { Link, useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/learn': 'Aprendizaje',
  '/compare': 'Comparador',
  '/practice': 'Práctica',
  '/quiz': 'Evaluación',
  '/results': 'Resultados',
}

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const pageTitle = PAGE_TITLES[pathname]

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f8f9fa' }}>
      <header className="flex shrink-0 shadow-sm" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
        <Link
          to="/"
          className="flex items-center px-6 py-3.5 transition-opacity hover:opacity-90"
          style={{ backgroundColor: '#23aaf2' }}
        >
          <span className="text-white font-bold text-sm tracking-wide whitespace-nowrap">
            De Chatbots a Agentes Inteligentes
          </span>
        </Link>

        <div
          className="flex items-center px-5 py-3.5 flex-1 min-w-0"
          style={{ backgroundColor: '#555b62' }}
        >
          {pageTitle && (
            <span className="text-white text-sm font-medium truncate">{pageTitle}</span>
          )}
        </div>
      </header>

      <main className={isHome ? 'flex-1' : 'flex-1 max-w-4xl mx-auto w-full px-6 py-10'}>
        {children}
      </main>

      {!isHome && (
        <footer className="border-t border-slate-200 bg-white py-4 px-6">
          <div className="max-w-4xl mx-auto flex items-center justify-between text-xs text-slate-400">
            <span>De Chatbots a Agentes Inteligentes</span>
            <Link to="/" className="hover:text-slate-600 transition-colors">
              ← Volver al inicio
            </Link>
          </div>
        </footer>
      )}
    </div>
  )
}
