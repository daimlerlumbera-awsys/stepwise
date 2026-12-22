import Link from "next/link";

const inputClass =
  "w-full rounded-xl border border-foreground/20 bg-transparent px-4 py-2.5 outline-none focus:border-foreground";

export default function ProjectsPage() {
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
          <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
          <p className="text-foreground/70">
            Set up a repository, a requirement and any constraints.
          </p>
        </section>

        <section className="flex flex-col gap-6 rounded-2xl border border-foreground/10 p-8">
          <h2 className="text-xl font-semibold">New project</h2>
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Project name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="My app"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="repository" className="text-sm font-medium">
                Repository folder
              </label>
              <input
                id="repository"
                name="repository"
                type="text"
                placeholder="C:\path\to\your\repository"
                className={`${inputClass} font-mono text-sm`}
              />
              <p className="text-xs text-foreground/50">
                Stepwise only reads inside this folder.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="requirement" className="text-sm font-medium">
                Requirement
              </label>
              <textarea
                id="requirement"
                name="requirement"
                rows={5}
                placeholder="Describe what you want to build or change."
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="constraints" className="text-sm font-medium">
                Constraints{" "}
                <span className="font-normal text-foreground/50">
                  (optional)
                </span>
              </label>
              <textarea
                id="constraints"
                name="constraints"
                rows={3}
                placeholder="Tech stack, deadlines, things to avoid."
                className={inputClass}
              />
            </div>

            <div className="flex flex-col items-start gap-2">
              <button
                type="submit"
                disabled
                className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 font-medium text-background opacity-40"
              >
                Create project
              </button>
              <p className="text-xs text-foreground/50">
                Saving is not available yet. It arrives with persistent state.
              </p>
            </div>
          </form>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold tracking-tight">
            Your projects
          </h2>
          <div className="rounded-2xl border border-dashed border-foreground/20 p-8 text-foreground/70">
            No projects yet.
          </div>
        </section>
      </main>
    </div>
  );
}
