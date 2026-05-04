import { useState } from 'react'
import { Link } from 'react-router-dom'
import ScenarioQuiz from '../components/ScenarioQuiz'
import conceptsData from '../data/concepts.json'
import scenariosData from '../data/scenarios.json'
import { useProgress } from '../hooks/useProgress'
import { sampleN } from '../utils/shuffle'

const PRACTICE_SIZE = 8

export default function Practice() {
  const { update } = useProgress()
  const [scenarios, setScenarios] = useState(() => sampleN(scenariosData, PRACTICE_SIZE))
  const [finalScore, setFinalScore] = useState(null)

  const handleComplete = (score) => {
    setFinalScore(score)
    update({ practiceCompleted: true })
  }

  const handleRestart = () => {
    setFinalScore(null)
    setScenarios(sampleN(scenariosData, PRACTICE_SIZE))
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded text-white"
            style={{ backgroundColor: '#23aaf2' }}
          >
            Módulo 3
          </span>
          <span className="text-xs text-slate-400">de 4</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Práctica con casos</h1>
        <p className="text-slate-500 max-w-2xl leading-relaxed">
          Clasifica cada situación eligiendo la categoría correcta. Recibirás
          retroalimentación inmediata en cada caso.
        </p>
      </div>

      {finalScore === null ? (
        <>
          <ScenarioQuiz
            scenarios={scenarios}
            concepts={conceptsData}
            onComplete={handleComplete}
          />
          <div className="mt-6 flex justify-end">
            <Link
              to="/quiz"
              className="flex items-center gap-2 px-4 py-2.5 text-white rounded-lg font-semibold text-sm transition-all hover:opacity-90 active:scale-95 shadow-sm"
              style={{ backgroundColor: '#23aaf2' }}
            >
              Ir a la evaluación <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      ) : (
        <PracticeSummary
          score={finalScore}
          total={scenarios.length}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}

function PracticeSummary({ score, total, onRestart }) {
  const percent = Math.round((score / total) * 100)
  const isGreat = percent >= 80
  const isOk = percent >= 50

  const message = isGreat
    ? 'Excelente. Estás listo para la evaluación final.'
    : isOk
    ? 'Buen intento. Revisa los conceptos donde fallaste antes de la evaluación.'
    : 'Repasa los conceptos y la matriz comparativa; la práctica se vuelve más clara con las definiciones frescas.'

  const scoreColor = isGreat ? '#15803d' : isOk ? '#a16207' : '#dc2626'

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm">
      <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: isGreat ? '#dcfce7' : isOk ? '#fef9c3' : '#fdf2f4' }}>
        <span className="text-2xl">{isGreat ? '🏆' : isOk ? '👍' : '📚'}</span>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-1">Práctica completada</h2>
      <p className="text-slate-500 mb-4">
        Acertaste <strong className="text-slate-900">{score}</strong> de {total} casos
      </p>
      <p className="text-5xl font-black mb-2" style={{ color: scoreColor }}>
        {percent}%
      </p>
      <p className="text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">{message}</p>

      <div className="flex gap-3 justify-center flex-wrap">
        <button
          type="button"
          onClick={onRestart}
          className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
        >
          Practicar con nuevos casos
        </button>
        <Link
          to="/quiz"
          className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg font-semibold transition-all hover:opacity-90 active:scale-95 shadow-sm"
          style={{ backgroundColor: '#23aaf2' }}
        >
          Ir a la evaluación <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}
