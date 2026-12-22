import Link from "next/link";

const metrics = [
  "Tasks completed",
  "Tasks remaining",
  "Verifications passed",
  "Retries",
];

export default function InsightsPage() {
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
          <h1 className="text-3xl font-semibold tracking-tight">Insights</h1>
          <p className="text-foreground/70">
            Track progress across your project&apos;s plan and verifications.
          </p>
        </section>

        <section className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-foreground/20 p-8">
          <h2 className="text-xl font-semibold">No data yet</h2>
          <p className="max-w-xl text-foreground/70">
            Insights are calculated from your tasks and verifications. Set up a
            project to begin.
          </p>
          <Link
            href="/dashboard/projects"
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background transition-opacity hover:opacity-80"
          >
            Set up a project
          </Link>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((label) => (
            <div
              key={label}
              className="flex flex-col gap-1 rounded-2xl border border-foreground/10 p-6"
            >
              <span className="text-sm text-foreground/70">{label}</span>
              <span className="text-3xl font-semibold">&mdash;</span>
              <span className="text-xs text-foreground/50">No data yet</span>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-foreground/10 p-8">
          <h2 className="text-xl font-semibold">Progress over time</h2>
          <div className="rounded-2xl border border-dashed border-foreground/20 p-6 text-foreground/70">
            Progress will appear here once tasks are verified.
          </div>
        </section>
      </main>
    </div>
  );
}
