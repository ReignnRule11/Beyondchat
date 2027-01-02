import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("Home");

  const modes = [
    {
      number: "01",
      title: t("friendship"),
      description: t("friendshipDescription"),
    },
    {
      number: "02",
      title: t("companionship"),
      description: t("companionshipDescription"),
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 sm:py-10">
      <header className="flex items-center justify-between border-b border-[var(--border)] pb-5">
        <Link
          href="/"
          aria-label={t("homeLink")}
          className="text-xl font-semibold tracking-tight"
        >
          beyond<span className="text-[var(--accent)]">chat</span>
        </Link>
        <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
          {t("pilotStatus")}
        </span>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {t("eyebrow")}
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl md:text-7xl">
            {t("headline")}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            {t("introduction")}
          </p>
          <p className="mt-8 inline-flex rounded-full bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]">
            {t("pilotModes")}
          </p>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-medium text-[var(--muted)]">
            {t("panelTitle")}
          </p>
          <div className="mt-6 divide-y divide-[var(--border)]">
            {modes.map((mode) => (
              <article
                key={mode.number}
                className="py-6 first:pt-0 last:pb-0"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)]">
                  {mode.number}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  {mode.title}
                </h2>
                <p className="mt-2 leading-7 text-[var(--muted)]">
                  {mode.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-7 border-t border-[var(--border)] pt-5 text-xs leading-5 text-[var(--muted)]">
            {t("earlyStageNotice")}
          </p>
        </div>
      </section>

      <footer className="flex flex-col gap-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>{t("footer")}</span>
        <span>{t("initialMarket")}</span>
      </footer>
    </main>
  );
}
