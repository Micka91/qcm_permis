import type { Answer } from './Quiz'
import { CategoryBadge } from './CategoryBadge'

interface Props {
  answers: Answer[]
  onRestart: () => void
  onHome: () => void
}

export function Results({ answers, onRestart, onHome }: Props) {
  const total = answers.length
  const score = answers.filter((a) => a.correct).length
  const pct = total ? Math.round((score / total) * 100) : 0
  const mistakes = answers.filter((a) => !a.correct)

  const verdict =
    pct === 100 ? 'Sans faute, bravo !' : pct >= 80 ? 'Excellent travail' : pct >= 60 ? 'Pas mal, continue' : 'Encore un peu de révision'
  const ringColor = pct >= 80 ? '#34d399' : pct >= 60 ? '#fbbf24' : '#f87171'

  const r = 70
  const c = 2 * Math.PI * r

  return (
    <div className="animate-rise mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-12 sm:py-16">
      <div className="relative h-48 w-48">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
          <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
          <circle
            cx="80"
            cy="80"
            r={r}
            fill="none"
            stroke={ringColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c - (c * pct) / 100}
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl font-bold">
            {score}
            <span className="text-2xl text-white/40">/{total}</span>
          </span>
          <span className="mt-1 text-sm text-white/50">{pct}%</span>
        </div>
      </div>

      <h2 className="mt-8 font-display text-3xl font-bold sm:text-4xl">{verdict}</h2>
      <p className="mt-2 text-white/55">
        {mistakes.length === 0
          ? 'Aucune erreur sur cette série.'
          : `${mistakes.length} erreur${mistakes.length > 1 ? 's' : ''} à revoir ci-dessous.`}
      </p>

      <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
        <button
          onClick={onRestart}
          className="flex-1 rounded-2xl bg-white py-4 font-display text-lg font-semibold text-ink transition hover:bg-white/90 active:scale-[0.99]"
        >
          Nouvelle série
        </button>
        <button
          onClick={onHome}
          className="flex-1 rounded-2xl border border-white/15 bg-white/5 py-4 font-display text-lg font-semibold transition hover:bg-white/10"
        >
          Accueil
        </button>
      </div>

      {mistakes.length > 0 && (
        <div className="mt-12 w-full">
          <h3 className="mb-4 font-display text-lg font-semibold text-white/80">À revoir</h3>
          <div className="flex flex-col gap-3">
            {mistakes.map(({ question, selected }) => (
              <div key={question.key} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                <div className="flex flex-wrap items-center gap-2">
                  <CategoryBadge cat={question.cat} compact />
                  <span className="text-xs text-white/40">Fiche n° {question.nums.join(', ')}</span>
                </div>
                <p className="mt-3 font-medium">{question.q}</p>
                <p className="mt-3 flex gap-2 text-sm text-red-200/90">
                  <span className="shrink-0">✗</span>
                  <span className="line-through decoration-red-300/50">{question.options[selected]}</span>
                </p>
                <p className="mt-1.5 flex gap-2 text-sm text-emerald-200">
                  <span className="shrink-0">✓</span>
                  <span>{question.a}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
