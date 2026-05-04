import { useState } from 'react'

const TYPE_LABEL = {
  multiple_choice: 'Opción múltiple',
  true_false: 'Verdadero / Falso',
  case_study: 'Caso práctico',
}

export default function FinalQuiz({ questions, onComplete }) {
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({})

  const total = questions.length
  const current = questions[idx]
  const selected = answers[current.id] ?? null
  const answered = selected !== null
  const isLast = idx === total - 1

  const handleSelect = (optionId) => {
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }))
  }

  const handleNext = () => {
    if (isLast) {
      onComplete?.(answers)
    } else {
      setIdx(idx + 1)
    }
  }

  const progressPercent = Math.round(((idx + (answered ? 1 : 0)) / total) * 100)

  return (
    <div>
      {/* Progress header */}
      <div className="flex justify-between items-center text-sm text-slate-500 mb-2">
        <span>
          Pregunta <span className="font-semibold text-slate-800">{idx + 1}</span> de {total}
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

      {/* Question card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 mb-5 shadow-sm">
        <div
          className="text-xs uppercase tracking-widest font-bold mb-3 pb-3 border-b border-slate-100"
          style={{ color: '#23aaf2' }}
        >
          {TYPE_LABEL[current.type] ?? 'Pregunta'}
        </div>
        <p className="text-lg text-slate-800 leading-relaxed font-medium">{current.question}</p>
      </div>

      {/* Options */}
      <div
        className={`grid gap-3 mb-6 ${
          current.type === 'true_false' ? 'grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {current.options.map((opt) => {
          const isSelected = selected === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className="px-4 py-3.5 rounded-xl border-2 text-left transition-all hover:shadow-sm active:scale-[0.98]"
              style={{
                borderColor: isSelected ? '#23aaf2' : '#e2e8f0',
                backgroundColor: isSelected ? '#e8f6fe' : '#ffffff',
                boxShadow: isSelected ? '0 0 0 3px rgba(35,170,242,0.1)' : undefined,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all"
                  style={{
                    borderColor: isSelected ? '#23aaf2' : '#cbd5e1',
                    backgroundColor: isSelected ? '#23aaf2' : 'transparent',
                  }}
                >
                  {isSelected && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <span className="text-slate-800 text-sm leading-snug">{opt.text}</span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleNext}
          disabled={!answered}
          className="flex items-center gap-2 px-6 py-2.5 text-white rounded-lg font-semibold transition-all disabled:cursor-not-allowed active:scale-95"
          style={{
            backgroundColor: answered ? '#23aaf2' : '#cbd5e1',
          }}
          aria-disabled={!answered}
        >
          {isLast ? 'Ver resultados' : 'Siguiente'}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
