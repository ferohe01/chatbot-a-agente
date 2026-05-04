import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'chatbot-agente:progress'

const defaultProgress = {
  learnVisited: false,
  compareVisited: false,
  practiceCompleted: false,
  quizCompleted: false,
  quizScore: null,
  quizAnswers: null,
  quizQuestions: null,
  wrongConcepts: [],
}

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress
    } catch {
      return defaultProgress
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // storage unavailable — progress becomes session-only
    }
  }, [progress])

  const update = useCallback((patch) => {
    setProgress((prev) => ({ ...prev, ...patch }))
  }, [])

  const reset = useCallback(() => {
    setProgress(defaultProgress)
  }, [])

  return (
    <ProgressContext.Provider value={{ progress, update, reset }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}

export function computePercent(progress) {
  const steps = ['learnVisited', 'compareVisited', 'practiceCompleted', 'quizCompleted']
  const done = steps.filter((k) => progress[k]).length
  return Math.round((done / steps.length) * 100)
}
