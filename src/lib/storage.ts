export interface SessionRecord {
  date: number
  score: number
  total: number
}

const KEY = 'qcm-permis:history'

export function loadHistory(): SessionRecord[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as SessionRecord[]) : []
  } catch {
    return []
  }
}

export function saveSession(rec: SessionRecord): SessionRecord[] {
  const next = [rec, ...loadHistory()].slice(0, 30)
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* stockage indisponible : on ignore */
  }
  return next
}
