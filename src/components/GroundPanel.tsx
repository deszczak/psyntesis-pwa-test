interface Props {
  onResume: () => void
  onEnd: () => void
}

const GROUNDING = [
  'Press both feet into the floor. Feel the support.',
  'Name three things you can see in the room.',
  'Take one slow breath — out longer than in.',
  'Notice: you are the one watching all of this. The watcher is calm.',
]

export default function GroundPanel({ onResume, onEnd }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ground-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-paper p-6 shadow-xl">
        <h2 id="ground-title" className="text-lg font-semibold">
          Paused. Ground yourself first.
        </h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
          {GROUNDING.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onResume}
            className="flex-1 rounded-xl bg-ink px-4 py-3 text-paper hover:opacity-90"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={onEnd}
            className="flex-1 rounded-xl border border-ink/20 bg-white px-4 py-3 hover:border-accent"
          >
            End session
          </button>
        </div>
      </div>
    </div>
  )
}
