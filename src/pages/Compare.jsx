import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ComparisonTable from '../components/ComparisonTable'
import conceptsData from '../data/concepts.json'
import { useProgress } from '../hooks/useProgress'

export default function Compare() {
  const { update } = useProgress()

  useEffect(() => {
    update({ compareVisited: true })
  }, [update])

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded text-white"
            style={{ backgroundColor: '#23aaf2' }}
          >
            Módulo 2
          </span>
          <span className="text-xs text-slate-400">de 4</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Comparador</h1>
        <p className="text-slate-500 max-w-2xl leading-relaxed">
          Lee cada fila y observa cómo el mismo criterio cambia de una categoría
          a otra. Ahí están las fronteras que conviene retener.
        </p>
      </div>

      <ComparisonTable concepts={conceptsData} />

      <div className="mt-10 flex items-center justify-between pt-8 border-t border-slate-200">
        <Link to="/learn" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
          ← Volver al aprendizaje
        </Link>
        <Link
          to="/practice"
          className="flex items-center gap-2 px-5 py-2.5 text-white rounded font-semibold transition-all hover:opacity-90 active:scale-95 shadow-sm"
          style={{ backgroundColor: '#23aaf2' }}
        >
          Practicar con casos <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}
