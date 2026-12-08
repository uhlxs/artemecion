import { redirect } from "next/navigation";

import { enabledSocialProviders } from "@/server/auth";
import { getSession } from "@/server/session";

import { AuthForm } from "./auth-form";

interface AuthPageProps {
  mode: "sign-in" | "sign-up";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

// Only follow same-site paths, so a crafted link can't send people elsewhere.
const safeRedirect = (value: string | string[] | undefined) =>
  typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/dashboard";

export async function AuthPage({ mode, searchParams }: AuthPageProps) {
  const redirectTo = safeRedirect((await searchParams).redirect_url);

  if (await getSession()) {
    redirect(redirectTo);
  }

  return (
    <AuthForm
      mode={mode}
      redirectTo={redirectTo}
      socialProviders={enabledSocialProviders}
    />
  );
}
