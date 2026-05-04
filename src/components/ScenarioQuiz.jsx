import { useState } from 'react'

const colorByColor = {
  blue: { accent: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' },
  green: { accent: '#15803d', bg: '#f0fdf4', border: '#bbf7d0' },
  orange: { accent: '#c2410c', bg: '#fff7ed', border: '#fed7aa' },
  purple: { accent: '#7c3aed', bg: '#faf5ff', border: '#e9d5ff' },
}

export default function ScenarioQuiz({ scenarios, concepts, onComplete }) {
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)

  const total = scenarios.length
  const current = scenarios[idx]
  const answered = selected !== null
  const isCorrect = answered && selected === current.correctAnswer
  const correctConcept = concepts.find((c) => c.id === current.correctAnswer)
  const isLast = idx === total - 1

  const handleSelect = (conceptId) => {
    if (answered) return
    setSelected(conceptId)
    if (conceptId === current.correctAnswer) {
      setCorrectCount((n) => n + 1)
    }
  }

  const handleNext = () => {
    if (isLast) {
      onComplete?.(correctCount)
    } else {
      setIdx(idx + 1)
      setSelected(null)
    }
  }

  const progressPercent = Math.round(((idx + (answered ? 1 : 0)) / total) * 100)

  return (
    <div>
      {/* Progress header */}
      <div className="flex justify-between items-center text-sm text-slate-500 mb-2">
        <span>
          Caso <span className="font-semibold text-slate-800">{idx + 1}</span> de {total}
        </span>
        <span className="font-semibold" style={{ color: progressPercent > 0 ? '#23aaf2' : undefined }}>
          {progressPercent}%
        </span>
      </div>
      <div
        className="h-1.5 bg-slate-200 rounded-full mb-8 overflow-hidden"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%`, backgroundColor: '#23aaf2' }}
        />
      </div>

      {/* Scenario card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 mb-5 shadow-sm">
        <div className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-3 pb-3 border-b border-slate-100">
          Clasifica este caso
        </div>
        <p className="text-lg text-slate-800 leading-relaxed font-medium">{current.statement}</p>
      </div>

      {/* Concept options */}
      <div className="grid sm:grid-cols-2 gap-3 mb-5">
        {concepts.map((c) => {
          const colors = colorByColor[c.color] ?? colorByColor.blue
          const isCorrectOption = c.id === current.correctAnswer
          const isSelectedOption = selected === c.id

          let style = {}
          let opacity = 1

          if (!answered) {
            style = {
              borderColor: '#e2e8f0',
              backgroundColor: '#ffffff',
            }
          } else if (isCorrectOption) {
            style = {
              borderColor: '#16a34a',
              backgroundColor: '#f0fdf4',
              boxShadow: '0 0 0 3px rgba(22,163,74,0.1)',
            }
          } else if (isSelectedOption) {
            style = {
              borderColor: '#dc2626',
              backgroundColor: '#fef2f2',
            }
          } else {
            style = { borderColor: '#e2e8f0', backgroundColor: '#f8fafc' }
            opacity = 0.45
          }

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelect(c.id)}
              disabled={answered}
              className="px-4 py-4 rounded-xl border-2 text-left transition-all disabled:cursor-default hover:shadow-sm active:scale-[0.98]"
              style={{ ...style, opacity }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0"
                  style={{ backgroundColor: colors.bg }}
                  aria-hidden="true"
                >
                  {c.icon}
                </span>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{c.name}</div>
                  {answered && isCorrectOption && (
                    <div className="text-xs text-green-700 font-medium mt-0.5">✓ Correcto</div>
                  )}
                  {answered && isSelectedOption && !isCorrectOption && (
                    <div className="text-xs text-red-600 font-medium mt-0.5">✗ Incorrecto</div>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Feedback */}
      {answered && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl p-4 mb-6 border"
          style={{
            backgroundColor: isCorrect ? '#f0fdf4' : '#fef2f2',
            borderColor: isCorrect ? '#bbf7d0' : '#fecaca',
          }}
        >
          <div className="font-semibold mb-1.5 flex items-center gap-2" style={{ color: isCorrect ? '#15803d' : '#dc2626' }}>
            <span aria-hidden="true">{isCorrect ? '✓' : '✗'}</span>
            {isCorrect
              ? 'Correcto'
              : `Incorrecto — la respuesta es: ${correctConcept?.name}`}
          </div>
          <p className="text-slate-700 text-sm leading-relaxed">{current.explanation}</p>
        </div>
      )}

      {answered && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 text-white rounded-lg font-semibold transition-all hover:opacity-90 active:scale-95 shadow-sm"
            style={{ backgroundColor: '#23aaf2' }}
          >
            {isLast ? 'Finalizar' : 'Siguiente'}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  )
}
