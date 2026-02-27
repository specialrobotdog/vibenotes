"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import NoteEditor from "./NoteEditor"

type Note = {
  id: string
  title: string
  content: string
  updated_at: string
}

export default function NotesList({
  initialNotes,
  userEmail,
}: {
  initialNotes: Note[]
  userEmail: string
}) {
  const router = useRouter()
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [activeNote, setActiveNote] = useState<Note | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  async function handleNewNote() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from("notes")
      .insert({ title: "", content: "", user_id: user.id })
      .select()
      .single()

    if (error || !data) return

    setNotes([data, ...notes])
    setActiveNote(data)
    setIsCreating(true)
  }

  async function handleSave(id: string, title: string, content: string) {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("notes")
      .update({ title, content })
      .eq("id", id)
      .select()
      .single()

    if (error || !data) return

    setNotes(
      notes.map((n) => (n.id === id ? data : n)).sort(
        (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
    )
    setActiveNote(data)
    setIsCreating(false)
  }

  async function handleDelete(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from("notes").delete().eq("id", id)

    if (error) return

    setNotes(notes.filter((n) => n.id !== id))
    setActiveNote(null)
  }

  function formatDate(dateStr: string) {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  function getPreview(content: string) {
    if (!content) return "Empty note"
    return content.length > 80 ? content.slice(0, 80) + "..." : content
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-border bg-surface">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span className="font-mono text-mono-sm uppercase tracking-widest">vibenotes</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-mono-sm text-text-secondary">{userEmail}</span>
          <button onClick={handleSignOut} className="font-mono text-mono-sm text-text-secondary hover:text-text-primary transition-colors">
            Log out
          </button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-80 border-r border-border bg-surface flex flex-col">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <span className="font-mono text-mono-sm text-text-secondary uppercase">
              {notes.length} note{notes.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={handleNewNote}
              className="w-8 h-8 flex items-center justify-center rounded-md bg-accent text-white hover:bg-accent-hover transition-colors"
              title="New note"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {notes.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-body text-text-secondary mb-4">No notes yet</p>
                <button onClick={handleNewNote} className="btn-primary text-sm">
                  Create your first note
                </button>
              </div>
            ) : (
              <ul>
                {notes.map((note) => (
                  <li key={note.id}>
                    <button
                      onClick={() => {
                        setActiveNote(note)
                        setIsCreating(false)
                      }}
                      className={`w-full text-left px-5 py-4 border-b border-border transition-colors ${
                        activeNote?.id === note.id
                          ? "bg-accent-light"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <p className="text-body font-medium text-text-primary truncate">
                        {note.title || "Untitled"}
                      </p>
                      <p className="text-caption text-text-secondary mt-1 truncate">
                        {getPreview(note.content)}
                      </p>
                      <p className="font-mono text-mono-sm text-text-secondary mt-2">
                        {formatDate(note.updated_at)}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 bg-bg">
          {activeNote ? (
            <NoteEditor
              key={activeNote.id}
              note={activeNote}
              autoFocus={isCreating}
              onSave={handleSave}
              onDelete={handleDelete}
            />
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <p className="font-mono text-mono-sm text-text-secondary uppercase tracking-widest mb-2">
                  No note selected
                </p>
                <p className="text-body text-text-secondary">
                  Select a note or{" "}
                  <button onClick={handleNewNote} className="text-accent hover:underline">
                    create a new one
                  </button>
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
