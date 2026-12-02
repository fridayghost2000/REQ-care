import { useState } from 'react'

/** Minimal feature-scoped state hook demonstrating feature isolation. */
export function useQuickNote(initialValue = '') {
  const [note, setNote] = useState(initialValue)
  const [savedNotes, setSavedNotes] = useState<string[]>([])

  const addNote = () => {
    const trimmed = note.trim()
    if (!trimmed) return
    setSavedNotes((prev) => [trimmed, ...prev])
    setNote('')
  }

  return { note, setNote, savedNotes, addNote }
}
