import { domains, studyGuide } from '../data/questions'

export default function StudyGuide() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Study Guide Overview</h2>
      <p className="text-slate-400 text-sm mb-8">
        Full certification exam objectives. Items marked <span className="text-amber-400 font-medium">PRIORITY</span> are highlighted for focused study.
      </p>

      {Object.entries(studyGuide).map(([domainKey, sections]) => (
        <div key={domainKey} className="mb-8">
          <h3 className="text-lg font-bold text-blue-400 mb-4 pb-2 border-b border-slate-700">
            {domains[domainKey]}
          </h3>
          {Object.entries(sections).map(([sectionName, objectives]) => (
            <div key={sectionName} className="mb-4 ml-2">
              <h4 className="font-medium text-slate-300 mb-2">{sectionName}</h4>
              <ul className="space-y-1 ml-4">
                {objectives.map((obj) => (
                  <li key={obj.code} className={`text-sm flex items-start gap-2 ${obj.priority ? 'text-amber-300' : 'text-slate-400'}`}>
                    <span className="font-mono text-xs mt-0.5 shrink-0">{obj.code}</span>
                    <span>{obj.desc}</span>
                    {obj.priority && (
                      <span className="text-xs px-1.5 py-0.5 bg-amber-500/20 text-amber-400 rounded font-medium shrink-0">PRIORITY</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
