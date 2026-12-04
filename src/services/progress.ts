const STORAGE_KEY = 'psychosynthesis.progress.v1'

export interface KeptPromise {
  date: string
  text: string
  kept: boolean
}

export interface Progress {
  completed: string[]
  reviewDates: string[]
  promises: KeptPromise[]
}

const EMPTY: Progress = { completed: [], reviewDates: [], promises: [] }

export function today(): string {
  return new Date().toISOString().slice(0, 10)
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    return { ...EMPTY, ...JSON.parse(raw) }
  } catch {
    return EMPTY
  }
}

export function saveProgress(progress: Progress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

// Consecutive days with at least one kept promise, ending today or yesterday.
export function keptPromiseStreak(promises: KeptPromise[]): number {
  const keptDates = new Set(promises.filter((p) => p.kept).map((p) => p.date))
  if (keptDates.size === 0) return 0

  const day = 24 * 60 * 60 * 1000
  const start = keptDates.has(today())
    ? new Date(today())
    : new Date(Date.now() - day)

  let streak = 0
  for (let d = new Date(start); keptDates.has(d.toISOString().slice(0, 10)); d = new Date(d.getTime() - day)) {
    streak++
  }
  return streak
}
