import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FinalQuiz from '../components/FinalQuiz'
import questionsData from '../data/questions.json'
import { useProgress } from '../hooks/useProgress'
import { sampleQuestions } from '../utils/shuffle'

const QUIZ_SIZE = 10

export default function Quiz() {
  const { update } = useProgress()
  const navigate = useNavigate()
  const [questions] = useState(() => sampleQuestions(questionsData, QUIZ_SIZE))

  const handleComplete = (answers) => {
    let score = 0
    const wrongConcepts = []
    for (const q of questions) {
      if (answers[q.id] === q.correctAnswer) {
        score += 1
      } else if (q.relatedConcept) {
        wrongConcepts.push(q.relatedConcept)
      }
    }

    update({
      quizCompleted: true,
      quizScore: score,
      quizAnswers: answers,
      quizQuestions: questions,
      wrongConcepts,
    })

    navigate('/results')
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded text-white"
            style={{ backgroundColor: '#23aaf2' }}
          >
            Módulo 4
          </span>
          <span className="text-xs text-slate-400">Evaluación final</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Evaluación final</h1>
        <div className="flex items-start gap-3 p-4 rounded-lg border border-amber-200 bg-amber-50 max-w-2xl">
          <span className="text-amber-600 text-lg shrink-0 mt-0.5" aria-hidden="true">⚠</span>
          <p className="text-sm text-amber-800">
            {QUIZ_SIZE} preguntas para medir tu comprensión. No podrás volver atrás
            una vez avances, así que piensa bien cada respuesta. No hay límite de tiempo.
          </p>
        </div>
      </div>

      <FinalQuiz questions={questions} onComplete={handleComplete} />
    </div>
  )
}
