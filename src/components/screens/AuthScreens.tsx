"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Notice } from "@/components/screens/ScreenPrimitives";

type AuthKind = "login" | "signup" | "forgot" | "reset" | "verify";

function AuthFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-surface">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="relative hidden min-h-[720px] overflow-hidden border-r border-outline lg:block">
          <Image
            alt=""
            className="object-cover grayscale"
            fill
            priority
            sizes="(max-width: 1024px) 0px, 55vw"
            src="/assets/landing/hero.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/45 to-surface/20" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-12 xl:p-20">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              PSYKAI · THE PSYCHOLOGY LIBRARY
            </span>
            <p className="max-w-2xl font-display text-display-lg text-on-surface">
              {title}
            </p>
            <p className="max-w-lg text-body-lg text-on-surface-variant">
              {subtitle}
            </p>
          </div>
        </aside>

        <section className="flex min-h-screen flex-col px-6 py-6 sm:px-10 lg:px-14">
          <header className="flex items-center justify-between">
            <Link
              className="font-display text-headline-sm tracking-tight text-on-surface"
              href="/"
            >
              PSYKAI
            </Link>
            <Link
              className="text-body-sm text-on-surface-variant hover:text-on-surface"
              href="/"
            >
              Back to discovery
            </Link>
          </header>
          <div className="mx-auto my-auto flex w-full max-w-md flex-col gap-6 py-12">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                Decode. Discover. Evolve.
              </span>
              <h1 className="font-display text-display-lg-mobile text-on-surface sm:text-display-lg">
                {title}
              </h1>
              <p className="text-body-md text-on-surface-variant">{subtitle}</p>
            </div>
            {children}
          </div>
          <p className="mt-auto border-t border-outline pt-5 text-body-sm text-on-surface-variant">
            A local interface preview. Account services are not connected.
          </p>
        </section>
      </div>
    </main>
  );
}

export function AuthScreen({ kind }: { kind: AuthKind }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  function update(key: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setError("");
    setNotice("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (
      (kind === "reset" || kind === "signup") &&
      values.password !== values.confirmPassword
    ) {
      setError("The password fields do not match.");
      return;
    }
    if (kind === "signup" && !acceptedTerms) {
      setError("Review and accept the local preview terms to continue.");
      return;
    }

    setNotice(
      kind === "verify"
        ? "Email delivery and verification are not connected; no message was sent."
        : kind === "forgot"
          ? "The address passed browser validation. No reset link was sent because email delivery is not connected."
          : kind === "reset"
            ? "The passwords match, but no account was changed because reset-token and account services are not connected."
        : "Your entries passed browser validation. No account was created or changed because authentication is not connected.",
    );
  }

  const copy: Record<
    AuthKind,
    { title: string; subtitle: string; submit: string }
  > = {
    login: {
      title: "Welcome back.",
      subtitle: "Sign in to return to your saved archive.",
      submit: "Sign in",
    },
    signup: {
      title: "Create your account.",
      subtitle: "Curiosity is where discovery begins.",
      submit: "Create account",
    },
    forgot: {
      title: "Forgot your password?",
      subtitle: "Enter the email address associated with your account.",
      submit: "Request reset link",
    },
    reset: {
      title: "Set a new password.",
      subtitle: "Choose a new password for your account.",
      submit: "Save new password",
    },
    verify: {
      title: "Check your inbox.",
      subtitle: "A verification message would be sent to your email address.",
      submit: "Resend verification",
    },
  };
  const page = copy[kind];

  return (
    <AuthFrame
      subtitle={
        kind === "login"
          ? "The mind is never what it seems."
          : "A considered archive for curious minds."
      }
      title={page.title}
    >
      {kind === "verify" ? (
        <form
          className="flex flex-col gap-5 border border-outline bg-surface-container-low p-5"
          onSubmit={handleSubmit}
        >
          <p className="text-body-md text-on-surface-variant">
            Verification requires an email service, which is not configured in
            this frontend preview.
          </p>
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="verify-email">
            Email address
            <input
              autoComplete="email"
              className="h-12 border border-outline bg-surface px-4 text-body-md text-on-surface outline-none focus:border-highlight-red"
              id="verify-email"
              onChange={(event) => update("email", event.target.value)}
              required
              type="email"
              value={values.email}
            />
          </label>
          <Button type="submit">
            {page.submit}
          </Button>
          {notice ? <Notice>{notice}</Notice> : null}
          <Link className="text-body-sm text-on-surface-variant hover:text-on-surface" href="/login">
            Return to sign in
          </Link>
        </form>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {kind === "signup" ? (
            <Field
              autoComplete="name"
              id="auth-name"
              label="Name"
              onChange={(value) => update("name", value)}
              required
              value={values.name}
            />
          ) : null}
          {kind !== "reset" ? (
            <Field
              autoComplete="email"
              id="auth-email"
              label="Email address"
              onChange={(value) => update("email", value)}
              required
              type="email"
              value={values.email}
            />
          ) : null}
          {kind === "login" || kind === "signup" || kind === "reset" ? (
            <Field
              autoComplete={kind === "login" ? "current-password" : "new-password"}
              id="auth-password"
              label={kind === "reset" ? "New password" : "Password"}
              minLength={8}
              onChange={(value) => update("password", value)}
              required
              type="password"
              value={values.password}
            />
          ) : null}
          {kind === "reset" ? (
            <Field
              autoComplete="new-password"
              id="auth-confirm-password"
              label="Confirm new password"
              minLength={8}
              onChange={(value) => update("confirmPassword", value)}
              required
              type="password"
              value={values.confirmPassword}
            />
          ) : null}
          {kind === "signup" ? (
            <Field
              autoComplete="new-password"
              id="auth-confirm-password"
              label="Confirm password"
              minLength={8}
              onChange={(value) => update("confirmPassword", value)}
              required
              type="password"
              value={values.confirmPassword}
            />
          ) : null}
          {kind === "signup" ? (
            <label className="flex items-start gap-3 text-body-sm text-on-surface-variant">
              <input
                checked={acceptedTerms}
                className="mt-1 h-4 w-4 accent-[#8B1015]"
                onChange={(event) => setAcceptedTerms(event.target.checked)}
                required
                type="checkbox"
              />
              <span>
                I understand this is a local frontend preview; no account will
                be created. Read the{" "}
                <Link
                  className="border-b border-outline text-on-surface hover:border-highlight-red"
                  href="/settings/privacy#terms"
                >
                  terms information
                </Link>
                .
              </span>
            </label>
          ) : null}

          {error ? <Notice tone="warning">{error}</Notice> : null}
          {notice ? <Notice>{notice}</Notice> : null}
          <Button className="mt-2 w-full" type="submit">
            {page.submit}
          </Button>

          {kind === "login" ? (
          <div className="flex flex-wrap justify-between gap-3 text-body-sm text-on-surface-variant">
              <Link className="hover:text-on-surface" href="/forgot-password">
                Forgot password?
              </Link>
              <Link className="hover:text-on-surface" href="/signup">
                Create an account
              </Link>
            </div>
          ) : null}
          {kind === "signup" ? (
            <p className="text-body-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link className="text-on-surface hover:text-highlight-red" href="/login">
                Sign in
              </Link>
            </p>
          ) : null}
          {kind === "forgot" ? (
            <div className="flex flex-wrap justify-between gap-3 text-body-sm text-on-surface-variant">
              <Link className="hover:text-on-surface" href="/reset-password">
                Open reset form preview
              </Link>
              <Link className="hover:text-on-surface" href="/login">
                Return to sign in
              </Link>
            </div>
          ) : null}
          {kind === "reset" ? (
            <Link className="text-body-sm text-on-surface-variant hover:text-on-surface" href="/login">
              Return to sign in
            </Link>
          ) : null}
          {kind === "signup" ? (
            <Link className="text-body-sm text-on-surface-variant hover:text-on-surface" href="/verify-email">
              View email verification screen
            </Link>
          ) : null}
        </form>
      )}
    </AuthFrame>
  );
}
