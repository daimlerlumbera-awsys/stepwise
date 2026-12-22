import Link from "next/link";

const stats = ["Tasks completed", "Tasks in progress", "Checks passed"];

const sections = [
  {
    href: "/dashboard/projects",
    title: "Projects",
    description: "Set up a repository, requirement and constraints.",
  },
  {
    href: "/dashboard/ai-planner",
    title: "AI planner",
    description: "Analyse the repository and plan ordered tasks.",
  },
  {
    href: "/dashboard/tasks",
    title: "Tasks",
    description: "Work through tasks and copy a prompt for each one.",
  },
  {
    href: "/dashboard/verification",
    title: "Verification",
    description: "Verify Git changes and checks, then replan.",
  },
  {
    href: "/dashboard/insights",
    title: "Insights",
    description: "Review progress across your project.",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Stepwise
        </Link>
        <span className="text-sm text-foreground/50">Dashboard</span>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-8">
        <section className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
          <p className="text-foreground/70">
            Your project progress at a glance.
          </p>
        </section>

        <section className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-foreground/20 p-8">
          <h2 className="text-xl font-semibold">No project yet</h2>
          <p className="max-w-xl text-foreground/70">
            Add a repository and a requirement to get an analysis and a
            step-by-step plan.
          </p>
          <Link
            href="/dashboard/projects"
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background transition-opacity hover:opacity-80"
          >
            Set up a project
          </Link>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {stats.map((label) => (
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

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Workspace</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <li key={section.href}>
                <Link
                  href={section.href}
                  className="flex h-full flex-col gap-2 rounded-2xl border border-foreground/10 p-6 transition-colors hover:bg-foreground/5"
                >
                  <h3 className="text-lg font-semibold">{section.title}</h3>
                  <p className="text-foreground/70">{section.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
