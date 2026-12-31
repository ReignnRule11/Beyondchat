import Link from "next/link";

const modes = [
  {
    number: "01",
    title: "Friendship",
    description:
      "Meet people who share your interests, values and appetite for genuine conversation.",
  },
  {
    number: "02",
    title: "Companionship",
    description:
      "Find mutually understood company, with expectations made clear from the beginning.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 sm:py-10">
      <header className="flex items-center justify-between border-b border-[var(--border)] pb-5">
        <Link href="/" aria-label="BeyondChat home" className="text-xl font-semibold tracking-tight">
          beyond<span className="text-[var(--accent)]">chat</span>
        </Link>
        <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
          Lagos pilot in preparation
        </span>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Connection, without the games
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl md:text-7xl">
            Real connection starts with being clear.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            Choose the kind of connection you want. Meet through mutual interest.
            Build conversations around people, not coins.
          </p>
          <p className="mt-8 inline-flex rounded-full bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
            Friendship and companionship are the first pilot modes.
          </p>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-medium text-[var(--muted)]">A more intentional way to meet</p>
          <div className="mt-6 divide-y divide-[var(--border)]">
            {modes.map((mode) => (
              <article key={mode.number} className="py-6 first:pt-0 last:pb-0">
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)]">
                  {mode.number}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">{mode.title}</h2>
                <p className="mt-2 leading-7 text-[var(--muted)]">{mode.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-7 border-t border-[var(--border)] pt-5 text-xs leading-5 text-[var(--muted)]">
            This is an early product foundation, not an active matchmaking service.
            Accounts, discovery and messaging are not available yet.
          </p>
        </div>
      </section>

      <footer className="flex flex-col gap-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>BeyondChat · Built around clarity, choice and respect.</span>
        <span>Initial market: Lagos, Nigeria</span>
      </footer>
    </main>
  );
}
