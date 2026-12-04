import { useCallback, useState } from 'react'
import { loadProgress, saveProgress, today, type Progress } from '../services/progress'

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(loadProgress)

  const update = useCallback((change: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = change(prev)
      saveProgress(next)
      return next
    })
  }, [])

  const completeExercise = useCallback(
    (id: string) => {
      update((p) => (p.completed.includes(id) ? p : { ...p, completed: [...p.completed, id] }))
    },
    [update],
  )

  const addPromise = useCallback(
    (text: string) => {
      update((p) => ({
        ...p,
        promises: [...p.promises, { date: today(), text, kept: false }],
      }))
    },
    [update],
  )

  const toggleKept = useCallback(
    (index: number) => {
      update((p) => ({
        ...p,
        promises: p.promises.map((promise, i) =>
          i === index ? { ...promise, kept: !promise.kept } : promise,
        ),
      }))
    },
    [update],
  )

  const markReview = useCallback(
    (date: string) => {
      update((p) =>
        p.reviewDates.includes(date) ? p : { ...p, reviewDates: [...p.reviewDates, date] },
      )
    },
    [update],
  )

  return { progress, completeExercise, addPromise, toggleKept, markReview }
}

export type ProgressApi = ReturnType<typeof useProgress>
