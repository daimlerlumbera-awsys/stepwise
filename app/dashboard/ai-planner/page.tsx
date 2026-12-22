import Link from "next/link";

export default function AiPlannerPage() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Stepwise
        </Link>
        <Link
          href="/dashboard"
          className="text-sm text-foreground/70 transition-colors hover:text-foreground"
        >
          &larr; Dashboard
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-8">
        <section className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">AI planner</h1>
          <p className="text-foreground/70">
            Analyse the repository, then plan ordered tasks with dependencies
            and acceptance criteria.
          </p>
        </section>

        <section className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-foreground/20 p-8">
          <h2 className="text-xl font-semibold">No project selected</h2>
          <p className="max-w-xl text-foreground/70">
            The planner needs a project with a repository and a requirement.
          </p>
          <Link
            href="/dashboard/projects"
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background transition-opacity hover:opacity-80"
          >
            Set up a project
          </Link>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-foreground/10 p-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-sm text-foreground/50">01</span>
            <h2 className="text-xl font-semibold">Repository analysis</h2>
            <p className="text-foreground/70">
              Scan the existing code so the plan fits what is already there.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              disabled
              className="flex h-11 items-center justify-center rounded-full border border-foreground/20 px-5 font-medium opacity-40"
            >
              Analyse repository
            </button>
            <p className="text-xs text-foreground/50">
              Not analysed yet. The scanner is not available yet.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-foreground/10 p-8">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-sm text-foreground/50">02</span>
            <h2 className="text-xl font-semibold">Task plan</h2>
            <p className="text-foreground/70">
              Ordered tasks, each with dependencies and acceptance criteria.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              disabled
              className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background opacity-40"
            >
              Generate plan
            </button>
            <p className="text-xs text-foreground/50">
              No plan yet. The planning engine is not available yet.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-foreground/20 p-6 text-foreground/70">
            Planned tasks will appear here.
          </div>
        </section>
      </main>
    </div>
  );
}
