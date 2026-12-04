import { useEffect, useState } from 'react'
import { allEntries, downloadExport, type JournalEntry } from '../services/journal'

export default function JournalScreen() {
  const [entries, setEntries] = useState<JournalEntry[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    allEntries()
      .then(setEntries)
      .catch(() => setError('Journal could not be opened on this device.'))
  }, [])

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Journal</h1>
          <p className="text-sm text-muted">Private, on this device only.</p>
        </div>
        {entries && entries.length > 0 && (
          <button
            type="button"
            onClick={() => downloadExport(entries)}
            className="rounded-xl border border-ink/20 bg-white px-3 py-2 text-sm hover:border-accent"
          >
            Export
          </button>
        )}
      </header>

      {error && <p className="text-sm text-red-800">{error}</p>}

      {!entries && !error && <p className="text-sm text-muted">Loading…</p>}

      {entries?.length === 0 && (
        <p className="text-sm text-muted">
          Nothing yet. Your evening reviews will appear here.
        </p>
      )}

      <ol className="space-y-4">
        {entries?.map((entry) => (
          <li key={entry.id} className="rounded-2xl border border-ink/15 p-4">
            <p className="text-xs uppercase tracking-wide text-muted">
              {entry.title} · {entry.date}
            </p>
            <div className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{entry.body}</div>
          </li>
        ))}
      </ol>
    </div>
  )
}
