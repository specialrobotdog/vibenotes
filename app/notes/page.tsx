import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import NotesList from "@/components/NotesList"

export default async function NotesPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: notes } = await supabase
    .from("notes")
    .select("id, title, content, updated_at")
    .order("updated_at", { ascending: false })

  return <NotesList initialNotes={notes ?? []} userEmail={user.email ?? ""} />
}
