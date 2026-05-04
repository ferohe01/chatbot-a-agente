import { Fragment } from 'react'

const criteria = [
  { key: 'autonomy', label: 'Autonomía' },
  { key: 'toolUse', label: 'Uso de herramientas' },
  { key: 'planning', label: 'Planificación' },
  { key: 'humanIntervention', label: 'Intervención humana' },
  { key: 'taskExecution', label: 'Ejecutar tareas' },
  { key: 'memory', label: 'Memoria / estado' },
]

const accentByColor = {
  blue: '#1d4ed8',
  green: '#15803d',
  orange: '#c2410c',
  purple: '#7c3aed',
}

const bgByColor = {
  blue: '#eff6ff',
  green: '#f0fdf4',
  orange: '#fff7ed',
  purple: '#faf5ff',
}

export default function ComparisonTable({ concepts }) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr style={{ backgroundColor: '#23aaf2' }}>
              <th className="text-left font-semibold text-white/80 p-4 w-44">
                Criterio
              </th>
              {concepts.map((c) => (
                <th key={c.id} className="text-left font-semibold p-4">
                  <div
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                    style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
                  >
                    <span
                      className="w-7 h-7 rounded-md flex items-center justify-center text-base"
                      style={{ backgroundColor: bgByColor[c.color] }}
                      aria-hidden="true"
                    >
                      {c.icon}
                    </span>
                    <span className="text-white text-sm">{c.name}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map((crit, idx) => (
              <tr key={crit.key} className={idx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}>
                <td className="p-4 font-semibold text-slate-700 border-b border-slate-100 align-top text-xs uppercase tracking-wide">
                  {crit.label}
                </td>
                {concepts.map((c) => (
                  <td
                    key={c.id}
                    className="p-4 text-slate-600 border-b border-slate-100 align-top leading-relaxed"
                  >
                    {c.matrix[crit.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {concepts.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border bg-white overflow-hidden shadow-sm"
            style={{ borderColor: '#e2e8f0' }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3"
              style={{ backgroundColor: accentByColor[c.color] ?? '#334155' }}
            >
              <span
                className="w-8 h-8 rounded-md flex items-center justify-center text-base"
                style={{ backgroundColor: bgByColor[c.color] }}
                aria-hidden="true"
              >
                {c.icon}
              </span>
              <h3 className="font-bold text-white">{c.name}</h3>
            </div>
            <dl className="divide-y divide-slate-100">
              {criteria.map((crit) => (
                <div key={crit.key} className="grid grid-cols-2 gap-2 px-4 py-3 text-sm">
                  <dt className="text-slate-500 font-medium text-xs uppercase tracking-wide">{crit.label}</dt>
                  <dd className="text-slate-800 leading-snug">{c.matrix[crit.key]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  )
}
