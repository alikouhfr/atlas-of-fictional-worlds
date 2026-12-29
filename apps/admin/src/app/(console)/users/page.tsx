import { Badge, Button, Checkbox, Input, Label, Notice, PageHeader, Select } from "@atlas/ui";
import { getSessionUser } from "@atlas/auth";
import { ROLES } from "@atlas/domain";
import { createUserAction, updateUserAction } from "./_actions/users";
import { firstQueryValue, listUsers } from "@/features/administration";
import type { UsersPageProps } from "./_types/page";
import { userRoleHelp, userRoleLabel, userSavedCopy } from "./_lib/usersPage";

export const dynamic = "force-dynamic";

const UsersPage = async ({ searchParams }: UsersPageProps) => {
  const query = await searchParams;
  const [users, currentUser] = await Promise.all([listUsers(), getSessionUser()]);
  const error = firstQueryValue(query.error);
  const saved = firstQueryValue(query.saved);

  return (
    <main className="px-6 py-8 md:px-10 md:py-10">
      <div className="max-w-[1120px]">
        <PageHeader
          eyebrow="Administration / Users & roles"
          title="Users & permissions"
          lede={`${users.length} accounts. Administrators manage collections and accounts and can author in the World Studio. Editors author content there; viewers cannot. Deactivating an account blocks sign-in without deleting its history.`}
        />

        {error ? <Notice tone="error" className="mt-6">{error}</Notice> : null}
        {saved ? <Notice className="mt-6">{userSavedCopy[saved] ?? "Saved."}</Notice> : null}

        <section className="atlas-panel mt-8" aria-labelledby="create-account-title">
          <div className="atlas-panel-head">
            <h2 id="create-account-title" className="font-display text-[22px] leading-none text-ink">
              Create an account
            </h2>
            <p className="max-w-[62ch] font-ui text-[12px] leading-relaxed text-muted">
              Passwords are stored as bcrypt hashes. Use at least ten characters and give the account only the access it
              needs.
            </p>
          </div>
          <div className="atlas-panel-body">
          <form action={createUserAction} className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-3">
              <Label htmlFor="new-name">Name</Label>
              <Input id="new-name" name="name" required maxLength={120} className="mt-1.5" />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="new-email">Email</Label>
              <Input id="new-email" name="email" type="email" required maxLength={200} className="mt-1.5" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="new-password">Temporary password</Label>
              <Input id="new-password" name="password" type="text" required minLength={10} maxLength={200} className="mt-1.5 font-mono text-[12px]" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="new-role">Role</Label>
              <Select id="new-role" name="role" defaultValue="EDITOR" className="mt-1.5">
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {userRoleLabel[role]}
                  </option>
                ))}
              </Select>
            </div>
            <div className="md:col-span-2">
              <Button type="submit" variant="primary" className="w-full">
                Create account
              </Button>
            </div>
          </form>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="accounts-title">
          <div className="atlas-section-head">
            <h2 id="accounts-title">Accounts</h2>
            <span className="atlas-meta">role changes apply immediately</span>
          </div>
          {users.length === 0 ? (
            <p className="font-ui text-[13px] text-muted">No accounts exist yet. Create the first administrator above.</p>
          ) : (
            <ul className="border-t border-rule">
              {users.map((user) => {
                const isSelf = currentUser?.id === user.id;
                return (
                  <li key={user.id} className="border-b border-rule py-4">
                    <form action={updateUserAction} className="grid gap-3 md:grid-cols-12 md:items-center md:gap-4">
                      <input type="hidden" name="userId" value={user.id} />
                      <div className="md:col-span-3">
                        <Label htmlFor={`name-${user.id}`} className="sr-only">
                          Name
                        </Label>
                        <Input id={`name-${user.id}`} name="name" required defaultValue={user.name} maxLength={120} />
                        <p className="mt-1 flex flex-wrap items-center gap-2 font-ui text-[11px] text-muted">
                          {isSelf ? <Badge tone="outline" className="text-[9px]">You</Badge> : null}
                          {user._count.revisions} revisions
                        </p>
                      </div>
                      <div className="md:col-span-3">
                        <p className="break-all font-mono text-[11.5px] text-ink">{user.email}</p>
                        <p className="mt-1 font-ui text-[11px] text-muted">{userRoleHelp(user.role)}</p>
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor={`role-${user.id}`} className="sr-only">
                          Role
                        </Label>
                        <Select id={`role-${user.id}`} name="role" defaultValue={user.role} disabled={isSelf}>
                          {ROLES.map((role) => (
                            <option key={role} value={role}>
                              {userRoleLabel[role]}
                            </option>
                          ))}
                        </Select>
                        {isSelf ? <input type="hidden" name="role" value={user.role} /> : null}
                      </div>
                      <div className="md:col-span-2">
                        <label htmlFor={`active-${user.id}`} className="inline-flex items-center gap-2 font-ui text-[12px] text-ink">
                          <Checkbox
                            id={`active-${user.id}`}
                            name="active"
                            defaultChecked={user.active}
                            disabled={isSelf}
                          />
                          Active
                        </label>
                        {isSelf ? <input type="hidden" name="active" value="on" /> : null}
                      </div>
                      <div className="md:col-span-2 md:text-right">
                        <Button type="submit" variant="outline" size="sm">
                          Save account
                        </Button>
                      </div>
                    </form>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-5 max-w-[70ch] font-ui text-[11.5px] leading-relaxed text-muted">
            Safety rules enforced on save: you cannot demote or deactivate your own administrator account, and the last
            active administrator cannot be removed. Passwords cannot be read back from the database; the seed script sets
            the local development passwords listed in the README.
          </p>
        </section>
      </div>
    </main>
  );
};

export default UsersPage;
