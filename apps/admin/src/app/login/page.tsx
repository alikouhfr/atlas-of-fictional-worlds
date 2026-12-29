import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { canAccessAdmin, getSessionUser } from "@atlas/auth";
import { isSafeRelativePath } from "@atlas/domain";
import { Button, Input, Label, Notice } from "@atlas/ui";
import { firstQueryValue } from "@/features/administration";
import type { AdminLoginProps } from "./_types/page";
import { authenticateAction } from "./_actions/authenticate";

export const metadata: Metadata = {
  title: "Sign in"
};

const AdminLoginPage = async ({ searchParams }: AdminLoginProps) => {
  const user = await getSessionUser();
  if (user && canAccessAdmin(user)) redirect("/");
  const params = await searchParams;
  const nextPath = firstQueryValue(params.next);
  const target = isSafeRelativePath(nextPath) ? nextPath : "/";
  const error = firstQueryValue(params.error);
  const errorMessage =
    error === "forbidden"
      ? "This account is not an administrator. Editors work in the World Studio instead."
      : error
        ? "Those details did not match an active account."
        : "";

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16" style={{ background: "var(--atlas-bg)" }}>
      <div className="w-full max-w-[420px]">
        <p className="atlas-eyebrow">Atlas of Fictional Worlds</p>
        <h1 className="atlas-display mt-3 text-[42px] leading-[1.02] text-ink">Administration</h1>
        <p className="mt-3 max-w-[40ch] font-editorial text-[17px] italic leading-[1.5] text-muted">
          Accounts, permissions, collection publishing and moderation. Administrators sign in here.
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
            Sign in to Administration
          </Button>
        </form>
        <p className="mt-6 font-ui text-[11.5px] leading-relaxed text-muted">
          Editors and viewers cannot sign in here. Local development accounts are listed in the repository README.
        </p>
      </div>
    </main>
  );
};

export default AdminLoginPage;
