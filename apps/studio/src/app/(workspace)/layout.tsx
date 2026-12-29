import { redirect } from "next/navigation";
import { canAccessStudio, getSessionUser } from "@atlas/auth";
import { Button } from "@atlas/ui";
import type { WorkspaceLayoutProps } from "./_types/layout";
import { StudioSidebar } from "./_components/StudioSidebar";
import { signOutAction } from "./_actions/session";
import { adminUrl, loadUniverses, studioEntityTypes, webUrl } from "@/features/authoring";

export const dynamic = "force-dynamic";

const WorkspaceLayout = async ({ children }: WorkspaceLayoutProps) => {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (!canAccessStudio(user)) {
    return (
      <main className="atlas-page flex min-h-screen max-w-[560px] flex-col justify-center py-20">
        <p className="atlas-eyebrow">World Studio</p>
        <h1 className="atlas-display mt-3 text-[38px] leading-[1.04] text-ink">
          Authoring access is not enabled for this account.
        </h1>
        <p className="mt-4 font-editorial text-[17px] italic leading-[1.5] text-muted">
          Your account has the Viewer role. An administrator can change it to Editor or Admin in the Administration
          app.
        </p>
        <form action={signOutAction} className="mt-8">
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </main>
    );
  }

  const universes = await loadUniverses();

  return (
    <div className="studio-shell lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <StudioSidebar
        universes={universes.map((universe) => ({
          slug: universe.slug,
          title: universe.title,
          ordinal: universe.ordinal,
          editionLabel: universe.editionLabel
        }))}
        user={{ name: user.name, role: user.role }}
        isAdmin={user.role === "ADMIN"}
        adminUrl={adminUrl}
        webUrl={webUrl}
        entityTypes={studioEntityTypes}
      />
      <div className="min-w-0">{children}</div>
    </div>
  );
};

export default WorkspaceLayout;
