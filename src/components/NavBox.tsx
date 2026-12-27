import { useState } from 'react'
import { Link } from 'react-router-dom'

interface NavBoxProps {
  title: string
  groups: { label: string; links: { label: string; to: string }[] }[]
}

export default function NavBox({ title, groups }: NavBoxProps) {
  const [open, setOpen] = useState(true)
  return (
    <div className="mt-6 overflow-hidden rounded border border-line bg-surface">
      <button
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between bg-infobox-header px-3.5 py-2 text-sm font-bold text-sidebar-strong"
      >
        {title}
        <span className="text-xs opacity-70">{open ? '▼' : '▶'}</span>
      </button>
      {open && (
        <div className="p-3">
          {groups.map(g => (
            <div key={g.label} className="mb-2 last:mb-0">
              <div className="mb-1 text-[0.7rem] font-bold uppercase tracking-wide text-accent-dark">
                {g.label}
              </div>
              <div className="flex flex-wrap gap-1">
                {g.links.map(l => (
                  <Link key={l.label} to={l.to}
                    className="rounded border border-line bg-table-alt px-2.5 py-1 text-xs text-secondary transition-colors hover:border-accent hover:bg-surface hover:underline">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
