import Link from "next/link";

const steps = [
  {
    title: "Set up project",
    description: "Choose a repository, describe the requirement and add constraints.",
  },
  {
    title: "Analyse the repository",
    description: "Scan the existing code so the plan fits what is already there.",
  },
  {
    title: "Plan ordered tasks",
    description: "Get tasks with dependencies and acceptance criteria.",
  },
  {
    title: "Generate a prompt",
    description: "Copy a ready-made prompt for each task into your AI tool.",
  },
  {
    title: "Verify real changes",
    description: "Check Git changes and tests instead of trusting claims.",
  },
  {
    title: "Replan",
    description: "Continue, retry, revise or add tasks based on the result.",
  },
];

const audiences = ["Junior developers", "Students", "New hires"];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">Stepwise</span>
        <Link
          href="/dashboard"
          className="rounded-full border border-foreground/20 px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/5">
          Dashboard
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-24 px-6 py-16">
        <section className="flex flex-col items-start gap-6">
          <p className="rounded-full bg-foreground/5 px-3 py-1 text-sm font-medium">
            AI development coach
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Build your requirement one verified step at a time.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-foreground/70">
            Stepwise takes a requirement and your existing repository, guides
            you through each task, verifies the real Git changes, and adapts
            the plan when things go differently.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="flex h-12 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background transition-opacity hover:opacity-80"
            >
              Get started
            </Link>
            <a
              href="#how-it-works"
              className="flex h-12 items-center justify-center rounded-full border border-foreground/20 px-6 font-medium transition-colors hover:bg-foreground/5"
            >
              How it works
            </a>
          </div>
        </section>

        <section id="how-it-works" className="flex flex-col gap-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            How it works
          </h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col gap-2 rounded-2xl border border-foreground/10 p-6"
              >
                <span className="font-mono text-sm text-foreground/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-foreground/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl bg-foreground/5 p-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            Not just a prompt library
          </h2>
          <p className="max-w-2xl text-foreground/70">
            Stepwise is a coach, not a code generator. It checks what actually
            changed in your repository and updates the plan, so you keep
            learning and stay in control.
          </p>
          <ul className="flex flex-wrap gap-2">
            {audiences.map((audience) => (
              <li
                key={audience}
                className="rounded-full border border-foreground/20 px-3 py-1 text-sm"
              >
                {audience}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 py-8 text-sm text-foreground/50">
        Stepwise
      </footer>
    </div>
  );
}
