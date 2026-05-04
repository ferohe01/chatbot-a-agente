import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import conceptsData from '../data/concepts.json'
import { useProgress } from '../hooks/useProgress'

function getLevelInfo(percent) {
  if (percent >= 90)
    return {
      level: 'Experto',
      emoji: '🏆',
      message: 'Dominas las distinciones. Puedes explicarle estos conceptos a alguien más.',
      bg: '#dcfce7',
      text: '#15803d',
      border: '#bbf7d0',
    }
  if (percent >= 70)
    return {
      level: 'Sólido',
      emoji: '👍',
      message: 'Buena comprensión. Revisa los casos donde fallaste para afinar la frontera entre conceptos.',
      bg: '#dbeafe',
      text: '#1d4ed8',
      border: '#bfdbfe',
    }
  if (percent >= 50)
    return {
      level: 'En desarrollo',
      emoji: '📈',
      message: 'Entiendes lo general, pero las diferencias finas aún se mezclan. Repasa la matriz comparativa.',
      bg: '#fef9c3',
      text: '#a16207',
      border: '#fde68a',
    }
  return {
    level: 'Básico',
    emoji: '📚',
    message: 'Conviene volver a las definiciones y practicar con los casos antes de repetir la prueba.',
    bg: '#fef2f2',
    text: '#dc2626',
    border: '#fecaca',
  }
}

export default function Results() {
  const { progress, update } = useProgress()
  const navigate = useNavigate()

  if (!progress.quizCompleted || !progress.quizAnswers || !progress.quizQuestions) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4" aria-hidden="true">📋</div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Aún no hay resultados</h1>
        <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">
          Completa la evaluación final para ver tu desempeño aquí.
        </p>
        <Link
          to="/quiz"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-white rounded-lg font-semibold transition-all hover:opacity-90 active:scale-95 shadow-sm"
          style={{ backgroundColor: '#23aaf2' }}
        >
          Ir a la evaluación →
        </Link>
      </div>
    )
  }

  const score = progress.quizScore
  const quizQuestions = progress.quizQuestions
  const total = quizQuestions.length
  const percent = Math.round((score / total) * 100)
  const { level, emoji, message, bg, text, border } = getLevelInfo(percent)

  const wrongConceptIds = [...new Set(progress.wrongConcepts.filter(Boolean))]
  const wrongConcepts = wrongConceptIds
    .map((id) => conceptsData.find((c) => c.id === id))
    .filter(Boolean)

  const handleRetry = () => {
    update({
      quizCompleted: false,
      quizScore: null,
      quizAnswers: null,
      quizQuestions: null,
      wrongConcepts: [],
    })
    navigate('/quiz')
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">Resultados</h1>
        <p className="text-slate-500">Tu desempeño en la evaluación final.</p>
      </div>

      {/* Score card */}
      <div className="rounded-xl border bg-white p-8 mb-5 text-center shadow-sm" style={{ borderColor: border }}>
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl"
          style={{ backgroundColor: bg }}
          aria-hidden="true"
        >
          {emoji}
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Puntaje final</p>
        <p className="text-6xl font-black mb-1" style={{ color: '#23aaf2' }}>
          {score}
          <span className="text-2xl text-slate-300">/{total}</span>
        </p>
        <p className="text-slate-400 text-sm mb-5">{percent}% de respuestas correctas</p>

        <span
          className="inline-block px-4 py-1.5 rounded-full font-bold text-sm"
          style={{ backgroundColor: bg, color: text, border: `1px solid ${border}` }}
        >
          {level}
        </span>
        <p className="text-slate-600 mt-4 max-w-md mx-auto leading-relaxed text-sm">{message}</p>
      </div>

      {/* Concepts to review */}
      {wrongConcepts.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 mb-6">
          <h2 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
            <span aria-hidden="true">⚡</span>
            Conceptos a reforzar
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {wrongConcepts.map((c) => (
              <span
                key={c.id}
                className="px-3 py-1.5 bg-white border border-amber-200 rounded-full text-sm font-medium text-amber-900 flex items-center gap-1.5"
              >
                <span aria-hidden="true">{c.icon}</span> {c.name}
              </span>
            ))}
          </div>
          <Link
            to="/learn"
            className="text-sm font-medium underline hover:no-underline transition-all"
            style={{ color: '#92400e' }}
          >
            Volver al módulo de aprendizaje →
          </Link>
        </div>
      )}

      {/* Answer review */}
      <section className="mb-8">
        <h2 className="text-lg font-bold text-slate-900 mb-1">Revisión de respuestas</h2>
        <p className="text-sm text-slate-500 mb-5">
          Las respuestas incorrectas están expandidas por defecto. Haz clic para ver la retroalimentación.
        </p>
        <div className="space-y-2.5">
          {quizQuestions.map((q, idx) => (
            <QuestionReview
              key={q.id}
              question={q}
              index={idx}
              userAnswer={progress.quizAnswers[q.id]}
            />
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="flex gap-3 justify-center flex-wrap pt-6 border-t border-slate-200">
        <Link
          to="/"
          className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
        >
          Volver al inicio
        </Link>
        <button
          type="button"
          onClick={handleRetry}
          className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg font-semibold transition-all hover:opacity-90 active:scale-95 shadow-sm"
          style={{ backgroundColor: '#23aaf2' }}
        >
          Repetir evaluación
        </button>
      </div>
    </div>
  )
}

function QuestionReview({ question, index, userAnswer }) {
  const isCorrect = userAnswer === question.correctAnswer
  const [expanded, setExpanded] = useState(!isCorrect)

  const userOption = question.options.find((o) => o.id === userAnswer)
  const correctOption = question.options.find((o) => o.id === question.correctAnswer)
  const feedback = isCorrect ? question.feedback.correct : question.feedback.incorrect

  return (
    <div
      className="rounded-lg border bg-white overflow-hidden"
      style={{ borderColor: isCorrect ? '#bbf7d0' : '#f5c2cb' }}
    >
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="w-full p-4 flex items-start gap-3 text-left hover:bg-slate-50 transition-colors"
      >
        <span
          className="text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
          style={{ backgroundColor: isCorrect ? '#16a34a' : '#dc2626' }}
          aria-hidden="true"
        >
          {isCorrect ? '✓' : '✗'}
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-xs text-slate-400 mb-0.5">Pregunta {index + 1}</div>
          <p className="text-slate-800 font-medium text-sm leading-snug">{question.question}</p>
        </div>
        <span className="text-slate-400 text-sm shrink-0 mt-0.5">
          {expanded ? '▴' : '▾'}
        </span>
      </button>

      {expanded && (
        <div className="px-4 pb-4 text-sm space-y-2 border-t border-slate-100 pt-3">
          <div>
            <span className="text-slate-400">Tu respuesta: </span>
            <span
              className="font-medium"
              style={{ color: isCorrect ? '#15803d' : '#dc2626' }}
            >
              {userOption?.text ?? 'Sin respuesta'}
            </span>
          </div>
          {!isCorrect && (
            <div>
              <span className="text-slate-400">Respuesta correcta: </span>
              <span className="font-medium" style={{ color: '#15803d' }}>
                {correctOption?.text}
              </span>
            </div>
          )}
          <p className="pt-2 border-t border-slate-100 text-slate-600 leading-relaxed">{feedback}</p>
        </div>
      )}
    </div>
  )
}
