import { useEffect, useRef, useState } from 'react'
import type { PracticeStep } from '../curriculum'
import { cue } from '../services/cue'

export type SessionStatus = 'running' | 'paused' | 'step-done' | 'finished'

export function useSession(steps: PracticeStep[]) {
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<SessionStatus>('running')
  const [remaining, setRemaining] = useState(() => steps[0].duration)
  const endAtRef = useRef(Date.now() + steps[0].duration * 1000)

  useEffect(() => {
    if (status !== 'running') return

    const id = setInterval(() => {
      const left = Math.max(0, Math.round((endAtRef.current - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) {
        clearInterval(id)
        cue()
        setStatus('step-done')
      }
    }, 250)

    return () => clearInterval(id)
  }, [status, index])

  const pause = () => setStatus('paused')

  const resume = () => {
    endAtRef.current = Date.now() + remaining * 1000
    setStatus('running')
  }

  const next = () => {
    if (index >= steps.length - 1) {
      setStatus('finished')
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setRemaining(steps[nextIndex].duration)
    endAtRef.current = Date.now() + steps[nextIndex].duration * 1000
    setStatus('running')
  }

  return { step: steps[index], index, total: steps.length, remaining, status, pause, resume, next }
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}
