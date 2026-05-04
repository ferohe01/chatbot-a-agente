import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ConceptCard from '../components/ConceptCard'
import conceptsData from '../data/concepts.json'
import { useProgress } from '../hooks/useProgress'

export default function Learn() {
  const { update } = useProgress()
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    update({ learnVisited: true })
  }, [update])

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded text-white"
            style={{ backgroundColor: '#23aaf2' }}
          >
            Módulo 1
          </span>
          <span className="text-xs text-slate-400">de 4</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Módulo de aprendizaje</h1>
        <p className="text-slate-500 max-w-2xl leading-relaxed">
          Haz clic en cada concepto para ver su definición, ejemplo y analogía.
          Abre uno a la vez para enfocarte y distinguir mejor entre ellos.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {conceptsData.map((c) => (
          <ConceptCard
            key={c.id}
            concept={c}
            isOpen={openId === c.id}
            onToggle={() => handleToggle(c.id)}
          />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between pt-8 border-t border-slate-200">
        <p className="text-sm text-slate-500">
          Cuando termines, avanza al comparador.
        </p>
        <Link
          to="/compare"
          className="flex items-center gap-2 px-5 py-2.5 text-white rounded font-semibold transition-all hover:opacity-90 active:scale-95 shadow-sm"
          style={{ backgroundColor: '#23aaf2' }}
        >
          Ir al comparador <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}
