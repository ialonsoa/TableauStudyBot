import { priorityObjectives } from '../data/questions'

export default function PriorityObjectives() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Priority Objectives</h2>
      <p className="text-slate-400 text-sm mb-8">
        These 12 topics were highlighted in your study guide. Focus on these first.
      </p>

      <div className="space-y-3">
        {priorityObjectives.map((obj, i) => (
          <div key={i} className="flex items-start gap-4 p-4 bg-slate-800 border border-amber-500/30 rounded-lg">
            <span className="text-amber-400 font-bold text-lg shrink-0 w-8 text-right">{i + 1}</span>
            <span className="text-slate-200">{obj}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
