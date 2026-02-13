import { useState, useMemo } from 'react'
import { questions, domains } from '../data/questions'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Quiz({ domain, priorityOnly, onFinish }) {
  const quizQuestions = useMemo(() => {
    let qs = domain === 'all'
      ? Object.values(questions).flat()
      : questions[domain] || []
    if (priorityOnly) qs = qs.filter(q => q.priority)
    return shuffle(qs)
  }, [domain, priorityOnly])

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [correct, setCorrect] = useState(0)
  const [finished, setFinished] = useState(false)

  if (quizQuestions.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-slate-400">No questions available for this selection.</p>
      </div>
    )
  }

  if (finished) {
    const pct = Math.round((correct / quizQuestions.length) * 100)
    return (
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
        <div className="text-6xl font-bold mb-4" style={{ color: pct >= 70 ? '#22c55e' : pct >= 50 ? '#eab308' : '#ef4444' }}>
          {pct}%
        </div>
        <p className="text-xl text-slate-300 mb-2">{correct} / {quizQuestions.length} correct</p>
        <p className="text-slate-400 mb-8">
          {pct >= 90 ? "Excellent! You're mastering this material!" :
           pct >= 70 ? "Good job! Keep studying!" :
           pct >= 50 ? "Not bad, but review the material again." :
           "Keep practicing! Review the concepts and try again."}
        </p>
        <button onClick={() => onFinish(correct, quizQuestions.length)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors cursor-pointer">
          Back to Menu
        </button>
      </div>
    )
  }

  const q = quizQuestions[current]
  const isCorrect = selected === q.correct

  const handleSelect = (idx) => {
    if (showAnswer) return
    setSelected(idx)
    setShowAnswer(true)
    if (idx === q.correct) setCorrect(prev => prev + 1)
  }

  const handleNext = () => {
    if (current + 1 >= quizQuestions.length) {
      setFinished(true)
    } else {
      setCurrent(prev => prev + 1)
      setSelected(null)
      setShowAnswer(false)
    }
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm text-slate-400">
          {current + 1} / {quizQuestions.length}
        </span>
        <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 transition-all duration-300 rounded-full"
            style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }} />
        </div>
        {q.priority && (
          <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded-full font-medium">PRIORITY</span>
        )}
      </div>

      {/* Question */}
      <div className="mb-2 text-xs text-slate-500 font-mono">Objective {q.objective}</div>
      <h2 className="text-xl font-semibold text-white mb-6">{q.q}</h2>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {q.options.map((opt, idx) => {
          let bg = 'bg-slate-800 hover:bg-slate-700 border-slate-700'
          if (showAnswer) {
            if (idx === q.correct) bg = 'bg-emerald-900/50 border-emerald-500'
            else if (idx === selected && !isCorrect) bg = 'bg-red-900/50 border-red-500'
            else bg = 'bg-slate-800/50 border-slate-700 opacity-50'
          }
          return (
            <button key={idx} onClick={() => handleSelect(idx)}
              className={`w-full text-left p-4 rounded-lg border transition-all cursor-pointer ${bg}`}
              disabled={showAnswer}>
              <span className="text-slate-400 mr-3 font-mono text-sm">{idx + 1}.</span>
              {opt}
            </button>
          )
        })}
      </div>

      {/* Answer explanation */}
      {showAnswer && (
        <div className={`p-4 rounded-lg mb-6 ${isCorrect ? 'bg-emerald-900/30 border border-emerald-700' : 'bg-red-900/30 border border-red-700'}`}>
          <div className="font-semibold mb-1">
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </div>
          <p className="text-sm text-slate-300">{q.a}</p>
        </div>
      )}

      {showAnswer && (
        <button onClick={handleNext}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors cursor-pointer">
          {current + 1 >= quizQuestions.length ? 'See Results' : 'Next Question'}
        </button>
      )}
    </div>
  )
}
