import { useState, useMemo } from 'react'
import { flashcards } from '../data/flashcards'
import { domains } from '../data/questions'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Flashcards({ domain, priorityOnly, onBack }) {
  const cards = useMemo(() => {
    let c = domain === 'all'
      ? Object.values(flashcards).flat()
      : flashcards[domain] || []
    if (priorityOnly) c = c.filter(card => card.priority)
    return shuffle(c)
  }, [domain, priorityOnly])

  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)

  if (cards.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-slate-400">No flashcards available for this selection.</p>
      </div>
    )
  }

  const card = cards[current]
  const isLast = current >= cards.length - 1

  const handleNext = () => {
    if (isLast) {
      onBack()
    } else {
      setCurrent(prev => prev + 1)
      setFlipped(false)
    }
  }

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(prev => prev - 1)
      setFlipped(false)
    }
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-sm text-slate-400">{current + 1} / {cards.length}</span>
        <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${((current + 1) / cards.length) * 100}%` }} />
        </div>
        {priorityOnly && (
          <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded-full font-medium">PRIORITY</span>
        )}
      </div>

      {/* Card */}
      <div onClick={() => setFlipped(!flipped)}
        className="min-h-[250px] bg-slate-800 border border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-slate-500 transition-colors select-none">
        {!flipped ? (
          <>
            {card.priority && (
              <span className="text-xs px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded-full font-medium mb-4">PRIORITY</span>
            )}
            <div className="text-2xl font-bold text-white text-center">{card.term}</div>
            <div className="text-slate-500 text-sm mt-4">Tap to reveal definition</div>
          </>
        ) : (
          <>
            <div className="text-sm text-slate-500 mb-3">{card.term}</div>
            <div className="text-lg text-slate-200 text-center leading-relaxed">{card.def}</div>
            <div className="text-slate-500 text-sm mt-4">Tap to hide</div>
          </>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-6">
        <button onClick={handlePrev} disabled={current === 0}
          className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg font-medium transition-colors cursor-pointer border border-slate-700">
          Previous
        </button>
        <button onClick={handleNext}
          className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-medium transition-colors cursor-pointer">
          {isLast ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  )
}
