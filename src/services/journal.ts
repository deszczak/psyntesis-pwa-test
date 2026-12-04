const DB_NAME = 'psychosynthesis'
const DB_VERSION = 1
const STORE = 'entries'

export interface JournalEntry {
  id?: number
  date: string
  createdAt: number
  type: 'review' | 'note'
  title: string
  body: string
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function addEntry(entry: Omit<JournalEntry, 'id'>): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).add(entry)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  db.close()
}

export async function allEntries(): Promise<JournalEntry[]> {
  const db = await openDb()
  const entries = await new Promise<JournalEntry[]>((resolve, reject) => {
    const request = db.transaction(STORE, 'readonly').objectStore(STORE).getAll()
    request.onsuccess = () => resolve(request.result as JournalEntry[])
    request.onerror = () => reject(request.error)
  })
  db.close()
  return entries.sort((a, b) => b.createdAt - a.createdAt)
}

export function exportText(entries: JournalEntry[]): string {
  return entries.map((e) => `## ${e.title} — ${e.date}\n\n${e.body}`).join('\n\n---\n\n')
}

export function downloadExport(entries: JournalEntry[]): void {
  const blob = new Blob([exportText(entries)], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'psychosynthesis-journal.md'
  link.click()
  URL.revokeObjectURL(url)
}
