import { useState } from 'react'
import { findExercise, SESSION_BOOKENDS } from '../curriculum'
import { formatTime, useSession } from '../hooks/useSession'
import GroundPanel from './GroundPanel'

interface Props {
  exerciseId: string
  onComplete: (exerciseId: string) => void
  onDone: () => void
}

export default function SessionScreen({ exerciseId, onComplete, onDone }: Props) {
  const found = findExercise(exerciseId)
  const [grounding, setGrounding] = useState(false)

  if (!found) {
    return (
      <div className="mx-auto max-w-md p-6">
        <p>Exercise not found.</p>
        <button type="button" onClick={onDone} className="mt-4 underline">
          Back
        </button>
      </div>
    )
  }

  return (
    <SessionPlayer
      key={exerciseId}
      title={found.exercise.title}
      intro={found.exercise.intro}
      steps={[SESSION_BOOKENDS[0], ...found.exercise.steps, SESSION_BOOKENDS[1]]}
      exerciseId={exerciseId}
      grounding={grounding}
      setGrounding={setGrounding}
      onComplete={onComplete}
      onDone={onDone}
    />
  )
}

interface PlayerProps extends Props {
  title: string
  intro: string
  steps: typeof SESSION_BOOKENDS
  grounding: boolean
  setGrounding: (value: boolean) => void
}

function SessionPlayer({
  title,
  intro,
  steps,
  exerciseId,
  grounding,
  setGrounding,
  onComplete,
  onDone,
}: PlayerProps) {
  const session = useSession(steps)

  if (session.status === 'finished') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-start gap-4 p-6">
        <p className="text-sm uppercase tracking-wide text-muted">Session complete</p>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm">
          Well done. The observer travels light — carry it through the day.
        </p>
        <button
          type="button"
          onClick={() => {
            onComplete(exerciseId)
            onDone()
          }}
          className="mt-2 w-full rounded-xl bg-ink px-4 py-3 text-paper hover:opacity-90"
        >
          Back to Today
        </button>
      </div>
    )
  }

  const progress = (session.index + 1) / session.total

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col p-6">
      <header className="flex items-center justify-between text-sm text-muted">
        <span>
          Step {session.index + 1} of {session.total}
        </span>
        <button
          type="button"
          onClick={() => {
            session.pause()
            setGrounding(true)
          }}
          className="rounded-lg border border-ink/20 bg-white px-3 py-1 hover:border-accent"
        >
          Pause
        </button>
      </header>

      <div className="mt-3 h-1 w-full rounded bg-soft" role="presentation">
        <div
          className="h-1 rounded bg-accent transition-all"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <main className="flex flex-1 flex-col justify-center py-8">
        <p className="text-sm uppercase tracking-wide text-muted">{title}</p>
        <h1 className="mt-1 text-xl font-semibold">{session.step.title}</h1>
        {session.index === 0 && <p className="mt-3 text-sm text-muted">{intro}</p>}

        <p
          className="mt-6 text-5xl font-light tabular-nums"
          role="timer"
          aria-live="off"
        >
          {formatTime(session.remaining)}
        </p>

        <p className="mt-6 leading-relaxed">{session.step.prompt}</p>

        {session.status === 'step-done' && (
          <button
            type="button"
            onClick={session.next}
            autoFocus
            className="mt-8 w-full rounded-xl bg-ink px-4 py-3 text-paper hover:opacity-90"
          >
            {session.index >= session.total - 1 ? 'Finish' : 'Continue'}
          </button>
        )}
      </main>

      {grounding && (
        <GroundPanel
          onResume={() => {
            setGrounding(false)
            session.resume()
          }}
          onEnd={onDone}
        />
      )}
    </div>
  )
}
