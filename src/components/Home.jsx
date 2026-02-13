import { useState } from 'react'
import { domains, questions } from '../data/questions'
import { flashcards } from '../data/flashcards'

const domainKeys = Object.keys(domains)

export default function Home({ onStartQuiz, onStartFlashcards, onNavigate, stats }) {
  const [showDomainSelect, setShowDomainSelect] = useState(null) // 'quiz' | 'priority-quiz' | 'flashcards' | 'priority-flashcards'

  const totalQ = Object.values(questions).flat().length
  const priorityQ = Object.values(questions).flat().filter(q => q.priority).length
  const totalFC = Object.values(flashcards).flat().length

  const handleDomainPick = (domain) => {
    if (showDomainSelect === 'quiz') onStartQuiz(domain, false)
    else if (showDomainSelect === 'priority-quiz') onStartQuiz(domain, true)
    else if (showDomainSelect === 'flashcards') onStartFlashcards(domain, false)
    else if (showDomainSelect === 'priority-flashcards') onStartFlashcards(domain, true)
    setShowDomainSelect(null)
  }

  if (showDomainSelect) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Select a Domain</h2>
        <div className="space-y-3">
          <button onClick={() => handleDomainPick('all')}
            className="w-full text-left p-4 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer font-medium">
            All Domains
          </button>
          {domainKeys.map(key => {
            const qs = questions[key] || []
            const fc = flashcards[key] || []
            const pq = qs.filter(q => q.priority).length
            return (
              <button key={key} onClick={() => handleDomainPick(key)}
                className="w-full text-left p-4 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer border border-slate-700">
                <div className="font-medium">{domains[key]}</div>
                <div className="text-sm text-slate-400 mt-1">
                  {qs.length} questions ({pq} priority) &middot; {fc.length} flashcards
                </div>
              </button>
            )
          })}
          <button onClick={() => setShowDomainSelect(null)}
            className="text-slate-400 hover:text-white transition-colors mt-4 cursor-pointer">
            &larr; Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Tableau Study Bot</h1>
        <p className="text-slate-400">Data Analyst Certification Prep</p>
        <div className="flex justify-center gap-6 mt-4 text-sm text-slate-500">
          <span>{totalQ} questions</span>
          <span>{totalFC} flashcards</span>
          <span>{priorityQ} priority items</span>
        </div>
        {stats.total > 0 && (
          <div className="mt-3 text-sm text-blue-400">
            Session: {stats.score}/{stats.total} ({Math.round((stats.score / stats.total) * 100)}%)
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MenuCard title="Take a Quiz" desc="Test all objectives across any domain"
          color="bg-blue-600 hover:bg-blue-500" onClick={() => setShowDomainSelect('quiz')} />

        <MenuCard title="Priority Quiz" desc="Focus on the 12 highlighted objectives"
          color="bg-amber-600 hover:bg-amber-500" onClick={() => setShowDomainSelect('priority-quiz')} />

        <MenuCard title="Flashcards" desc="Review terms and definitions"
          color="bg-emerald-600 hover:bg-emerald-500" onClick={() => setShowDomainSelect('flashcards')} />

        <MenuCard title="Priority Flashcards" desc="Review only priority terms"
          color="bg-orange-600 hover:bg-orange-500" onClick={() => setShowDomainSelect('priority-flashcards')} />

        <MenuCard title="Study Guide Overview" desc="Full certification objectives with priority markers"
          color="bg-purple-600 hover:bg-purple-500" onClick={() => onNavigate('studyguide')} />

        <MenuCard title="Priority Objectives" desc="The 12 topics you need to focus on"
          color="bg-rose-600 hover:bg-rose-500" onClick={() => onNavigate('priority')} />

        <MenuCard title="View Progress" desc="See your session stats"
          color="bg-cyan-600 hover:bg-cyan-500" onClick={() => onNavigate('progress')} />
      </div>
    </div>
  )
}

function MenuCard({ title, desc, color, onClick }) {
  return (
    <button onClick={onClick}
      className={`${color} p-5 rounded-xl text-left transition-colors cursor-pointer`}>
      <div className="font-semibold text-white text-lg">{title}</div>
      <div className="text-white/70 text-sm mt-1">{desc}</div>
    </button>
  )
}
