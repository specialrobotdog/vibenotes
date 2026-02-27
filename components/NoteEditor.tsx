"use client"

import { useState, useRef, useEffect, useCallback } from "react"

type Note = {
  id: string
  title: string
  content: string
  updated_at: string
}

export default function NoteEditor({
  note,
  autoFocus,
  onSave,
  onDelete,
}: {
  note: Note
  autoFocus: boolean
  onSave: (id: string, title: string, content: string) => void
  onDelete: (id: string) => void
}) {
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [saved, setSaved] = useState(true)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const titleRef = useRef<HTMLInputElement>(null)
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (autoFocus && titleRef.current) {
      titleRef.current.focus()
    }
  }, [autoFocus])

  const debouncedSave = useCallback(
    (newTitle: string, newContent: string) => {
      setSaved(false)
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
      saveTimeoutRef.current = setTimeout(() => {
        onSave(note.id, newTitle, newContent)
        setSaved(true)
      }, 800)
    },
    [note.id, onSave]
  )

  function handleTitleChange(newTitle: string) {
    setTitle(newTitle)
    debouncedSave(newTitle, content)
  }

  function handleContentChange(newContent: string) {
    setContent(newContent)
    debouncedSave(title, newContent)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-8 py-3 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-sm text-text-secondary">
            {saved ? "Saved" : "Saving..."}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {showDeleteConfirm ? (
            <div className="flex items-center gap-2">
              <span className="font-mono text-mono-sm text-text-secondary">Delete this note?</span>
              <button
                onClick={() => onDelete(note.id)}
                className="font-mono text-mono-sm text-red-600 hover:text-red-700 px-2 py-1"
              >
                Yes, delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="font-mono text-mono-sm text-text-secondary hover:text-text-primary px-2 py-1"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="font-mono text-mono-sm text-text-secondary hover:text-red-600 transition-colors px-2 py-1"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-8 py-10">
          <input
            ref={titleRef}
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Untitled"
            className="w-full text-heading bg-transparent border-none outline-none placeholder:text-text-secondary/40 mb-6"
          />
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="Start writing..."
            className="w-full min-h-[60vh] text-body bg-transparent border-none outline-none resize-none placeholder:text-text-secondary/40 leading-relaxed"
          />
        </div>
      </div>
    </div>
  )
}
