import { questions } from '../data/questions'
import { flashcards } from '../data/flashcards'

export default function Progress({ stats }) {
  const totalQ = Object.values(questions).flat().length
  const priorityQ = Object.values(questions).flat().filter(q => q.priority).length
  const totalFC = Object.values(flashcards).flat().length
  const priorityFC = Object.values(flashcards).flat().filter(c => c.priority).length

  const pct = stats.total > 0 ? Math.round((stats.score / stats.total) * 100) : 0

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your Progress</h2>

      {stats.total === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p className="text-xl mb-2">No quizzes taken yet.</p>
          <p>Start a quiz to track your progress!</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-center mb-4">
              <div className="text-5xl font-bold" style={{ color: pct >= 70 ? '#22c55e' : pct >= 50 ? '#eab308' : '#ef4444' }}>
                {pct}%
              </div>
              <div className="text-slate-400 mt-1">Overall Accuracy</div>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-500 rounded-full"
                style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between mt-3 text-sm text-slate-400">
              <span>{stats.score} correct</span>
              <span>{stats.total} answered</span>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 className="font-semibold mb-4 text-slate-300">Question Bank</h3>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-400">{totalQ}</div>
            <div className="text-sm text-slate-400">Total Questions</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-amber-400">{priorityQ}</div>
            <div className="text-sm text-slate-400">Priority Questions</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-400">{totalFC}</div>
            <div className="text-sm text-slate-400">Flashcards</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-400">{priorityFC}</div>
            <div className="text-sm text-slate-400">Priority Flashcards</div>
          </div>
        </div>
      </div>
    </div>
  )
}
