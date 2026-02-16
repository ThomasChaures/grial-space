export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col">
      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-24">
        {/* Logo wordmark */}
        <span className="animate-fade-in-up mb-10 font-display text-xl font-bold tracking-tight text-foreground">
          Grial Space
        </span>

        {/* Badge */}
        <div className="animate-delay-1 mb-6 rounded-full border border-border bg-secondary/40 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Coming Soon
        </div>

        {/* Heading */}
        <h1 className="animate-delay-2 font-display text-balance text-center text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl">
          Your second brain,
          <br />
          <span className="text-glow">now actionable.</span>
        </h1>

        {/* Description */}
        <p className="animate-delay-3 mt-5 max-w-lg text-pretty text-center text-base leading-relaxed text-muted-foreground md:text-lg">
          The depth of a knowledge base with the agility of a Kanban board.
          Stop switching apps, start connecting nodes.
        </p>
      </div>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-center border-t border-border/50 px-6 py-6">
        <p className="text-xs text-muted-foreground">
          2026 Grial Space
        </p>
      </footer>
    </main>
  )
}
