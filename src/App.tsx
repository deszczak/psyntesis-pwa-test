import { useState } from 'react'
import HomeScreen from './components/HomeScreen'
import JournalScreen from './components/JournalScreen'
import ReviewScreen from './components/ReviewScreen'
import SessionScreen from './components/SessionScreen'
import { useProgress } from './hooks/useProgress'

type Screen = 'home' | 'review' | 'journal'

const TABS: { id: Screen; label: string }[] = [
  { id: 'home', label: 'Today' },
  { id: 'review', label: 'Evening' },
  { id: 'journal', label: 'Journal' },
]

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null)
  const progress = useProgress()

  if (activeExerciseId) {
    return (
      <SessionScreen
        exerciseId={activeExerciseId}
        onComplete={progress.completeExercise}
        onDone={() => setActiveExerciseId(null)}
      />
    )
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col">
      <main className="flex-1 px-4 pb-6 pt-6">
        {screen === 'home' && <HomeScreen progress={progress} onStart={setActiveExerciseId} />}
        {screen === 'review' && <ReviewScreen progress={progress} />}
        {screen === 'journal' && <JournalScreen />}
      </main>

      <nav
        aria-label="Main"
        className="sticky bottom-0 flex border-t border-ink/10 bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setScreen(tab.id)}
            aria-current={screen === tab.id ? 'page' : undefined}
            className={`flex-1 py-3 text-center text-sm ${
              screen === tab.id ? 'font-semibold text-accent' : 'text-muted'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
