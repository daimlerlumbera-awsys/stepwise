import Link from "next/link";

const replanOptions = [
  { title: "Continue", description: "Move on to the next task." },
  { title: "Retry", description: "Redo the task with the same plan." },
  { title: "Revise", description: "Change the task before trying again." },
  { title: "Add tasks", description: "Insert new tasks the plan missed." },
];

export default function VerificationPage() {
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
          <h1 className="text-3xl font-semibold tracking-tight">
            Verification
          </h1>
          <p className="text-foreground/70">
            Check real Git changes and test results against a task, then
            decide what happens next.
          </p>
        </section>

        <section className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-foreground/20 p-8">
          <h2 className="text-xl font-semibold">Nothing to verify</h2>
          <p className="max-w-xl text-foreground/70">
            Verification needs a task from a plan.
          </p>
          <Link
            href="/dashboard/tasks"
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background transition-opacity hover:opacity-80"
          >
            Go to tasks
          </Link>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-foreground/10 p-8">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold">Verification results</h2>
            <p className="text-foreground/70">
              Git changes and test or check output for the selected task.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              disabled
              className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background opacity-40"
            >
              Run verification
            </button>
            <p className="text-xs text-foreground/50">
              The verification engine is not available yet.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-foreground/20 p-6 text-foreground/70">
            No results yet.
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold tracking-tight">
            After verification
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {replanOptions.map((option) => (
              <li
                key={option.title}
                className="flex flex-col gap-2 rounded-2xl border border-foreground/10 p-6"
              >
                <h3 className="text-lg font-semibold">{option.title}</h3>
                <p className="text-foreground/70">{option.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
