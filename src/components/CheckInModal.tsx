import { useState } from 'react'

type Mood = 'steady' | 'tense' | 'low'

interface Props {
  moduleName: string
  onProceed: () => void
  onCancel: () => void
}

const MOODS: { value: Mood; label: string }[] = [
  { value: 'steady', label: 'Steady' },
  { value: 'tense', label: 'Tense or stirred up' },
  { value: 'low', label: 'Low or overwhelmed' },
]

export default function CheckInModal({ moduleName, onProceed, onCancel }: Props) {
  const [mood, setMood] = useState<Mood | null>(null)

  const choose = (value: Mood) => {
    setMood(value)
    if (value === 'steady') onProceed()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkin-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-paper p-6 shadow-xl">
        <h2 id="checkin-title" className="text-lg font-semibold">
          Quick check-in
        </h2>
        <p className="mt-1 text-sm text-muted">
          {moduleName} works with deeper material. How are you feeling right now?
        </p>

        {mood === null ? (
          <div className="mt-4 grid gap-2">
            {MOODS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => choose(option.value)}
                className="rounded-xl border border-ink/20 bg-white px-4 py-3 text-left hover:border-accent"
              >
                {option.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onCancel}
              className="mt-2 px-4 py-2 text-sm text-muted underline"
            >
              Not now
            </button>
          </div>
        ) : (
          <div className="mt-4">
            {mood === 'tense' && (
              <p className="text-sm">
                That's worth noticing. You may practise gently — slow down, keep the pause
                button close — or simply return tomorrow. Both are fine.
              </p>
            )}
            {mood === 'low' && (
              <div className="text-sm">
                <p>
                  This material may be more than is helpful right now. Consider resting from
                  practice today: water, food, fresh air, someone you trust. If things feel
                  hard to carry, please talk to a professional or a crisis line (US: call or
                  text 988 · UK: Samaritans 116 123).
                </p>
                <p className="mt-2">
                  If you still choose to continue, go slowly and stop at any sign of distress.
                </p>
              </div>
            )}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={onProceed}
                className="flex-1 rounded-xl bg-ink px-4 py-3 text-paper hover:opacity-90"
              >
                {mood === 'low' ? 'Start anyway' : 'Start'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 rounded-xl border border-ink/20 bg-white px-4 py-3 hover:border-accent"
              >
                Not today
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
