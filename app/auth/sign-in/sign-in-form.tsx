"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { authClient } from "@/lib/auth/client";

type Stage = "email" | "otp" | "authenticated";

export default function SignInForm() {
  const t = useTranslations("Auth");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [stage, setStage] = useState<Stage>("email");
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function genericError() {
    return t("genericError");
  }

  async function refreshSession(): Promise<boolean> {
    const result = await authClient.getSession();

    if (result.error) return false;

    if (result.data?.session && result.data?.user) {
      setUserEmail(result.data.user.email);
      setStage("authenticated");
      return true;
    }

    setUserEmail("");
    setStage("email");
    return false;
  }

  useEffect(() => {
    let active = true;

    authClient
      .getSession()
      .then((result) => {
        if (!active) return;

        if (result.error) {
          setError(t("sessionCheckError"));
          return;
        }

        if (result.data?.session && result.data?.user) {
          setUserEmail(result.data.user.email);
          setStage("authenticated");
        }
      })
      .catch(() => {
        if (active) setError(t("sessionCheckError"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [t]);

  async function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      const result = await authClient.emailOtp.sendVerificationOtp({
        email: normalizedEmail,
        type: "sign-in",
      });

      if (result.error) {
        setError(t("requestError"));
        return;
      }

      setEmail(normalizedEmail);
      setStage("otp");
      setMessage(t("codeSentNotice"));
    } catch {
      setError(genericError());
    } finally {
      setPending(false);
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    try {
      const result = await authClient.signIn.emailOtp({
        email,
        otp,
      });

      if (result.error) {
        setError(t("verificationError"));
        return;
      }

      const sessionConfirmed = await refreshSession();

      if (!sessionConfirmed) {
        setError(t("sessionConfirmationError"));
      }
    } catch {
      setError(t("verificationError"));
    } finally {
      setPending(false);
    }
  }

  async function signOut() {
    setError("");
    setMessage("");
    setPending(true);

    try {
      const result = await authClient.signOut();

      if (result.error) {
        setError(t("signOutError"));
        return;
      }

      setOtp("");
      setUserEmail("");
      setStage("email");
      setMessage(t("signedOutNotice"));
    } catch {
      setError(genericError());
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col px-5 py-6 sm:px-8 sm:py-10">
      <header className="flex items-center justify-between border-b border-[var(--border)] pb-5">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          beyond<span className="text-[var(--accent)]">chat</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
        >
          {t("home")}
        </Link>
      </header>

      <section className="flex flex-1 flex-col justify-center py-12">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t("developmentEnvironment")}
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            {t("title")}
          </h1>

          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            {t("description")}
          </p>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            {t("testWarning")}
          </div>

          {loading ? (
            <p className="mt-8 text-sm text-[var(--muted)]">
              {t("checkingSession")}
            </p>
          ) : stage === "authenticated" ? (
            <div className="mt-8">
              <p className="text-sm font-medium text-[var(--accent)]">
                {t("sessionConfirmed")}
              </p>
              <p className="mt-3 text-sm text-[var(--muted)]">
                {t("authenticatedEmail")}
              </p>
              <p className="mt-1 break-all font-medium">{userEmail}</p>
              <button
                type="button"
                onClick={signOut}
                disabled={pending}
                className="mt-7 w-full rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? t("signingOut") : t("signOut")}
              </button>
            </div>
          ) : stage === "email" ? (
            <form onSubmit={requestCode} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  {t("testEmailAddress")}
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t("emailPlaceholder")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={pending || !email.trim()}
                className="w-full rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? t("requestingCode") : t("sendCode")}
              </button>
            </form>
          ) : (
            <form onSubmit={verifyCode} className="mt-8 space-y-5">
              <div>
                <p className="text-sm text-[var(--muted)]">
                  {t("codeRequestedFor", { email })}
                </p>
                <p className="mt-1 break-all font-medium">{email}</p>
              </div>

              <div>
                <label
                  htmlFor="otp"
                  className="mb-2 block text-sm font-medium"
                >
                  {t("verificationCode")}
                </label>
                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  minLength={6}
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(event) =>
                    setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder={t("otpPlaceholder")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-center text-2xl tracking-[0.4em] outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={pending || otp.length !== 6}
                className="w-full rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? t("verifying") : t("verifyAndSignIn")}
              </button>

              <button
                type="button"
                disabled={pending}
                onClick={() => {
                  setOtp("");
                  setError("");
                  setMessage("");
                  setStage("email");
                }}
                className="w-full rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-medium hover:bg-[var(--background)] disabled:opacity-50"
              >
                {t("useAnotherEmail")}
              </button>
            </form>
          )}

          {message && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-[var(--accent-soft)] p-3 text-sm leading-6 text-[var(--accent)]"
            >
              {message}
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-3 text-sm leading-6 text-red-800"
            >
              {error}
            </p>
          )}
        </div>
      </section>

      <footer className="border-t border-[var(--border)] pt-5 text-xs leading-5 text-[var(--muted)]">
        {t("footer")}
      </footer>
    </main>
  );
}
