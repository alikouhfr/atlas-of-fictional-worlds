import { redirect } from "next/navigation";
import { canAccessAdmin, getSessionUser } from "@atlas/auth";
import { Button } from "@atlas/ui";
import type { ConsoleLayoutProps } from "./_types/layout";
import { AdminNav } from "./_components/AdminNav";
import { signOutAction } from "./_actions/session";
import { countModerationQueue, studioUrl, webUrl } from "@/features/administration";

export const dynamic = "force-dynamic";

const ConsoleLayout = async ({ children }: ConsoleLayoutProps) => {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!canAccessAdmin(user)) {
    return (
      <main className="atlas-page flex min-h-screen max-w-[560px] flex-col justify-center py-20">
        <p className="atlas-eyebrow">Atlas Administration</p>
        <h1 className="atlas-display mt-3 text-[38px] leading-[1.03] text-ink">
          Administrator access is required.
        </h1>
        <p className="mt-4 font-editorial text-[17px] italic leading-[1.5] text-muted">
          Your account does not have the Administrator role. Editors can author content in the World Studio; viewers
          have read-only access to the public Atlas.
        </p>
        <form action={signOutAction} className="mt-8">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </main>
    );
  }

  const queueCount = await countModerationQueue();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <AdminNav user={{ name: user.name, email: user.email }} queueCount={queueCount} studioUrl={studioUrl} webUrl={webUrl} />
      <div className="min-w-0">{children}</div>
    </div>
  );
};

export default ConsoleLayout;
