import { useState } from 'react'
import './index.css'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Flashcards from './components/Flashcards'
import StudyGuide from './components/StudyGuide'
import PriorityObjectives from './components/PriorityObjectives'
import Progress from './components/Progress'

function App() {
  const [page, setPage] = useState('home')
  const [quizMode, setQuizMode] = useState(null) // { domain, priorityOnly }
  const [flashcardMode, setFlashcardMode] = useState(null)
  const [stats, setStats] = useState({ score: 0, total: 0 })

  const startQuiz = (domain, priorityOnly) => {
    setQuizMode({ domain, priorityOnly })
    setPage('quiz')
  }

  const startFlashcards = (domain, priorityOnly) => {
    setFlashcardMode({ domain, priorityOnly })
    setPage('flashcards')
  }

  const finishQuiz = (correct, total) => {
    setStats(prev => ({ score: prev.score + correct, total: prev.total + total }))
    setPage('home')
  }

  const goHome = () => setPage('home')

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={goHome} className="text-lg font-bold text-white hover:text-blue-400 transition-colors cursor-pointer">
            Tableau Study Bot
          </button>
          {page !== 'home' && (
            <button onClick={goHome} className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">
              &larr; Back to Menu
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {page === 'home' && <Home onStartQuiz={startQuiz} onStartFlashcards={startFlashcards} onNavigate={setPage} stats={stats} />}
        {page === 'quiz' && quizMode && <Quiz domain={quizMode.domain} priorityOnly={quizMode.priorityOnly} onFinish={finishQuiz} />}
        {page === 'flashcards' && flashcardMode && <Flashcards domain={flashcardMode.domain} priorityOnly={flashcardMode.priorityOnly} onBack={goHome} />}
        {page === 'studyguide' && <StudyGuide />}
        {page === 'priority' && <PriorityObjectives />}
        {page === 'progress' && <Progress stats={stats} />}
      </main>
    </div>
  )
}

export default App
