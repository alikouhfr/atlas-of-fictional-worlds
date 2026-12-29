import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { canAccessStudio, getSessionUser } from "@atlas/auth";
import { isSafeRelativePath } from "@atlas/domain";
import { Button, Input, Label, Notice } from "@atlas/ui";
import { firstQueryValue, webUrl } from "@/features/authoring";
import type { LoginPageProps } from "./_types/page";
import { authenticateAction } from "./_actions/authenticate";

export const metadata: Metadata = {
  title: "Sign in"
};

const LoginPage = async ({ searchParams }: LoginPageProps) => {
  const user = await getSessionUser();
  if (user && canAccessStudio(user)) redirect("/");
  const params = await searchParams;
  const nextPath = firstQueryValue(params.next);
  const target = isSafeRelativePath(nextPath) ? nextPath : "/";
  const error = firstQueryValue(params.error);
  const errorMessage =
    error === "forbidden"
      ? "This account does not have authoring access. Ask an administrator to change its role."
      : error
        ? "Those details did not match an active account."
        : "";

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16" style={{ background: "var(--atlas-bg)" }}>
      <div className="w-full max-w-[420px]">
        <p className="atlas-eyebrow">Atlas of Fictional Worlds</p>
        <h1 className="atlas-display mt-3 text-[42px] leading-[1.02] text-ink">World Studio</h1>
        <p className="mt-3 max-w-[40ch] font-editorial text-[17px] italic leading-[1.5] text-muted">
          Authoring workspace for the four collections. Editors and administrators sign in here.
        </p>
        {errorMessage ? <Notice tone="error" className="mt-6">{errorMessage}</Notice> : null}
        <form action={authenticateAction} className="mt-8 space-y-4 border-t border-rule-strong pt-6">
          <input type="hidden" name="next" value={target} />
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" className="h-11" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required autoComplete="current-password" className="h-11" />
          </div>
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Sign in to the Studio
          </Button>
        </form>
        <p className="mt-6 font-ui text-[11.5px] leading-relaxed text-muted">
          Local development accounts are listed in the repository README. Public pages live on{" "}
          <a href={webUrl} className="atlas-link text-ink">
            the Atlas reading room
          </a>
          .
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
