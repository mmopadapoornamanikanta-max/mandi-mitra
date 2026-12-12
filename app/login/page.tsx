"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type UserRole = "farmer" | "buyer";

function formatAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Wrong email or password. Please try again.";
  }
  if (lower.includes("already registered") || lower.includes("already exists")) {
    return "An account with this email already exists.";
  }
  if (lower.includes("password") && (lower.includes("least") || lower.includes("weak"))) {
    return "Password is too weak. Use at least 6 characters.";
  }
  return message;
}

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("farmer");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);
    try {
      if (isSignUp) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: { role },
          },
        });

        if (signUpError) {
          setError(formatAuthError(signUpError.message));
          return;
        }

        if (data.session) {
          router.replace("/listings");
        } else {
          setInfoMessage(
            "Account created! Please check your email to confirm, then log in."
          );
          setIsSignUp(false);
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (signInError) {
          setError(formatAuthError(signInError.message));
          return;
        }

        router.replace("/listings");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-88px)] flex-col justify-between">
      <div>
        {/* Heading */}
        <div>
          <h1 className="text-2xl font-bold text-moss">Welcome</h1>
          <p className="text-sm text-bistre/85">
            Know your crop&apos;s true price
          </p>
        </div>

        {/* Auth card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-5 rounded-2xl border border-border bg-cream p-4 space-y-4"
        >
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-h-12 w-full rounded-xl border-[1.5px] border-moss bg-cream px-3.5 text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-bold text-moss"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete={isSignUp ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="min-h-12 w-full rounded-xl border-[1.5px] border-moss bg-cream px-3.5 text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-danger bg-cream px-3 py-2 text-xs font-semibold text-danger"
            >
              {error}
            </p>
          )}

          {infoMessage && (
            <p
              role="status"
              className="rounded-xl border border-moss bg-tile px-3 py-2 text-xs font-semibold text-moss"
            >
              {infoMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-full bg-moss py-3.5 text-center text-sm font-bold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
          >
            {isLoading
              ? isSignUp
                ? "Signing up..."
                : "Logging in..."
              : isSignUp
                ? "Sign up"
                : "Log in"}
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => {
                setIsSignUp((prev) => !prev);
                setError(null);
                setInfoMessage(null);
              }}
              className="text-xs font-semibold text-moss underline underline-offset-2"
            >
              {isSignUp
                ? "Already have an account? Log in"
                : "New here? Sign up"}
            </button>
          </div>
        </form>

        {/* Role selection cards */}
        {isSignUp && (
          <div className="mt-5">
            <p className="mb-2.5 text-sm font-bold text-bistre">I am a:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("farmer")}
                className={`relative flex flex-col items-center justify-center rounded-2xl p-4 transition-colors ${
                  role === "farmer"
                    ? "border-2 border-moss bg-apple text-bistre"
                    : "border border-border bg-cream text-bistre"
                }`}
              >
                {role === "farmer" && (
                  <span className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-moss">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                )}
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/70 bg-tile text-brown">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M12 20V8" />
                    <path d="M12 12c-3 0-5-2-5-5 3 0 5 2 5 5z" />
                    <path d="M12 12c3 0 5-2 5-5-3 0-5 2-5 5z" />
                    <path d="M12 17c-3.5 0-6-1.8-6-4.5 3.5 0 6 1.8 6 4.5z" />
                    <path d="M12 17c3.5 0 6-1.8 6-4.5-3.5 0-6 1.8-6 4.5z" />
                  </svg>
                </span>
                <span className="mt-2.5 text-sm font-bold">Farmer</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("buyer")}
                className={`relative flex flex-col items-center justify-center rounded-2xl p-4 transition-colors ${
                  role === "buyer"
                    ? "border-2 border-moss bg-apple text-bistre"
                    : "border border-border bg-cream text-bistre"
                }`}
              >
                {role === "buyer" && (
                  <span className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-moss">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                )}
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/70 bg-tile text-brown">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                  >
                    <path d="M17.21 9l-4.38-6.56a1 1 0 0 0-1.66 0L6.79 9H2a1 1 0 0 0-.96 1.27l2.54 9.27A2 2 0 0 0 5.5 21h13a2 2 0 0 0 1.92-1.46l2.54-9.27A1 1 0 0 0 22 9h-4.79zM9 9l3-4.4L15 9H9zm3 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
                  </svg>
                </span>
                <span className="mt-2.5 text-sm font-bold">Buyer</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="mt-8 pb-2 text-center text-xs text-bistre/80">
        By continuing you agree to Terms &amp; Privacy
      </p>
    </div>
  );
}
