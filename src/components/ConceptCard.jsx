const colorMap = {
  blue: {
    border: '#bfdbfe',
    headerBg: '#eff6ff',
    accent: '#1d4ed8',
    mark: '#3b82f6',
    badge: '#dbeafe',
  },
  green: {
    border: '#bbf7d0',
    headerBg: '#f0fdf4',
    accent: '#15803d',
    mark: '#22c55e',
    badge: '#dcfce7',
  },
  orange: {
    border: '#fed7aa',
    headerBg: '#fff7ed',
    accent: '#c2410c',
    mark: '#f97316',
    badge: '#ffedd5',
  },
  purple: {
    border: '#e9d5ff',
    headerBg: '#faf5ff',
    accent: '#7c3aed',
    mark: '#a855f7',
    badge: '#f3e8ff',
  },
}

export default function ConceptCard({ concept, isOpen, onToggle }) {
  const c = colorMap[concept.color] ?? colorMap.blue
  const contentId = `concept-panel-${concept.id}`

  return (
    <article
      className="rounded-xl bg-white overflow-hidden transition-shadow hover:shadow-md"
      style={{ border: `1px solid ${isOpen ? c.accent : c.border}`, boxShadow: isOpen ? `0 0 0 2px ${c.border}` : undefined }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors"
        style={{ backgroundColor: c.headerBg, borderBottom: isOpen ? `1px solid ${c.border}` : 'none' }}
      >
        <div className="flex items-center gap-3">
          <span
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
            style={{ backgroundColor: c.badge }}
            aria-hidden="true"
          >
            {concept.icon}
          </span>
          <div>
            <h3 className="text-base font-bold" style={{ color: c.accent }}>{concept.name}</h3>
            {!isOpen && (
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{concept.definition}</p>
            )}
          </div>
        </div>
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ml-3 transition-transform"
          style={{
            backgroundColor: c.badge,
            color: c.accent,
            transform: isOpen ? 'rotate(45deg)' : 'none',
          }}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {isOpen && (
        <div id={contentId} className="p-5 flex flex-col gap-5 text-sm">
          <p className="text-slate-700 leading-relaxed">{concept.definition}</p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-1.5">
                <span className="text-base" aria-hidden="true">✓</span>
                Qué lo caracteriza
              </h4>
              <ul className="space-y-2 text-slate-600">
                {concept.characteristics.map((x, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-0.5 shrink-0 font-bold" style={{ color: c.mark }} aria-hidden="true">·</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-1.5">
                <span className="text-base text-slate-400" aria-hidden="true">×</span>
                Qué no es
              </h4>
              <ul className="space-y-2 text-slate-600">
                {concept.notThat.map((x, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-0.5 shrink-0 text-slate-300 font-bold" aria-hidden="true">·</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-3 p-4 rounded-lg text-xs"
            style={{ backgroundColor: c.badge, border: `1px solid ${c.border}` }}
          >
            <div>
              <div className="uppercase text-slate-500 tracking-wide mb-1 font-medium">Autonomía</div>
              <div className="font-bold" style={{ color: c.accent }}>{concept.matrix.autonomy}</div>
            </div>
            <div>
              <div className="uppercase text-slate-500 tracking-wide mb-1 font-medium">Intervención humana</div>
              <div className="font-bold" style={{ color: c.accent }}>{concept.matrix.humanIntervention}</div>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <h4 className="font-semibold text-slate-700 mb-1 text-xs uppercase tracking-wide">Ejemplo real</h4>
              <p className="text-slate-600 italic leading-relaxed">«{concept.example}»</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <h4 className="font-semibold text-slate-700 mb-1 text-xs uppercase tracking-wide">Analogía</h4>
              <p className="text-slate-600 italic leading-relaxed">«{concept.analogy}»</p>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
