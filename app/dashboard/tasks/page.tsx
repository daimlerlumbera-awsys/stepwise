import Link from "next/link";

export default function TasksPage() {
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
          <h1 className="text-3xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-foreground/70">
            Work through the plan one task at a time, with a copyable prompt
            for each.
          </p>
        </section>

        <section className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-foreground/20 p-8">
          <h2 className="text-xl font-semibold">No tasks yet</h2>
          <p className="max-w-xl text-foreground/70">
            Tasks come from the plan. Generate a plan first.
          </p>
          <Link
            href="/dashboard/ai-planner"
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background transition-opacity hover:opacity-80"
          >
            Go to AI planner
          </Link>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold tracking-tight">
            What each task will show
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex flex-col gap-2 rounded-2xl border border-foreground/10 p-6">
              <h3 className="text-lg font-semibold">Order</h3>
              <p className="text-foreground/70">
                Where the task sits in the plan.
              </p>
            </li>
            <li className="flex flex-col gap-2 rounded-2xl border border-foreground/10 p-6">
              <h3 className="text-lg font-semibold">Dependencies</h3>
              <p className="text-foreground/70">
                Tasks that must be done first.
              </p>
            </li>
            <li className="flex flex-col gap-2 rounded-2xl border border-foreground/10 p-6">
              <h3 className="text-lg font-semibold">Acceptance criteria</h3>
              <p className="text-foreground/70">
                What must be true for the task to count as done.
              </p>
            </li>
            <li className="flex flex-col gap-2 rounded-2xl border border-foreground/10 p-6">
              <h3 className="text-lg font-semibold">Prompt</h3>
              <p className="text-foreground/70">
                A copyable prompt for your AI tool.
              </p>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
