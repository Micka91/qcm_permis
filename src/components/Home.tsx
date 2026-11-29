import type { SessionRecord } from '../lib/storage'
import { pool, SERIES_LENGTH, totalFiches } from '../data/quiz'
import type { Category } from '../data/bank'
import { CategoryBadge } from './CategoryBadge'

const cats: Category[] = ['VI', 'VE', 'QSER', 'SECOURS']

export function Home({ history, onStart }: { history: SessionRecord[]; onStart: () => void }) {
  const best = history.length ? Math.max(...history.map((h) => Math.round((h.score / h.total) * 100))) : null
  const last = history[0]
  const countByCat = (c: Category) => pool.filter((q) => q.cat === c).length

  return (
    <div className="animate-rise mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-14 text-center sm:py-20">
      <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" />
        Épreuve pratique · Vérifications & premiers secours
      </span>

      <h1 className="font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl">
        Le <span className="text-gradient">QCM</span> du permis
      </h1>
      <p className="mt-5 max-w-xl text-base text-white/60 sm:text-lg">
        Les {totalFiches} fiches officielles en questions à choix multiple. Chaque série tire{' '}
        {SERIES_LENGTH} questions au hasard, 4 réponses possibles, une seule est la bonne.
      </p>

      <button
        onClick={onStart}
        className="group relative mt-10 inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-white px-8 py-4 font-display text-lg font-semibold text-ink shadow-[0_10px_40px_-10px] shadow-violet-500/60 transition hover:scale-[1.03] active:scale-[0.98]"
      >
        <span className="absolute inset-0 bg-gradient-to-r from-violet-300 via-cyan-200 to-emerald-200 opacity-0 transition group-hover:opacity-100" />
        <span className="relative">Lancer une série</span>
        <svg className="relative h-5 w-5 transition group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.64l-3.97-3.97a.75.75 0 1 1 1.06-1.06l5.25 5.25a.75.75 0 0 1 0 1.06l-5.25 5.25a.75.75 0 1 1-1.06-1.06l3.97-3.97H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
        </svg>
      </button>

      <div className="mt-14 grid w-full grid-cols-3 gap-3">
        <Stat label="Fiches" value={String(totalFiches)} />
        <Stat label="Meilleur score" value={best !== null ? `${best}%` : '—'} />
        <Stat label="Dernière série" value={last ? `${last.score}/${last.total}` : '—'} />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <div key={c} className="flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.03] py-1 pr-3 pl-1">
            <CategoryBadge cat={c} compact />
            <span className="text-xs text-white/50">{countByCat(c)} questions</span>
          </div>
        ))}
      </div>

      <p className="mt-12 text-xs text-white/35">
        Astuce : touches <Kbd>1</Kbd>–<Kbd>4</Kbd> pour choisir, <Kbd>Entrée</Kbd> pour valider.
      </p>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
      <div className="font-display text-2xl font-bold sm:text-3xl">{value}</div>
      <div className="mt-1 text-xs text-white/50">{label}</div>
    </div>
  )
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="mx-0.5 rounded-md border border-white/15 bg-white/5 px-1.5 py-0.5 font-sans text-[11px] text-white/70">
      {children}
    </kbd>
  )
}
