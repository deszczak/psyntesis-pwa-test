import { useState } from 'react'
import { MODULES, nextExercise, sessionDuration } from '../curriculum'
import type { ProgressApi } from '../hooks/useProgress'
import { keptPromiseStreak, today } from '../services/progress'
import CheckInModal from './CheckInModal'

interface Props {
  progress: ProgressApi
  onStart: (exerciseId: string) => void
}

export default function HomeScreen({ progress, onStart }: Props) {
  const { progress: data } = progress
  const next = nextExercise(data.completed)
  const [checkInFor, setCheckInFor] = useState<string | null>(null)

  const requestStart = (exerciseId: string, gated: boolean) => {
    if (gated) setCheckInFor(exerciseId)
    else onStart(exerciseId)
  }

  const isDone = (id: string) => data.completed.includes(id)

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold">Psychosynthesis</h1>
        <p className="text-sm text-muted">Daily practice, in order.</p>
      </header>

      <section aria-labelledby="today-title" className="rounded-2xl bg-ink p-5 text-paper">
        <h2 id="today-title" className="text-sm uppercase tracking-wide opacity-70">
          Today
        </h2>
        {next ? (
          <>
            <p className="mt-2 text-lg font-semibold">{next.exercise.title}</p>
            <p className="text-sm opacity-70">
              {next.module.title} · {next.exercise.steps.length + 2} steps · ~
              {Math.round(sessionDuration(next.exercise.steps) / 60 + 2)} min
            </p>
            <p className="mt-2 text-sm opacity-90">{next.exercise.intro}</p>
            <button
              type="button"
              onClick={() => requestStart(next.exercise.id, Boolean(next.module.gated))}
              className="mt-4 w-full rounded-xl bg-paper px-4 py-3 font-medium text-ink hover:opacity-90"
            >
              Begin session
            </button>
          </>
        ) : (
          <p className="mt-2 text-sm">
            The guided curriculum is complete. Repeat any exercise below, or keep the
            evening review and promise practice going.
          </p>
        )}
      </section>

      <PromiseCard progress={progress} />

      <section aria-labelledby="modules-title">
        <h2 id="modules-title" className="text-sm font-semibold uppercase tracking-wide text-muted">
          Curriculum
        </h2>
        <ol className="mt-3 space-y-5">
          {MODULES.map((module, moduleIndex) => (
            <li key={module.id}>
              <h3 className="font-semibold">
                {moduleIndex + 1}. {module.title}
                {module.gated && (
                  <span className="ml-2 rounded bg-soft px-1.5 py-0.5 text-xs font-normal text-muted">
                    check-in required
                  </span>
                )}
              </h3>
              <p className="text-sm text-muted">{module.summary}</p>
              <ul className="mt-2 space-y-1">
                {module.exercises.map((exercise) => {
                  const done = isDone(exercise.id)
                  const isNext = next?.exercise.id === exercise.id
                  const locked = !done && !isNext
                  return (
                    <li key={exercise.id}>
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => requestStart(exercise.id, Boolean(module.gated))}
                        className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm hover:bg-soft disabled:cursor-not-allowed disabled:text-muted"
                        aria-label={`${exercise.title}${done ? ' (done)' : locked ? ' (locked)' : ''}`}
                      >
                        <span>
                          {done ? '✓ ' : locked ? '🔒 ' : '▸ '}
                          {exercise.title}
                        </span>
                        <span className="text-xs text-muted">
                          {Math.round(sessionDuration(exercise.steps) / 60)} min
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {checkInFor && (
        <CheckInModal
          moduleName={
            MODULES.find((m) => m.exercises.some((e) => e.id === checkInFor))?.title ?? ''
          }
          onProceed={() => {
            setCheckInFor(null)
            onStart(checkInFor)
          }}
          onCancel={() => setCheckInFor(null)}
        />
      )}
    </div>
  )
}

function PromiseCard({ progress }: { progress: ProgressApi }) {
  const [text, setText] = useState('')
  const todayPromises = progress.progress.promises
    .map((promise, index) => ({ ...promise, index }))
    .filter((promise) => promise.date === today())
  const streak = keptPromiseStreak(progress.progress.promises)

  const add = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    progress.addPromise(trimmed)
    setText('')
  }

  return (
    <section aria-labelledby="promise-title" className="rounded-2xl border border-ink/15 p-5">
      <h2 id="promise-title" className="text-sm font-semibold uppercase tracking-wide text-muted">
        Today's promise
      </h2>
      <p className="mt-1 text-sm text-muted">
        Small and kept beats big and broken.
        {streak > 0 && ` Streak: ${streak} day${streak === 1 ? '' : 's'}.`}
      </p>

      <div className="mt-3 flex gap-2">
        <label className="sr-only" htmlFor="promise-input">
          New promise
        </label>
        <input
          id="promise-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && add()}
          placeholder="One small thing I will do today…"
          className="min-w-0 flex-1 rounded-xl border border-ink/20 bg-white px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={add}
          className="rounded-xl bg-ink px-4 py-2 text-sm text-paper hover:opacity-90"
        >
          Add
        </button>
      </div>

      {todayPromises.length > 0 && (
        <ul className="mt-3 space-y-2">
          {todayPromises.map((promise) => (
            <li key={promise.index}>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={promise.kept}
                  onChange={() => progress.toggleKept(promise.index)}
                  className="size-4 accent-accent"
                />
                <span className={promise.kept ? 'text-muted line-through' : ''}>
                  {promise.text}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
