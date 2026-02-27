import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span className="font-mono text-mono-sm uppercase tracking-widest">vibenotes</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-secondary text-sm">
            Log in
          </Link>
          <Link href="/signup" className="btn-primary text-sm">
            Sign up
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-mono-sm text-accent uppercase tracking-widest mb-6">
            Less, but better
          </p>
          <h1 className="text-display text-text-primary mb-6">
            Notes for people who
            <br />
            think clearly.
          </h1>
          <p className="text-body text-text-secondary max-w-md mb-10">
            A minimalist notes app with zero distractions.
            Write what matters. Nothing more.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/signup" className="btn-primary">
              Start writing
            </Link>
            <span className="font-mono text-mono-sm text-text-secondary">
              Free &middot; No credit card
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-border">
        <p className="font-mono text-mono-sm text-text-secondary">
          &copy; 2026 vibenotes
        </p>
      </footer>
    </div>
  )
}
