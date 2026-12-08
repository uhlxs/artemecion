"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@ui-sdk/react/field";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { signIn, signUp } from "@/lib/auth-client";

export type SocialProvider = "github" | "google";

interface AuthFormProps {
  mode: "sign-in" | "sign-up";
  redirectTo: string;
  socialProviders: SocialProvider[];
}

const fieldClass = "grid gap-2";
const labelClass =
  "text-sm leading-none font-medium select-none data-invalid:text-destructive";
const errorClass = "text-destructive text-sm";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

const providerDetails = {
  github: { label: "GitHub", icon: <GitHubLogoIcon className="size-4" /> },
  google: { label: "Google", icon: <GoogleIcon /> },
} satisfies Record<SocialProvider, { label: string; icon: React.ReactNode }>;

export function AuthForm({ mode, redirectTo, socialProviders }: AuthFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const isSignUp = mode === "sign-up";

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setPending(true);

    const form = new FormData(event.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    const { error } = isSignUp
      ? await signUp.email({
          name: form.get("name") as string,
          email,
          password,
        })
      : await signIn.email({ email, password });

    if (error) {
      setError(error.message ?? "Something went wrong. Please try again.");
      setPending(false);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  };

  const onSocial = async (provider: SocialProvider) => {
    setError(null);
    const { error } = await signIn.social({
      provider,
      callbackURL: redirectTo,
    });
    if (error) {
      setError(error.message ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="bg-background text-foreground w-full max-w-sm rounded-xl border p-8 shadow-lg">
      <div className="mb-6 space-y-1 text-center">
        <h1 className="text-lg font-semibold">
          {isSignUp ? "Create your account" : "Sign in to Artemecion"}
        </h1>
        <p className="text-muted-foreground text-sm">
          {isSignUp
            ? "Welcome! Please fill in the details to get started."
            : "Welcome back! Please sign in to continue"}
        </p>
      </div>

      {socialProviders.length > 0 && (
        <>
          <div className="grid gap-2">
            {socialProviders.map((provider) => (
              <Button
                key={provider}
                variant="outline"
                onClick={() => onSocial(provider)}
              >
                {providerDetails[provider].icon}
                Continue with {providerDetails[provider].label}
              </Button>
            ))}
          </div>
          <div className="my-6 flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-muted-foreground text-xs">or</span>
            <Separator className="flex-1" />
          </div>
        </>
      )}

      <form className="grid gap-4" onSubmit={onSubmit}>
        {isSignUp && (
          <Field name="name" className={fieldClass}>
            <FieldLabel className={labelClass}>Name</FieldLabel>
            <Input autoComplete="name" required />
            <FieldError className={errorClass} />
          </Field>
        )}
        <Field name="email" className={fieldClass}>
          <FieldLabel className={labelClass}>Email address</FieldLabel>
          <Input type="email" autoComplete="email" required />
          <FieldError className={errorClass} />
        </Field>
        <Field name="password" className={fieldClass}>
          <FieldLabel className={labelClass}>Password</FieldLabel>
          <Input
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            minLength={8}
            required
          />
          {isSignUp && (
            <FieldDescription className="text-muted-foreground text-sm">
              At least 8 characters.
            </FieldDescription>
          )}
          <FieldError className={errorClass} />
        </Field>

        {error && (
          <p role="alert" className={errorClass}>
            {error}
          </p>
        )}

        <Button type="submit" disabled={pending}>
          Continue
        </Button>
      </form>

      <p className="text-muted-foreground mt-6 text-center text-sm">
        {isSignUp ? "Already have an account? " : "Don't have an account? "}
        <Link
          href={{
            pathname: isSignUp ? "/sign-in" : "/sign-up",
            query:
              redirectTo === "/dashboard" ? {} : { redirect_url: redirectTo },
          }}
          className="text-primary font-medium underline-offset-4 hover:underline"
        >
          {isSignUp ? "Sign in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}
