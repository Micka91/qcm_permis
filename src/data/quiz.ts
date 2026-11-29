import { bank, fiches, type BankKey, type Category } from './bank'

export interface PoolQuestion {
  key: BankKey
  cat: Category
  exam?: string
  q: string
  a: string
  d: readonly string[]
  note?: string
  /** Numéros de fiches où cette question apparaît */
  nums: number[]
}

export interface QuizQuestion extends PoolQuestion {
  options: string[]
  correctIndex: number
}

export const SERIES_LENGTH = 20

/** Pool de questions uniques, chacune rattachée aux fiches où elle apparaît. */
export const pool: PoolQuestion[] = (() => {
  const map = new Map<BankKey, number[]>()
  for (const f of fiches) {
    for (const key of [f.check, f.qser, f.secours]) {
      const list = map.get(key) ?? []
      list.push(...f.nums)
      map.set(key, list)
    }
  }
  return [...map.entries()].map(([key, nums]) => ({
    key,
    ...bank[key],
    nums: [...new Set(nums)].sort((x, y) => x - y),
  }))
})()

export const totalFiches = new Set(fiches.flatMap((f) => f.nums)).size

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Tire une nouvelle série de questions aléatoires avec options mélangées. */
export function buildSeries(length = SERIES_LENGTH): QuizQuestion[] {
  return shuffle(pool)
    .slice(0, length)
    .map((q) => {
      const options = shuffle([q.a, ...q.d])
      return { ...q, options, correctIndex: options.indexOf(q.a) }
    })
}

export const categoryLabel: Record<Category, string> = {
  VI: 'Vérification intérieure',
  VE: 'Vérification extérieure',
  QSER: 'Sécurité routière',
  SECOURS: 'Premiers secours',
}

export const categoryShort: Record<Category, string> = {
  VI: 'VI',
  VE: 'VE',
  QSER: 'QSER',
  SECOURS: '1er S',
}
