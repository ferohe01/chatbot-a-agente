import { Link } from 'react-router-dom'
import { computePercent, useProgress } from '../hooks/useProgress'
import ProgressBar from '../components/ProgressBar'

const STEPS = [
  { to: '/learn', num: 1, label: 'Aprender', icon: '📖', desc: 'Definiciones y ejemplos' },
  { to: '/compare', num: 2, label: 'Comparar', icon: '📊', desc: 'Matriz comparativa' },
  { to: '/practice', num: 3, label: 'Practicar', icon: '🧩', desc: 'Casos reales' },
  { to: '/quiz', num: 4, label: 'Evaluar', icon: '✅', desc: '10 preguntas finales' },
]

const CONCEPTS = [
  { icon: '💬', label: 'Chatbot' },
  { icon: '🤝', label: 'Asistente inteligente' },
  { icon: '⚙️', label: 'Workflow con IA' },
  { icon: '🎯', label: 'Agente con autonomía' },
]

export default function Home() {
  const { progress, reset } = useProgress()
  const percent = computePercent(progress)
  const hasStarted = percent > 0 || progress.quizScore !== null

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* Hero: título a la izquierda, 4 conceptos a la derecha */}
      <section
        style={{
          background: 'linear-gradient(135deg, #23aaf2 0%, #1a8fd4 55%, #1270b0 100%)',
        }}
      >
        <div className="max-w-6xl mx-auto px-8 sm:px-12 py-16 sm:py-20 flex flex-col lg:flex-row items-start gap-12">

          {/* Izquierda: título + CTA */}
          <div className="flex-1 min-w-0">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
              Módulo 1 · IA generativa y agéntica
            </p>
            <h1
              className="text-white font-black leading-tight mb-4"
              style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
            >
              De Chatbots a<br />Agentes Inteligentes
            </h1>
            <p className="text-white/70 text-base max-w-md mb-8 leading-relaxed">
              Aprende a diferenciar los cuatro tipos de sistemas inteligentes y
              cuándo aplicar cada uno.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/learn"
                className="flex items-center gap-2 px-6 py-3 rounded font-bold text-sm transition-all hover:opacity-90 active:scale-95 shadow-lg"
                style={{ backgroundColor: '#ffffff', color: '#23aaf2' }}
              >
                Comenzar <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/quiz"
                className="flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm border border-white/40 text-white transition-all hover:bg-white/10"
              >
                Ir a la prueba
              </Link>
            </div>
          </div>

          {/* Derecha: 4 conceptos informativo */}
          <div className="shrink-0 w-full lg:w-56">
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-3">
              Los 4 conceptos
            </p>
            <ul className="space-y-3">
              {CONCEPTS.map((c) => (
                <li key={c.label} className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0"
                    style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
                    aria-hidden="true"
                  >
                    {c.icon}
                  </span>
                  <span className="text-white/85 text-sm font-medium">{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Contenido inferior: progreso + ruta */}
      <div className="bg-white">

        {/* Barra de progreso — solo si el usuario ha comenzado */}
        {hasStarted && (
          <div className="border-b border-slate-100">
            <div className="max-w-4xl mx-auto px-6 sm:px-10 py-6">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                Tu progreso
              </p>
              <div className="max-w-sm">
                <ProgressBar percent={percent} />
              </div>
              {progress.quizScore !== null && (
                <p className="text-sm text-slate-600 mt-3">
                  Último puntaje:{' '}
                  <strong className="text-slate-900">{progress.quizScore}/10</strong>
                  <span className="text-slate-300 mx-2">·</span>
                  <Link
                    to="/results"
                    className="underline hover:no-underline transition-all"
                    style={{ color: '#23aaf2' }}
                  >
                    Ver resultados →
                  </Link>
                </p>
              )}
              <button
                onClick={reset}
                className="text-xs text-slate-400 hover:text-slate-600 underline mt-2 transition-colors block"
              >
                Reiniciar progreso
              </button>
            </div>
          </div>
        )}

        {/* Ruta de aprendizaje */}
        <div className="max-w-4xl mx-auto px-6 sm:px-10 py-10">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
            Ruta de aprendizaje
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STEPS.map((step) => (
              <Link
                key={step.to}
                to={step.to}
                className="group flex flex-col gap-3 p-5 rounded-xl border border-slate-200 bg-white hover:shadow-md transition-all"
                style={{ borderColor: '#e2e8f0' }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#23aaf2' }}
                  >
                    {step.num}
                  </span>
                  <span className="text-lg">{step.icon}</span>
                </div>
                <div>
                  <div
                    className="font-bold text-slate-800 mb-0.5 text-sm transition-colors"
                    style={{ color: undefined }}
                  >
                    {step.label}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">{step.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
