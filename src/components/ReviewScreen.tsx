import { useState } from 'react'
import type { ProgressApi } from '../hooks/useProgress'
import { addEntry } from '../services/journal'
import { today } from '../services/progress'

interface Props {
  progress: ProgressApi
}

const QUESTIONS = [
  { id: 'noticed', label: 'What did I notice today?' },
  { id: 'automatic', label: 'What ran me automatically?' },
  { id: 'chosen', label: 'What did I choose?' },
]

export default function ReviewScreen({ progress }: Props) {
  const done = progress.progress.reviewDates.includes(today())
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  if (done) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">Evening review</h1>
        <p className="text-sm text-muted">Done for today. The record is in your journal.</p>
      </div>
    )
  }

  const save = async () => {
    setSaving(true)
    const body = QUESTIONS.map((q) => `**${q.label}**\n\n${answers[q.id]?.trim() || '—'}`).join(
      '\n\n',
    )
    await addEntry({ date: today(), createdAt: Date.now(), type: 'review', title: 'Evening review', body })
    progress.markReview(today())
    setSaving(false)
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Evening review</h1>
        <p className="text-sm text-muted">Two minutes, no judgement. Three questions.</p>
      </header>

      {QUESTIONS.map((question) => (
        <div key={question.id}>
          <label htmlFor={question.id} className="block text-sm font-medium">
            {question.label}
          </label>
          <textarea
            id={question.id}
            value={answers[question.id] ?? ''}
            onChange={(event) => setAnswers({ ...answers, [question.id]: event.target.value })}
            rows={3}
            className="mt-2 w-full rounded-xl border border-ink/20 bg-white p-3 text-sm"
          />
        </div>
      ))}

      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="w-full rounded-xl bg-ink px-4 py-3 text-paper hover:opacity-90 disabled:opacity-50"
      >
        {saving ? 'Saving…' : 'Save review'}
      </button>
    </div>
  )
}
