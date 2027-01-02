"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";

type Stage = "email" | "otp" | "authenticated";

function errorMessage(): string {
  return "The request could not be completed. Please try again.";
}

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [stage, setStage] = useState<Stage>("email");
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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

    authClient.getSession()
      .then((result) => {
        if (!active) return;

        if (result.error) {
          setError("Unable to check the current session.");
          return;
        }

        if (result.data?.session && result.data?.user) {
          setUserEmail(result.data.user.email);
          setStage("authenticated");
        }
      })
      .catch(() => {
        if (active) setError("Unable to check the current session.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    try {
      const result = await authClient.emailOtp.sendVerificationOtp({
        email: email.trim().toLowerCase(),
        type: "sign-in",
      });

      if (result.error) {
        setError("Unable to request a verification code. Please try again.");
        return;
      }

      setEmail(email.trim().toLowerCase());
      setStage("otp");
      setMessage(
        "If this address is eligible, a verification code will be delivered. Check your inbox and spam folder.",
      );
    } catch {
      setError(errorMessage());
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
        setError(
          "Verification failed. Check the code, request a new one if necessary, and try again.",
        );
        return;
      }

      const sessionConfirmed = await refreshSession();

      if (!sessionConfirmed) {
        setError("The code was accepted, but no active session could be confirmed. Please try again.");
      }
    } catch {
      setError(
        "Verification failed. Check the code, request a new one if necessary, and try again.",
      );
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
        setError("Sign-out failed. Please try again.");
        return;
      }

      setOtp("");
      setUserEmail("");
      setStage("email");
      setMessage("You have signed out.");
    } catch {
      setError(errorMessage());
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
        <Link href="/" className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
          Home
        </Link>
      </header>

      <section className="flex flex-1 flex-col justify-center py-12">
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Development environment
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Authentication test
          </h1>

          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            This private proof of concept tests passwordless email
            authentication with Neon Managed Better Auth.
          </p>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            Test environment only. Sign-up is enabled in the connected
            Neon project. Verifying an OTP may create a test account.
            Do not use real user data.
          </div>

          {loading ? (
            <p className="mt-8 text-sm text-[var(--muted)]">
              Checking authentication session...
            </p>
          ) : stage === "authenticated" ? (
            <div className="mt-8">
              <p className="text-sm font-medium text-[var(--accent)]">
                Session confirmed
              </p>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Authenticated email
              </p>
              <p className="mt-1 break-all font-medium">{userEmail}</p>
              <button
                type="button"
                onClick={signOut}
                disabled={pending}
                className="mt-7 w-full rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? "Signing out..." : "Sign out"}
              </button>
            </div>
          ) : stage === "email" ? (
            <form onSubmit={requestCode} className="mt-8 space-y-5">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Test email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={pending || !email.trim()}
                className="w-full rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? "Requesting code..." : "Send verification code"}
              </button>
            </form>
          ) : (
            <form onSubmit={verifyCode} className="mt-8 space-y-5">
              <div>
                <p className="text-sm text-[var(--muted)]">
                  Code requested for
                </p>
                <p className="mt-1 break-all font-medium">{email}</p>
              </div>

              <div>
                <label htmlFor="otp" className="mb-2 block text-sm font-medium">
                  Six-digit verification code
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
                  placeholder="000000"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-center text-2xl tracking-[0.4em] outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={pending || otp.length !== 6}
                className="w-full rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? "Verifying..." : "Verify and sign in"}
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
                Use another email
              </button>
            </form>
          )}

          {message && (
            <p role="status" className="mt-5 rounded-xl bg-[var(--accent-soft)] p-3 text-sm leading-6 text-[var(--accent)]">
              {message}
            </p>
          )}

          {error && (
            <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm leading-6 text-red-800">
              {error}
            </p>
          )}
        </div>
      </section>

      <footer className="border-t border-[var(--border)] pt-5 text-xs leading-5 text-[var(--muted)]">
        BeyondChat · Local authentication proof of concept · Not a public
        registration service.
      </footer>
    </main>
  );
}
