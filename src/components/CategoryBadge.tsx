import type { Category } from '../data/bank'
import { categoryLabel, categoryShort } from '../data/quiz'

const styles: Record<Category, string> = {
  VI: 'bg-violet-500/15 text-violet-200 ring-violet-400/30',
  VE: 'bg-sky-500/15 text-sky-200 ring-sky-400/30',
  QSER: 'bg-amber-500/15 text-amber-200 ring-amber-400/30',
  SECOURS: 'bg-rose-500/15 text-rose-200 ring-rose-400/30',
}

export function CategoryBadge({ cat, compact = false }: { cat: Category; compact?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[cat]}`}
    >
      <span className="font-display tracking-wide">{categoryShort[cat]}</span>
      {!compact && <span className="font-normal opacity-80">· {categoryLabel[cat]}</span>}
    </span>
  )
}
