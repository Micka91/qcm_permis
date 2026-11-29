import { useState } from 'react'
import { Home } from './components/Home'
import { Quiz, type Answer } from './components/Quiz'
import { Results } from './components/Results'
import { buildSeries, type QuizQuestion } from './data/quiz'
import { loadHistory, saveSession, type SessionRecord } from './lib/storage'

type Phase = 'home' | 'quiz' | 'results'

export default function App() {
  const [phase, setPhase] = useState<Phase>('home')
  const [series, setSeries] = useState<QuizQuestion[]>([])
  const [answers, setAnswers] = useState<Answer[]>([])
  const [history, setHistory] = useState<SessionRecord[]>(() => loadHistory())
  const [run, setRun] = useState(0)

  const start = () => {
    setSeries(buildSeries())
    setAnswers([])
    setRun((r) => r + 1)
    setPhase('quiz')
    window.scrollTo({ top: 0 })
  }

  const finish = (a: Answer[]) => {
    setAnswers(a)
    setHistory(saveSession({ date: Date.now(), score: a.filter((x) => x.correct).length, total: a.length }))
    setPhase('results')
    window.scrollTo({ top: 0 })
  }

  return (
    <>
      <div className="aurora" />
      <div className="grid-overlay" />
      <main className="relative z-10 flex min-h-screen flex-col">
        {phase === 'home' && <Home history={history} onStart={start} />}
        {phase === 'quiz' && <Quiz key={run} series={series} onFinish={finish} onQuit={() => setPhase('home')} />}
        {phase === 'results' && <Results answers={answers} onRestart={start} onHome={() => setPhase('home')} />}
      </main>
    </>
  )
}
